// One friend, as many fights as you like: who has picked, when to start, and what to do when the line drops.
// Nothing here draws anything. It tells the page what happened through `ui`
import { Line } from './link.js'; import { Duel } from './duel.js'; import { LORDER } from './lords.js';

// what kind of fight, as told by the other phone. Somebody you met online only ever gets a plain fight
const tidyWhat = (w, peer) => w && typeof w === 'object' ? { m: w.m === 'team' && !peer ? 'team' : 'vs', p: String(w.p).slice(0, 12), i: w.i | 0 } : null;
const mid = a => a.length ? [...a].sort((x, y) => x - y)[a.length >> 1] : 0, KINDS = ['volt', 'magma', 'vorathul', 'nyxara', 'zarkaan'], HEADS = ['anime', 'helm', 'lion'];
export class Match {
  // rules: a short tag of the engine. Two different engines can't share a fight
  // ui: met(again), lost(), back(), left(), full(), old(), theirs(), what(), go(o)
  // game: which of the two games it is, and what: the kind of fight. The one who sent the link decides both, and the other phone is told
  // peer: somebody met online, { id, name }. Nothing if it's a friend with the link
  constructor(code, host, rules, ui, game = 'main', what = null, peer = null) {
    Object.assign(this, { code, host, rules, ui, game, what, peer, up: false, via: '', met: false, mine: null, theirs: null, n: 0, duel: null, rtts: [], lostAt: 0, dead: false, wins: [0, 0] });
    this.line = new Line(code, host, { up: (fresh, via) => this.rise(fresh, via), down: () => this.sink(), say: m => this.hear(m), bytes: b => this.bytes(b), busy: () => this.stop('full'), gone: () => { if (this.met || !host) this.stop('left'); } });
    this.beat = setInterval(() => this.ping(), 400);
  }
  rise(fresh, via) {
    if (this.dead) return; this.up = true; this.via = via; this.lostAt = 0; this.rtts = []; this.duel?.reach(via === 'board');
    if (!fresh) return this.ui.back(); const again = this.met; this.met = true; this.theirs = null; this.duel = null; // their page is new, so it knows nothing about a fight we may have been in
    this.line.say({ t: 'hi', v: this.rules, g: this.game, w: this.what }); if (this.mine) this.line.say({ t: 'ready', ...this.mine }); if (this.host) this.ui.met(again); else this.again = again;
  }
  sink() { this.up = false; this.lostAt = performance.now(); if (!this.dead) this.ui.lost(); }
  // what to call the other one, at the start of a sentence and inside it
  get They() { return this.peer?.name || 'Your friend'; } get they() { return this.peer?.name || 'your friend'; }
  stop(why) { if (this.dead) return; this.close(); this.ui[why](); }
  close() { if (this.dead) return; this.dead = true; this.duel = null; clearInterval(this.beat); this.line.close(); }

  ready(k, h) { this.mine = { k, h }; this.line.say({ t: 'ready', k, h }); this.start(); }
  // the host changes their mind about what to play
  choose(w) { this.what = w; this.unready(); this.theirs = null; this.line.say({ t: 'what', w }); this.ui.what(); }
  unready() { this.mine = null; this.line.say({ t: 'pick' }); }
  // the one who sent the link starts the fight once both have picked
  start() {
    if (!this.host || !this.up || !this.mine || !this.theirs) return; const r = mid(this.rtts), delay = this.via === 'board' ? 5 : r < 90 ? 2 : r < 160 ? 3 : 4, o = { t: 'go', n: this.n % 250 + 1, seed: Math.random() * 1e9 | 0, delay, a: this.mine, b: this.theirs, w: this.what }; this.line.say(o); this.begin(o);
  }
  begin(o) { this.n = o.n; this.delay = o.delay; this.mine = this.theirs = null; this.duel = null; this.ui.go({ w: o.w, host: this.host, seed: o.seed, flip: this.host ? 0 : 1, me: this.host ? o.a : o.b, foe: this.host ? o.b : o.a }); }
  fight(sim, more) { return this.duel = new Duel({ ...more, sim, me: this.host ? 0 : 1, n: this.n, delay: this.delay, far: this.via === 'board', send: b => this.line.send(b), say: m => this.line.say(m) }); }

  hear(m) {
    if (this.dead || !m || typeof m !== 'object') return; const pick = p => p && (this.game === 'el' ? LORDER : KINDS).includes(p.k) ? { k: p.k, h: HEADS.includes(p.h) ? p.h : 'anime' } : null, D = this.duel;
    if (m.t === 'hi') { if (m.v !== this.rules) return this.stop('old'); if (!this.host) { if (!this.peer) this.game = m.g === 'el' ? 'el' : 'main'; this.what = tidyWhat(m.w, this.peer); this.ui.met(!!this.again); } } else if (m.t === 'ready') { this.theirs = pick(m); this.ui.theirs(); this.start(); } else if (m.t === 'what' && !this.host) { this.what = tidyWhat(m.w, this.peer); this.mine = this.theirs = null; this.ui.what(); } else if (m.t === 'pick') { this.theirs = null; this.ui.theirs(); } else if (m.t === 'bye') this.stop('left');
    else if (m.t === 'go' && !this.host) { const a = pick(m.a), b = pick(m.b); if (a && b) this.begin({ n: m.n & 255, seed: m.seed | 0, delay: Math.max(1, Math.min(8, m.delay | 0)), a, b, w: tidyWhat(m.w, this.peer) }); } else if (D && m.n === D.n) { if (m.t === 'sum') D.sum(m); else if (m.t === 'state') D.take(m); }
  }
  // how far away they are, measured while nobody is fighting
  ping() { if (!this.up || this.duel) return; const b = new Uint8Array(5); b[0] = 2; new DataView(b.buffer).setUint32(1, performance.now() >>> 0); this.line.send(b); }
  bytes(b) { if (this.dead) return; if (b[0] === 1) this.duel?.hear(b); else if (b[0] === 2 && b.length === 5) { const r = b.slice(); r[0] = 3; this.line.send(r); } else if (b[0] === 3 && b.length === 5) { const r = (performance.now() >>> 0) - new DataView(b.buffer, b.byteOffset, 5).getUint32(1); if (r >= 0 && r < 5000) { this.rtts.push(r); if (this.rtts.length > 9) this.rtts.shift(); } } }
}
