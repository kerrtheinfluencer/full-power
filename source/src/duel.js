// Two phones, one fight.
// Each phone runs the whole fight itself and only sends which buttons are down. Until the other player's buttons arrive we
// assume they're still doing what they were doing. When that guess was wrong, the fight is wound back to that moment and
// played again with the right buttons, all between two pictures. Nobody waits for the network unless it really stalls.
import { EV } from './sim.js';

const RING = 512, M = RING - 1, SLOT = 63, TICK = 1000 / 60;
// what my own fighter does shows at once. Anything that depends on both players waits until it is certain, so a blow never lands and then un-lands
const NOW = new Set([EV.SWING, EV.DASH, EV.RUSH, EV.BOLT, EV.LEVEL, EV.VANISH, EV.NO]);
const CHECK = 90; // compare notes this often, in steps

export class Duel {
  // sim: the engine. me: 0 or 1. n: which fight this is. send(bytes) is quick and may lose some; say(note) always arrives
  // quick: my own doings that show at once. wide: buttons that carry an aim as well, so a step takes four bytes and not three
  constructor({ sim, me, n, delay = 2, far = false, send, say, now, quick = NOW, wide = false }) {
    Object.assign(this, { sim, me, n: n & 255, delay, send, say, quick, W: wide ? 4 : 3, now: now || (() => performance.now()) }); this.reach(far);
    this.mine = new Uint32Array(RING); this.theirs = new Uint32Array(RING); this.used = new Uint32Array(RING); this.evs = new Array(RING).fill(null); this.early = [];
    this.T = 0;                 // steps played so far, some of them guesses
    this.top = delay - 1;       // the last step my buttons are set for: they count a moment after the press, on both phones alike
    this.conf = -1;             // the last step I know their buttons for
    this.acked = -1;            // the last step they've told me they have mine for
    this.told = -1;             // the last step whose events have been shown
    this.dirty = Infinity;      // the first step that was played on a wrong guess
    this.rtt = 0; this.lead = 0; this.rate = 1; this.held = 0; this.sentAt = -1e9; this.sentTop = -1; this.heardAt = 0; this.sums = new Map(); this.theirSums = new Map(); this.nextSum = CHECK; this.fixes = 0; this.wound = 0; this.deepest = 0; this.gift = null; this.over = false;
  }
  // far: the buttons are going the long way round, through a message board, so send less often and allow for more delay
  reach(far) { this.far = far; this.most = far ? 24 : 12; this.gap = far ? 66 : 30; this.min = far ? 40 : 0; }

  // called once a picture. g is the Game: it owns the clock left over (acc) and shows what happened
  run(g, dt, read) {
    const now = this.now(); this.keepStep(now); g.acc += dt * this.rate; let n = 0;
    while (g.acc >= 1 / 60 - 1e-6 && n < 8) {
      if (this.T - this.conf > this.most) { g.acc = Math.min(g.acc, 1 / 60); this.held += dt; break; }
      this.held = 0; this.tick(g, read()); g.acc -= 1 / 60; n++;
    }
    this.post(now);
  }
  tick(g, buttons) {
    const at = this.T + this.delay; while (this.top < at) this.mine[++this.top & M] = buttons >>> 0;
    this.settle(g); g.before(); const f = this.T; this.play(f); this.T++; g.read();
    for (const e of this.evs[f & M]) if (e.a === this.me && this.quick.has(e.k) && !(e.k === EV.LEVEL && e.p > 3) && f > this.conf && !this.seen(e, f)) { this.early.push({ e, f }); g.event(e); }
    this.tell(g);
  }
  // one step of the engine, remembering how things stood before it
  play(f) {
    const S = this.sim, i = f & M, u = f <= this.conf ? this.theirs[i] : this.conf >= 0 ? this.theirs[this.conf & M] : 0;
    S.save(f & SLOT); this.used[i] = u; S.input(this.me, this.mine[i]); S.input(1 - this.me, u); S.step(); this.evs[i] = S.events();
  }
  // wind back to the first wrong guess and play it again
  settle(g) {
    if (this.gift && this.gift.f < this.T) { const { f, b } = this.gift; this.gift = null; if (this.T - f < 60 && this.sim.put(f & SLOT, b)) { this.dirty = Math.min(this.dirty, f); this.fixes++; this.sums.clear(); this.theirSums.clear(); } }
    const d = this.dirty; this.dirty = Infinity; if (d >= this.T) return; const was = g.where?.(); this.wound++; this.deepest = Math.max(this.deepest, this.T - d);
    this.sim.load(d & SLOT); for (let f = d; f < this.T; f++) this.play(f); g.read(); g.jolt?.(was);
  }
  seen(e, f) { const i = this.early.findIndex(q => q.e.k === e.k && q.e.a === e.a && q.e.q === e.q && Math.abs(q.f - f) < 12); return i < 0 ? null : this.early[i]; }
  tell(g) {
    const sure = Math.min(this.conf, this.T - 1);
    while (this.told < sure) {
      const f = ++this.told; for (const e of this.evs[f & M]) { const q = this.seen(e, f); if (q) { this.early.splice(this.early.indexOf(q), 1); continue; } g.event(e); }
      if (f === this.nextSum) { const s = this.sim.sumAt(f & SLOT); this.sums.set(f, s); this.say?.({ t: 'sum', n: this.n, f, s }); this.compare(f); this.nextSum += CHECK; }
    }
    if (this.early.length) this.early = this.early.filter(q => q.f > this.told - 14);
  }

