// Who has the game open right now, and finding somebody to fight.
// There's no server behind this. Every open copy of the game says "here" on one public board every so often and counts who
// it hears. When two want a fight they agree on it there, each works out the same secret from the other's key, which nobody
// reading along can do, and they carry on in private on a line only the two of them know about.
import { schnorr, getSharedSecret } from '@noble/secp256k1'; import { square, sha, hex, rid } from './link.js';

// nobody types a name. It's two words picked from these, sent as a number, so nobody can put anything else on your screen
const ONE = ['Ashen', 'Iron', 'Crimson', 'Silent', 'Savage', 'Hollow', 'Molten', 'Frozen', 'Golden', 'Broken', 'Midnight', 'Burning', 'Thunder', 'Rogue', 'Feral', 'Grim', 'Cobalt', 'Scarlet', 'Phantom', 'Ancient', 'Wild', 'Shattered', 'Obsidian', 'Radiant', 'Restless', 'Lone', 'Fallen', 'Storm', 'Dread', 'Solar', 'Rising', 'Bitter'];
const TWO = ['Wolf', 'Titan', 'Viper', 'Fang', 'Reaper', 'Raven', 'Tempest', 'Blade', 'Jackal', 'Comet', 'Hydra', 'Falcon', 'Warden', 'Golem', 'Phoenix', 'Mantis', 'Stinger', 'Leopard', 'Shark', 'Tiger', 'Specter', 'Wyvern', 'Kraken', 'Rhino', 'Cobra', 'Hornet', 'Bull', 'Lynx', 'Meteor', 'Cyclone', 'Mongoose', 'Croc'];
export const NAMES = ONE.length * TWO.length, nameOf = n => `${ONE[n >> 5 & 31]} ${TWO[n & 31]}`;
export const HERE = { MENU: 0, LOOKING: 1, FIGHTING: 2, ALONE: 3, BYE: 9 }, GAMES = ['main', 'el'];
const FRESH = 60, MOST = 1500, now = () => performance.now(), KEY = /^[0-9a-f]{64}$/, bytes = h => Uint8Array.from(h.match(/../g), x => parseInt(x, 16));
// a third of a day's worth of the world at a time. Enough to try people nearby first, and no closer than that
export const zoneNow = () => ((Math.round(-new Date().getTimezoneOffset() / 180) % 8) + 8) % 8, apart = (a, b) => { const d = Math.abs(a - b) % 8; return Math.min(d, 8 - d); };

export class Hall {
  // rules: a short tag of the engine, since two different engines can't share a fight. name: which name, as a number
  // on: people() somebody came or went, found({ code, host, who, g }), fell(), ring(who, g), unring(), no(who, why)
  constructor({ rules, name, on, zone = zoneNow(), board = square }) {
    const { secretKey, publicKey } = schnorr.keygen(); Object.assign(this, { rules, name, on, zone, make: board, sk: secretKey, k: hex(publicKey), s: 0, want: null, calls: true, hush: false, people: new Map(), seen: new Set(), c: 0, due: 0, since: 0, asking: null, bell: null, lock: null, mute: new Map(), gone: new Map(), room: null, open: false, reply: 0, dirty: false, heard: 0, sec: 0 }); this.id = this.k.slice(0, 16);
  }
  get count() { return this.people.size + 1; }
  get looking() { let n = 0; for (const p of this.people.values()) if (p.s === 1) n++; return n; }

  async start() {
    if (this.open) return; this.open = true; const mine = this.try = (this.try || 0) + 1; this.timer = setInterval(() => this.tick(), 500);
    const room = await this.make('1', { note: s => this.hear(s), ready: () => { if (!this.met) { this.met = true; setTimeout(() => this.beat(true), 40); } else { clearTimeout(this.rt); this.rt = setTimeout(() => this.beat(true), 600); } } }); if (!this.open || this.try !== mine) return room.stop(); this.room = room;
  }
  // gone: say goodbye on the way out, so nobody waits for the count to notice
  stop() { if (!this.open) return; if (this.room) this.post({ s: HERE.BYE }, true); this.open = false; this.met = false; clearInterval(this.timer); clearTimeout(this.rt); clearTimeout(this.reply); this.reply = 0; const r = this.room; this.room = null; setTimeout(() => r?.stop(), 250); this.people.clear(); this.asking = this.bell = null; }

  // ---- what I'm doing
  seek(g) { this.want = g; this.lock = this.asking = null; this.since = now(); this.set(1); }
  calm() { this.want = null; this.asking = null; if (this.s === 1) this.set(0); }
  set(s) { if (s !== 1) this.want = null; if (this.s === s && s !== 1) return; this.s = s; if (s === 2 || s === 3) this.unbell(); this.beat(); }
  // the last fight is over, or never began. bad: they didn't turn up, so don't try them again for a while
  free(bad) { const l = this.lock; this.lock = null; if (l && bad) { const p = this.people.get(l.id); if (p) p.skip = now() + 60000; } }
  rename(n) { this.name = n; this.beat(); }

  post(m, wide) { this.room?.post(JSON.stringify({ k: this.k, t: Math.round(this.room.now() / 1000), c: ++this.c, ...m }), wide); }
  // the more people there are, the less often each one speaks
  beat(hello) {
    if (!this.room) return; const N = this.count, look = this.s === 1, e = look ? N > 60 ? 6 : 3 : Math.min(90, Math.max(15, N * .6)); this.due = now() + e * 1000; this.nb = (this.nb || 0) + 1;
    // the second kind of board needs every note signed, which takes a moment, so leave it out while there's a fight on the screen
    this.post({ n: this.name, s: this.s, g: this.want ? GAMES.indexOf(this.want) : 0, v: this.rules, z: this.zone, e, o: this.calls ? 1 : 0, ...hello ? { h: 1 } : {} }, hello || !this.hush && (!look || this.nb % 3 === 0));
  }

  tick() {
    const t = now(); for (const [id, p] of this.people) if (t > p.till) { this.people.delete(id); this.dirty = true; } if (this.dirty) { this.dirty = false; this.on.people?.(); }
    if (!this.room) return; const a = this.asking; if (a) { if (t > a.until) { const p = this.people.get(a.id); if (p) p.skip = t + (a.call ? 30000 : 8000); this.asking = null; if (a.call) this.on.no?.(a.who, 'quiet'); } else if (t - a.at > 1300) { a.at = t; this.ask(a); } }
    if (this.bell && t > this.bell.until) this.answer(false, true); if (t > this.due) this.beat(); if (this.s === 1 && !this.asking && !this.lock) this.pick(t);
  }
  // of any two, the one whose key sorts first does the asking, so they never both ask at once
  pick(t) {
    const near = t - this.since < 4000 ? 1 : 9, L = [...this.people.values()].filter(p => p.s === 1 && p.g === this.want && p.v === this.rules && p.id > this.id && t > p.skip && t - p.at < 10000 && apart(p.z, this.zone) <= near); if (!L.length) return;
    L.sort((x, y) => apart(x.z, this.zone) - apart(y.z, this.zone) || x.at - y.at); const best = L.filter(p => apart(p.z, this.zone) === apart(L[0].z, this.zone)), p = best[Math.random() * Math.min(4, best.length) | 0]; this.asking = { id: p.id, who: p, g: this.want, x: rid(8), at: t, until: t + 4500 }; this.ask(this.asking);
  }
  ask(a) { this.post({ a: 'ask', to: a.id, x: a.x, g: GAMES.indexOf(a.g), v: this.rules, n: this.name, z: this.zone, ...a.call ? { call: 1 } : {} }, true); }
  // ask somebody in particular, who may only be looking at the menu
  call(id, g) { const p = this.people.get(id); if (!p || this.lock) return false; const t = now(); this.asking = { id, who: p, g, x: rid(8), at: t, until: t + 22000, call: 1 }; this.ask(this.asking); return true; }
  uncall() { const a = this.asking; if (a?.call) { this.asking = null; this.post({ a: 'off', to: a.id, x: a.x }, true); } }
  answer(yes, late) { const b = this.bell; if (!b) return; this.bell = null; this.on.unring?.(); if (yes) return this.accept(b.who, b.g, b.x); if (!late) this.mute.set(b.who.id, now() + 180000); this.post({ a: 'no', to: b.who.id, x: b.x, w: 'later' }, true); }
  unbell() { if (this.bell) this.answer(false, true); }