  // both phones should be on the same step at the same moment: whoever is ahead eases off a little, whoever is behind picks up
  keepStep(now) {
    if (!this.heardAt) { this.rate = 1; return; } const theirs = this.theirT + (now - this.heardAt + this.rtt / 2) / TICK, l = this.T - Math.min(theirs, this.conf + this.most + 8); this.lead += (l - this.lead) * .1; const q = this.lead;
    this.rate = q > 8 ? .72 : q > .8 ? 1 - Math.min(.08, (q - .5) * .02) : q < -8 ? 1.35 : q < -.8 ? 1 + Math.min(.06, (-q - .5) * .015) : 1;
  }

  // every note carries all my buttons they haven't confirmed yet, so a lost one costs nothing
  post(now) {
    const fresh = this.top > this.sentTop && this.mine[this.top & M] !== this.mine[this.sentTop & M], wait = now - this.sentAt; if (wait < this.min || !(fresh || wait >= this.gap)) return;
    const a = this.acked + 1, n = Math.min(this.top - this.acked, 120), W = this.W, b = new ArrayBuffer(20 + n * W), v = new DataView(b), c = Math.floor(now) & 65535;
    v.setUint8(0, 1); v.setUint8(1, this.n); v.setUint8(2, n); v.setUint8(3, 0); v.setUint32(4, this.T, true); v.setUint32(8, a, true); v.setInt32(12, this.conf, true); v.setUint16(16, c, true); v.setUint16(18, this.heardAt ? (this.theirClock + Math.floor(now - this.heardAt)) & 65535 : 0xffff, true);
    for (let i = 0; i < n; i++) { const u = this.mine[(a + i) & M], o = 20 + i * W; if (W === 4) { v.setUint32(o, u, true); continue; } v.setUint8(o, u & 255); v.setUint8(o + 1, u >>> 16 & 255); v.setUint8(o + 2, u >>> 24 & 255); }
    this.sentAt = now; this.sentTop = this.top; this.send(new Uint8Array(b));
  }
  hear(bytes) {
    if (bytes.length < 20 || bytes[0] !== 1 || bytes[1] !== this.n) return false; const v = new DataView(bytes.buffer, bytes.byteOffset, bytes.length), n = v.getUint8(2), W = this.W; if (bytes.length < 20 + n * W) return false; const now = this.now();
    const T = v.getUint32(4, true), a = v.getUint32(8, true), ack = v.getInt32(12, true), clock = v.getUint16(16, true), echo = v.getUint16(18, true);
    if (echo !== 0xffff && this.heardAt) { const r = (Math.floor(now) - echo) & 65535; if (r < 5000) this.rtt = this.rtt ? this.rtt + (r - this.rtt) * .1 : r; }
    if (!this.heardAt || T >= this.theirT) { this.theirT = T; this.heardAt = now; this.theirClock = clock; }
    if (ack > this.acked && ack <= this.top) this.acked = ack;
    for (let i = 0; i < n; i++) { const f = a + i; if (f <= this.conf) continue; if (f !== this.conf + 1 || f > this.T + 200) break; const o = 20 + i * W, u = W === 4 ? v.getUint32(o, true) : (v.getUint8(o) | v.getUint8(o + 1) << 16 | v.getUint8(o + 2) << 24) >>> 0; this.theirs[f & M] = u; this.conf = f; if (f < this.T && this.used[f & M] !== u) this.dirty = Math.min(this.dirty, f); }
    return true;
  }

  // the two engines never disagree unless a phone does its sums differently. If it ever happens, the first phone's version counts
  sum({ f, s }) { this.theirSums.set(f, s); this.compare(f); }
  compare(f) {
    const a = this.sums.get(f), b = this.theirSums.get(f); if (a === undefined || b === undefined) return; this.sums.delete(f); this.theirSums.delete(f); if (a === b) return; this.fixes++; if (!this.sim.grab) return this.split?.(f);
    if (this.me === 0) { const g = this.told; if (this.T - g < 50) this.say?.({ t: 'state', n: this.n, f: g, b: btoa(String.fromCharCode(...this.sim.grab(g & SLOT))) }); }
  }
  take({ f, b }) { if (this.me === 0) return; try { this.gift = { f, b: Uint8Array.from(atob(b), c => c.charCodeAt(0)) }; } catch { /* not a state */ } }
}