  // ---- what I hear
  hear(s) {
    if (!this.open || typeof s !== 'string' || s.length > 700) return; const sec = now() / 1000 | 0; if (sec !== this.sec) { this.sec = sec; this.heard = 0; } if (++this.heard > 400) return; let m; try { m = JSON.parse(s); } catch { return; }
    if (!m || typeof m !== 'object' || typeof m.k !== 'string' || !KEY.test(m.k) || m.k === this.k || !Number.isFinite(m.t) || !Number.isInteger(m.c)) return; const id = m.k.slice(0, 16), tag = id + m.c; if (this.seen.has(tag)) return; this.seen.add(tag); if (this.seen.size > 4000) { let n = 0; for (const x of this.seen) { this.seen.delete(x); if (++n > 1500) break; } }
    if (!this.room || Math.abs(this.room.now() / 1000 - m.t) > FRESH) return; if (m.a) return m.to === this.id ? this.told(id, m) : undefined;
    let p = this.people.get(id); if (p && (m.c <= p.c || p.k !== m.k)) return; if (m.c <= this.gone.get(id)) return; if (m.s === HERE.BYE) { this.gone.set(id, m.c); if (this.gone.size > 900) this.gone.delete(this.gone.keys().next().value); if (p) { this.people.delete(id); this.dirty = true; this.lostOne(id); } return; } if (!p && this.people.size >= MOST) return;
    const was = p?.s; p = this.meet(id, m); p.c = m.c; p.s = [0, 1, 2, 3].includes(m.s) ? m.s : 0; p.g = GAMES[m.g] || 'main'; p.o = !!m.o; p.at = now(); p.till = now() + Math.min(120, Math.max(1, +m.e || 15)) * 2200 + 4000; if (was !== p.s) this.dirty = true;
    // somebody new can't know we're here until our next beat, so answer, in our own time. In a big crowd only some need to
    if (m.h && !this.reply && Math.random() < 60 / this.count) this.reply = setTimeout(() => { this.reply = 0; if (this.open) this.beat(); }, 150 + Math.random() * Math.min(3000, 60 * this.count));
  }
  meet(id, m) { let p = this.people.get(id); if (!p) { p = { id, k: m.k, c: 0, s: 0, g: 'main', skip: 0, at: now(), till: now() + 40000, z: 0 }; if (this.people.size < MOST) this.people.set(id, p); this.dirty = true; } const n = (m.n | 0) & 1023; if (Number.isInteger(m.n) && p.n !== n) { p.n = n; p.name = nameOf(n); this.dirty = true; } p.name ||= nameOf(0); if (m.v !== undefined) p.v = String(m.v).slice(0, 40); if (Number.isInteger(m.z)) p.z = m.z & 7; return p; }
  lostOne(id) { if (this.asking?.id === id) { const a = this.asking; this.asking = null; if (a.call) this.on.no?.(a.who, 'left'); } if (this.bell?.who.id === id) { this.bell = null; this.on.unring?.(); } }
  told(id, m) {
    if (typeof m.x !== 'string' || !/^[0-9a-f]{16}$/.test(m.x)) return; const p = this.meet(id, m), t = now(), no = w => this.post({ a: 'no', to: id, x: m.x, w }, true), A = this.asking;
    if (m.a === 'ask') {
      const g = GAMES[m.g]; if (!g) return; if (this.lock?.id === id && this.lock.x === m.x) return this.post({ a: 'yes', to: id, x: m.x }, true); if (this.bell?.who.id === id) { this.bell.x = m.x; this.bell.until = Math.max(this.bell.until, t + 3000); return; } if (p.v !== this.rules) return no('old'); if (this.lock || this.s === 2 || this.s === 3) return no('busy');
      const same = this.s === 1 && this.want === g; if (A?.id === id) return A.id > this.id ? undefined : this.accept(p, g, m.x); if (same && !A) return this.accept(p, g, m.x); if (same || A) return no('busy'); if (!m.call) return no('busy'); if (!this.calls || this.mute.get(id) > t) return no('later'); if (this.bell) return no('busy');
      this.bell = { who: p, g, x: m.x, until: t + 20000 }; this.on.ring?.(p, g); return;
    }
    if (m.a === 'yes') { if (A?.id === id && A.x === m.x && !this.lock) { this.asking = null; return void this.begin(p, A.g, m.x, true); } if (!(this.lock?.id === id && this.lock.x === m.x)) no('late'); return; }
    if (m.a === 'off') { if (this.bell?.who.id === id) { this.bell = null; this.on.unring?.(); } return; }
    if (m.a === 'no') { if (A?.id === id && A.x === m.x) { p.skip = t + (m.w === 'busy' ? 2500 : 60000); this.asking = null; if (A.call) this.on.no?.(p, m.w === 'later' || m.w === 'old' ? m.w : 'busy'); } else if (this.lock?.id === id && this.lock.x === m.x && !this.lock.host) { p.skip = t + 4000; this.lock = null; this.on.fell?.(); } }
  }
  accept(p, g, x) { this.unbell(); this.asking = null; this.post({ a: 'yes', to: p.id, x }, true); this.begin(p, g, x, false); }
  async begin(p, g, x, host) {
    this.unbell(); this.lock = { id: p.id, x, host }; this.want = null; let code; try { code = hex(await sha('full power match ' + hex(getSharedSecret(this.sk, bytes('02' + p.k)).slice(1)) + x)).slice(0, 40); } catch { this.lock = null; return; }
    if (this.lock?.x !== x) return; this.s = 2; this.beat(); this.on.found?.({ code, host, who: p, g });
  }
}
