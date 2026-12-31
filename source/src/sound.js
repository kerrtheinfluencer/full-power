// The sound. Every effect is cut out of real recordings by tools/sounds.py, and the music is a real orchestra, put together one note
// at a time by tools/music.py. Each arrives as one small file. Here they're played: placed left and right, echoing where there are
// walls to echo from, the big ones pushing everything else down for a moment
import MAP from '../assets/sounds.json' with { type: 'json' }; import SCORE from '../assets/music.json' with { type: 'json' }; import { EV } from './sim.js';
const OUT = 1, MUS = .24; // how hard the whole thing is driven, and how far the music sits under a fight. On the menus it has the room to itself
const U = (a, b) => a + Math.random() * (b - a), clamp = (x, a, b) => Math.max(a, Math.min(b, x)), any = (n, k) => n + (Math.random() * k | 0);
const BAR = 240 / 146, ROUND = ['one', 'two', 'three', 'two'], LATE = ['four', 'three'];
// how much each place answers back, and how long it takes: land, sea, sky, space, lake
const PLACE = [{ echo: 1, d: 1 }, { echo: .22, d: 1.2 }, { echo: .16, d: 1.5 }, { echo: .55, d: 1.9 }, { echo: .75, d: .8 }];
// a touch of what each of them is made of in every punch: sparks, embers, the void, water, crystal. And how big they are
const SKIN = [k => any('zap', 2), k => 'ember', k => 'gulp', k => 'spray', k => 'chip'], BULK = [1, .87, 1.02, 1.08, .91];
export class Snd {
  constructor() { this.vol = 1; this.music = 1; this.still = this.tries = this.fresh = 0; this.asked = this.tapped = this.made = -1e9; this.away = false; this.bank = this.tape = this.on = null; this.at = {}; this.said = [0, 0]; this.live = []; this.pl = 0; this.scene = null; }
  // decoding needs no permission, so it's done while the game loads. The music can turn up a moment later
  async read(bytes, click) { const K = window.OfflineAudioContext || window.webkitOfflineAudioContext; if (!K || !bytes) return null; const raw = bytes.slice().buffer, c = new K(1, 64, 44100), buf = await new Promise((ok, no) => { const p = c.decodeAudioData(raw, ok, no); p?.then?.(ok, no); }); const d = buf.getChannelData(0), n = Math.min(d.length, buf.sampleRate * .3 | 0); let k = 0; for (let i = 1; i < n; i++) if (Math.abs(d[i]) > Math.abs(d[k])) k = i; return { buf, t0: k / buf.sampleRate - click }; }
  async load(bytes) { const r = await this.read(bytes, MAP.click); if (!r) return; this.t0 = r.t0; this.bank = r.buf; if (this.c) this.loops(); }
  async tune(bytes) { const r = await this.read(bytes, SCORE.click); if (!r) return; this.m0 = r.t0; this.tape = r.buf; }

  // ------------------------------------------------ keeping the sound alive
  // An iPhone can take the sound away from a page at any moment: a call, an alarm, Siri, another app, the screen locking. It
  // doesn't give it back by itself, and now and then it says it's playing while its clock stands still. So we watch that clock,
  // ask for the sound back, and when asking doesn't help we start again with a new one
  start() { if (this.c) return this.wake(true); this.open(); }
  open() {
    const K = window.AudioContext || window.webkitAudioContext; if (!K) return; this.loud(); let c; try { c = new K({ latencyHint: 'interactive' }); } catch { return; /* no sound on this device */ }
    this.wire(c); this.on = null; this.nt = c.currentTime + .08; this.still = this.tries = 0; this.last = -1; c.onstatechange = () => { if (c === this.c && c.state !== 'running') setTimeout(() => this.wake(false), 250); };
    if (this.eye) return; this.eye = setInterval(() => this.look(), 500); for (const t of ['touchend', 'pointerup', 'click', 'keydown']) addEventListener(t, () => this.wake(true), { capture: true, passive: true });
  }
  // web games are silent on a phone that's on silent unless they say they're playing something. With our own sound and music both off, leave other apps' music alone
  loud() { try { if (navigator.audioSession) navigator.audioSession.type = this.vol || this.music ? 'playback' : 'ambient'; } catch { /* older phones */ } }
  look() { const c = this.c; if (!c || this.away) return; const t = c.currentTime; if (c.state === 'running' && t !== this.last) { this.still = this.tries = this.fresh = 0; } else this.still++; this.last = t; if (this.still > 1) this.wake(false); }
  wake(tap) {
    const c = this.c, now = performance.now(); if (!c || this.away) return; if (c.state === 'closed') return void (tap && this.renew(now)); const stuck = c.state === 'running'; if (stuck && this.still < 2 || now - (tap ? this.tapped : this.asked) < (tap ? 350 : 900)) return;
    if (tap) { this.tapped = now; if (++this.tries > 2 && this.renew(now)) return; } this.asked = now; const go = () => { try { c.resume()?.catch?.(() => {}); } catch { /* the next tap tries again */ } }; if (!stuck) return go();
    let once = 0; const then = () => { if (!once++) go(); }; try { c.suspend()?.then?.(then, then); } catch { /* fine */ } setTimeout(then, 300);
  }
  // asking didn't help: throw it away and make another, unless the last few were no better
  renew(now) { if (now - this.made > 9000) this.fresh = 0; if (++this.fresh > 4) return false; this.made = now; const c = this.c; try { c.onstatechange = null; if (c.state !== 'closed') c.close()?.catch?.(() => {}); } catch { /* gone already */ } try { if (navigator.audioSession) navigator.audioSession.type = 'ambient'; } catch { /* older phones */ } this.open(); return true; }
  // off to another app, and back
  rest() { this.away = true; try { this.c?.suspend()?.catch?.(() => {}); } catch { /* fine */ } }
  back() { if (!this.away) return; this.away = false; this.still = 2; this.asked = -1e9; this.last = -1; this.wake(false); }
  // ------------------------------------------------ the desk
  wire(c) {
    this.c = c; this.born = performance.now(); this.live = []; this.scene = null; const g = (v, to) => { const n = c.createGain(); n.gain.value = v; n.connect(to); return n; }, f = (type, hz, q, to) => { const n = c.createBiquadFilter(); n.type = type; n.frequency.value = hz; n.Q.value = q; n.connect(to); return n; }, comp = (th, kn, ra, at, re, to) => { const n = c.createDynamicsCompressor(); n.threshold.value = th; n.knee.value = kn; n.ratio.value = ra; n.attack.value = at; n.release.value = re; n.connect(to); return n; };
    // last in line: a gentle hand on the level, then a hard stop. Nothing below 40 Hz gets this far, it only used up room
    const lim = this.end = comp(-3, 0, 20, .001, .09, c.destination), glue = comp(-15, 10, 2.6, .010, .16, lim); this.out = g(OUT, f('highpass', 40, .6, glue)); this.lp = f('lowpass', 20000, .5, this.out);
    this.fx = g(this.vol, this.lp); this.big = g(1, this.fx); this.small = g(1, this.fx); this.mlp = f('lowpass', 20000, .5, this.out); this.slo = false; this.mus = g(0, this.mlp); this.duck = g(1, this.mus); if (this.seq) this.mus.gain.value = this.band();
    // two walls, one each side, handing the sound back and forth and dulling it each time
    const side = (t, hz, pan) => { const d = c.createDelay(1), l = f('lowpass', hz, .4, d), w = c.createGain(); let o = this.fx; if (c.createStereoPanner) { o = c.createStereoPanner(); o.pan.value = pan; o.connect(this.fx); } d.delayTime.value = t; d.connect(w); w.connect(o); return { d, in: l, w }; }; const a = side(.17, 2700, -.7), b = side(.27, 1900, .7); a.d.connect(b.in); const back = g(.34, a.in); b.d.connect(back); this.echo = g(1, a.in); this.walls = [a, b]; this.room(this.pl, true);
    this.L = null; if (this.bank) this.loops();
  }
  room(p, now) { if (p === this.pl && !now) return; this.pl = p; const q = PLACE[p] || PLACE[0], t = this.c.currentTime; this.echo.gain.setTargetAtTime(q.echo * .5, t, .1); this.walls.forEach((w, i) => w.d.delayTime.setTargetAtTime((i ? .27 : .17) * q.d, t, .2)); }
  // sounds that never stop, only rise and fall
  loops() {
    const c = this.c, mk = (n, to, type, hz, q) => { const s = c.createBufferSource(), g = c.createGain(), m = MAP.at[n]; s.buffer = this.bank; s.loop = true; s.loopStart = this.t0 + m[0]; s.loopEnd = this.t0 + m[0] + m[1]; g.gain.value = 0; let b = null; if (type) { b = c.createBiquadFilter(); b.type = type; b.frequency.value = hz; b.Q.value = q; s.connect(b); b.connect(g); } else s.connect(g); g.connect(to); s.start(0, s.loopStart + Math.random() * m[1] * .9); return { g: g.gain, r: s.playbackRate, f: b && b.frequency, k: m[2] }; };
    this.L = { wind: mk('wind', this.small, 'bandpass', 700, .5), aura: mk('aura', this.small), charge: mk('charge', this.small), beam: mk('beam', this.big), pull: mk('pull', this.big), place: mk('wind', this.small, 'bandpass', 600, .8), hum: mk('void', this.small), falls: mk('wind', this.small, 'highpass', 900, .5) }; this.L.falls.r.value = 1.7;
  }
  // one sound. vol, rate, pan, at (seconds from now), echo, to, from (seconds into it)
  fire(n, o = {}) {
    const c = this.c, m = MAP.at[n]; if (!c || !this.bank || !m || c.state !== 'running' && performance.now() - this.born > 500 || this.still > 1) return null; const v = o.vol ?? 1; if (!(v > .004)) return null; const now = c.currentTime, t = now + (o.at || 0), key = n.replace(/\d$/, ''); if (!o.at && !o.free) { if (now - (this.at[key] ?? -1) < .03) return null; this.at[key] = now; }
    const s = c.createBufferSource(), g = c.createGain(), from = o.from || 0, rate = o.rate || 1; s.buffer = this.bank; s.playbackRate.value = rate; let e = g, k = m[2] * v; if (o.pan && c.createStereoPanner) { e = c.createStereoPanner(); e.pan.value = clamp(o.pan, -1, 1); g.connect(e); k *= 1.41; } g.gain.value = k; s.connect(g); e.connect(o.to || this.small); if (o.echo) { const w = c.createGain(); w.gain.value = o.echo; e.connect(w); w.connect(this.echo); }
    s.start(t, Math.max(0, this.t0 + m[0] + from), Math.max(.01, m[1] - from)); const x = { s, g, v, end: t + (m[1] - from) / rate }; if (o.to !== this.duck) { this.live = this.live.filter(q => q.end > now); this.live.push(x); if (this.live.length > 26) { let w = 0; this.live.forEach((q, i) => { if (q.v < this.live[w].v) w = i; }); this.cut(this.live.splice(w, 1)[0], .03); } } return x;
  }
  // something too big to come from one spot: two different takes of it, one each side, a breath apart
  wide(n, k, v, o = {}) { const i = Math.random() * k | 0, j = (i + 1 + (Math.random() * (k - 1) | 0)) % k, w = o.wide ?? .55; this.fire(n + i, { ...o, vol: v * .78, pan: clamp((o.pan || 0) - w, -1, 1), free: 1 }); this.fire(n + j, { ...o, vol: v * .72, pan: clamp((o.pan || 0) + w, -1, 1), rate: (o.rate || 1) * .97, at: (o.at || 0) + .008, free: 1 }); }
  cut(x, f = .06) { if (!x) return; const t = this.c.currentTime; try { x.g.gain.cancelScheduledValues(t); x.g.gain.setTargetAtTime(0, t, f / 3); x.s.stop(t + f * 2); } catch { /* it had finished */ } }
  // make room for something big
  dip(to, back, small = 1) { const t = this.c.currentTime, f = (g, v) => { g.cancelScheduledValues(t); g.setTargetAtTime(v, t, .006); g.setTargetAtTime(1, t + .09, back / 3); }; f(this.duck.gain, to); if (small < 1) f(this.small.gain, small); }
  tap() { this.fire('tap'); } go() { this.fire('go', { free: 1 }); } pick() { this.fire('pick'); }

  // ------------------------------------------------ what happens in the fight. near: how far from the camera, pan: left to right
  event(e, near, pan, G) {
    if (!this.c) return; const K = G.F.map(f => f.def.kind), k = K[e.a] ?? 0, q = clamp(30 / (near + 14), .10, 1), far = clamp(150 / (near + 60), .22, 1), p = clamp(pan, -.8, .8) * clamp(near / 9, .3, 1), r = U(.95, 1.055) * BULK[k], E = (.06 + .15 * (1 - q)), v = K[e.b] ?? 0; const f = (n, v, o = {}) => this.fire(n, { vol: v, rate: r, pan: p, echo: E, ...o }), B = { to: this.big, echo: .3 }, skin = (w, o = {}) => f(SKIN[k](), w, { rate: U(.92, 1.08), free: 1, ...o });
    switch (e.k) {
      case EV.SWING: f(e.q === 9 ? any('heave', 2) : any('swing', 3), (e.q === 9 ? 1.1 : .95) * q, { echo: 0 }); if (e.q === 9) this.cry(e.a, 'ha' + k, .8, q, p); break;
      case EV.HIT: { const h = e.p > 1.35; f(h ? any('heavy', 3) : any('hit', 6), q * (h ? 1 : .82 + .24 * e.p)); skin(q * (h ? .85 : .5)); this.cry(e.b, 'ow' + v, h ? .7 : .18, q, p); if (h) this.dip(.6, .3); break; }
      case EV.SMASH: this.dip(.32, .7, .55); this.wide('smash', 3, .72 + .10 * e.p, { ...B, pan: p * .5, rate: r * (1.08 - .05 * e.p) }); skin(1.1 * q, { rate: .8 }); this.cry(e.b, 'ow' + v, 1, 1.2 * q, p); break;
      case EV.LAUNCH: if (e.a === e.b) { f('fly', 1.3, B); f('launch', .9, { ...B, at: .12, rate: e.q === 1 ? 1.15 : .85 }); } else if (G.sent && e.a === G.sent.by) { this.slow(false); this.dip(.4, .6, .6); this.wide('smash', 3, .62, { ...B, pan: p * .5, rate: r * 1.06 }); f('launch', clamp(.75 + .1 * e.p, 0, 1.1), { ...B, at: .03, rate: 1.1 - .05 * Math.min(4, e.p) }); f('cloud', .5, { ...B, at: .02, rate: 1.3 }); } else if (e.p > 1.4) f('launch', clamp(.35 + .22 * e.p, 0, 1.1), { ...B, at: .07, rate: 1.12 - .05 * Math.min(4, e.p) }); break;
      case EV.BLOCK: f(any('block', 3), q * (.75 + .3 * Math.min(1.6, e.p))); break; case EV.PARRY: this.dip(.35, .9, .6); f('parry', e.q < .5 ? 1 : .7, { to: this.big, rate: 1, echo: .3 }); break; case EV.CRUSH: this.dip(.35, .7, .6); f('crush', 1, B); break;
      case EV.TELL: if (near < 900) f('tell', .55 + .5 * q, { rate: 1, echo: .2, free: 1 }); break; case EV.DASH: f(any('dash', 2), (e.p > 1 ? 1 : .7) * q); if (e.p === 3) f(any('vanish', 2), .45 * q, { rate: 1.15 }); break; case EV.RUSH: f(any('dash', 2), .62 * q, { rate: r * 1.1 }); break; case EV.VANISH: f(any('vanish', 2), .9 * q); break; case EV.ARRIVE: f('brake', 1.1 * q); f(any('dash', 2), .8 * q, { rate: r * .8 }); break;
      case EV.GO: if (e.p < .5) { f('tell', .6 * q, { rate: .62 }); f('charge', .5 * q, { free: 1 }); this.cry(e.a, 'ha' + k, 1, q, p); } else { this.dip(.45, .6, .7); f('fly', 1.3 * q, { ...B, rate: r * .92, free: 1 }); f('launch', 1.0 * q, { ...B, rate: r * 1.05 }); this.wide('boom', 3, .45 * q, { ...B, rate: r * 1.15 }); } break; case EV.RECOVER: f('dash1', .45 * q); break; case EV.FLY: f('fly', .9 * q); break; case EV.BRAKE: f('brake', .95 * q); break;
      case EV.LAND: f(e.q > 0 ? 'splash0' : any('step', 3), e.q > 0 ? .5 * q : 3.4 * q); break; case EV.CLOUD: f('cloud', 1.3, B); break; case EV.SPACE: f('cloud', 1.1, { ...B, rate: .7 }); f('home', .7, { ...B, rate: .5 }); break;
      case EV.GROUND: if (e.p > .9 || e.q > .5) { this.dip(.5, .5, .7); this.wide('boom', 3, clamp(.42 + .24 * e.p, .3, 1.15) * far, { ...B, pan: p * .5, rate: r * (1.1 - .06 * Math.min(4, e.p)) }); } else f(any('pop', 2), .7 * q, { rate: r * .85 }); break;
      case EV.LAKE: case EV.PLUNGE: if (e.p > 1.4) { this.dip(.45, .6, .7); f('plunge', clamp(.6 + .15 * e.p, 0, 1.15) * Math.max(.5, far), B); } else f(any('splash', 3), 1.1 * Math.max(.5, q)); break; case EV.SKIP: f(any('splash', 3), clamp(.6 + .3 * e.p, 0, 1.3) * Math.max(.4, far), { rate: r * 1.08 }); break;
      case EV.CLOSE: f(any('dash', 2), 1.1, { rate: r * .8 }); f('launch', .5, { ...B, rate: 1.4 }); break; case EV.SLIP: f(any('vanish', 2), .55, { rate: 1.3 }); break;
      case EV.ROCK: if (e.q < .5) { this.dip(.4, .6, .65); f('rock', 1.05 * Math.max(.5, far), { ...B, rate: r * U(.92, 1.06) }); } else if (e.q === 5) { const z = Math.max(.5, far); this.dip(.4, .7, .6); this.wide('boom', 3, .6 * z, { ...B, pan: p * .5, rate: 1.05 }); f(any('heavy', 3), 1.1 * z, B); f('rock', .55 * z, { ...B, rate: r * 1.35, at: .05 }); this.cry(e.b, 'ow' + v, .8, z, p); } else if (e.q === 6) { const z = Math.max(.5, far); f('rock', 1.0 * z, { ...B, rate: r * .82 }); f('cloud', .55 * z, { ...B, rate: 1.1 }); } else if (e.q > 2) f('rock', .62 * Math.max(.4, far), { ...B, rate: r * 1.2 }); else f('pop0', .9 * q); break;
      // a wall of stone: deeper than a tower, and it goes on coming down after
      case EV.WALL: { const z = Math.max(.5, far); if (e.p === 2) { f('rock', .85 * z, { ...B, rate: .95 }); break; } this.dip(.28, .9, .55); this.wide('boom', 3, .85 * z, { ...B, pan: p * .5, rate: .84 }); f('rock', 1.1 * z, { ...B, rate: .74 }); f('rock', .5 * z, { ...B, rate: .6, at: .32 }); break; }
      case EV.BOLT: f(any('bolt', 3), .9 * q, { rate: U(.95, 1.06) * [1.1, .84, .9, 1.05, .96][k] }); skin(.7 * q); break; case EV.BOOM: f(any('pop', 2), .95 * q); break; case EV.BEAM: this.dip(.5, .6, .8); f('beamon', 1, B); break; case EV.CLASH: this.dip(.3, 1, .6); f('clash', 1.05, B); break; case EV.WELL: f('well', 1, B); break;
      case EV.POP: this.dip(.45, .5, .7); f('wrong', 1.05, B); break; case EV.ARMOR: f('block2', 1.2 * q, { rate: .8 }); break; case EV.MIRROR: f('mirror', 1, { echo: .3 }); break; case EV.HOME: f('home', 1, { to: this.big, rate: [1.12, .75, .84, 1, .89][k] }); break;
      case EV.LEVEL: if (e.p === 5) { this.dip(.4, .7, .7); f('over', 1.05, { ...B, rate: BULK[k] }); } else if (e.p === 3) { this.dip(.6, .5, .85); f(G.w.stay >= 1 ? 'level3' : 'level2', G.w.stay >= 1 ? 1 : 1.35, { rate: 1, echo: .25 }); } else if (e.p < 3) f('level' + (e.p | 0), .95 * Math.max(.4, q), { rate: 1 }); break;
      case EV.LIFT: this.play1(k, 0); break; case EV.SCENE: f('tomb', 1.05, { to: this.big, rate: U(.94, 1.08), echo: .25 }); break;
      case EV.NOVA: this.cut(this.scene?.x, .05); this.scene = null; this.dip(.06, 2.2, .3); f('nova' + k, 1.02, { ...B, rate: 1, pan: 0, free: 1 }); this.wide('boom', 3, .6, { ...B, rate: .8, at: .05, wide: .8 }); break;
      case EV.KO: this.cut(this.scene?.x, .05); this.scene = null; this.stopMusic(.25); this.dip(.1, 2, .35); f('ko', 1, { ...B, rate: 1, pan: 0 }); this.wide('smash', 3, .55, { ...B, rate: .85, wide: .8 }); break;
    }
  }
  // a grunt now and then, never two in a hurry. odds: how likely this one is to be heard at all
  cry(i, n, odds, v, p) { const t = performance.now(); if (t < this.said[i] || Math.random() > odds) return; this.said[i] = t + U(900, 2200); this.fire(n, { vol: v, rate: U(.93, 1.08), pan: p, echo: .1, free: 1 }); }
  // a finishing move's own score, kept in step with the picture. t: seconds since it began
  play1(k, t) { this.cut(this.scene?.x, .04); this.scene = null; const x = this.fire('ult' + k, { to: this.big, from: t, free: 1, echo: .06 }); if (!x) return; const g = this.duck.gain, n = this.c.currentTime; g.cancelScheduledValues(n); g.setTargetAtTime(.12, n, .06); g.setTargetAtTime(1, n + Math.max(.2, 4.6 - t), .5); this.scene = { x, k, t0: n - t }; }
  keep(k, t) { const s = this.scene; if (!this.c || t < .05 || t > (MAP.at['ult' + k]?.[1] || 0) - .15) return; if (!s || s.k !== k || Math.abs(this.c.currentTime - s.t0 - t) > .2) { if (performance.now() - (this.kept || 0) < 500) return; this.kept = performance.now(); this.play1(k, t); } }
  // what was left standing comes down. l: how far off it is
  thud(b, l, pan) { if (!this.c) return; const v = clamp((b.big ? 120 : 46) / (l + 40), .12, 1), o = { to: this.big, echo: .35, pan: clamp(pan, -.7, .7) * .7 }; if (b.sea) return void this.fire('plunge', { ...o, vol: .8 * v, rate: .85 }); if (b.big) this.wide('boom', 3, .95 * v, { ...o, rate: .66 }); this.fire('rock', { ...o, vol: (b.big ? 1 : .8) * v, rate: b.big ? .55 : U(.66, .8), free: 1 }); this.fire('rock', { ...o, vol: .4 * v, rate: b.big ? .7 : .95, at: .16, free: 1 }); }
  // the waterfall, by how near you are to it
  falls(d) { const L = this.L; if (!this.c || !L) return; L.falls.g.setTargetAtTime(L.falls.k * (d < 300 ? .62 * (1 - d / 300) ** 2.4 : 0), this.c.currentTime, .25); }
  roar(k = 0, v = 1) { this.fire('roar' + k, { vol: v, to: this.big, echo: .3, free: 1 }); }
  call() { this.dip(.6, .6); this.fire('fight', { to: this.big, echo: .3, free: 1 }); } // "Fight!"
  step(p, hard, wet, big) { this.fire(any(wet ? 'wade' : 'step', wet ? 2 : 3), { vol: clamp(.35 + .75 * hard, 0, 1.3) * (big ? 1.7 : 1), rate: U(.9, 1.12) * (big ? .7 : 1), pan: p }); }
  // every picture: how fast the air moves, how hard the power hums, where we are
  air(speed, charge, beam, alt, flame, pull = 0, pl = 0) {
    const L = this.L; if (!this.c || !L) return; const t = this.c.currentTime, s = (p, v, k = .07) => p.setTargetAtTime(v, t, k), place = pl > 4 ? 0 : pl, S = clamp(speed / 260, 0, 1), thin = alt > 14000 ? clamp(1 - (alt - 14000) / 26000, 0, 1) : 1, on = speed + charge + beam + flame + alt !== 0 || pull;
    this.room(place); s(L.wind.g, L.wind.k * S ** 1.3 * .75 * (.3 + .7 * thin)); s(L.wind.r, .75 + .75 * S); s(L.wind.f, 500 + 1500 * S); s(L.aura.g, L.aura.k * clamp(flame, 0, 1.2) * .38); s(L.aura.r, .92 + .16 * clamp(flame, 0, 1)); s(L.charge.g, L.charge.k * clamp(charge * 1.4, 0, 1) * .5, .05); s(L.charge.r, .72 + .95 * charge, .08); s(L.beam.g, L.beam.k * beam * .8, .03); s(L.pull.g, L.pull.k * pull * .75, .05); s(L.pull.r, .85 + .2 * pull, .2);
    // wind over the canyon, the sea, high air; and in space only a hum
    const T = performance.now() / 1000, sw = .5 + .5 * Math.sin(T * [.6, 1.05, .8, .5, .7][place]); s(L.place.g, on ? L.place.k * [.10 + .08 * sw, .12 + .20 * sw ** 2, .15 + .14 * sw, 0, .09 + .06 * sw][place] : 0, .3); s(L.place.f, [430 + 260 * sw, 520 + 900 * sw, 700 + 500 * sw, 300, 480 + 200 * sw][place], .3); s(L.place.r, [.8, .7, 1.05, .6, .8][place], .4); s(L.hum.g, on && place === 3 ? L.hum.k * 1.2 : 0, .5); s(this.lp.frequency, this.slo ? 560 : 4200 + 15800 * thin * thin, this.slo ? .10 : t < (this.woke || 0) ? .015 : .25);
  }
  // time slows down: everything goes under, the music as well, and it all comes back in a rush
  slow(on) { if (!this.c || this.slo === on) return; this.slo = on; const t = this.c.currentTime; this.mlp.frequency.setTargetAtTime(on ? 380 : 20000, t, on ? .06 : .02); if (on) this.fire('cloud', { vol: .75, rate: .5, to: this.big, free: 1 }); else { this.woke = t + .35; this.lp.frequency.setTargetAtTime(20000, t, .012); } }
  hush() { if (!this.c) return; this.falls(1e4); this.air(0, 0, 0, 0, 0); if (this.scene) { this.cut(this.scene.x, .05); this.scene = null; } }
  set(v, m) { this.vol = v; this.music = m; this.loud(); if (!this.c) return; const t = this.c.currentTime; this.fx.gain.setTargetAtTime(v, t, .05); if (this.seq) this.mus.gain.setTargetAtTime(this.band(), t, .05); }

  // ------------------------------------------------ the music: E minor, 146 beats a minute, an orchestra and war drums, mixed beforehand.
  // It comes in stretches that join up on the beat, each one's echo trailing over the start of the next. When somebody's nearly down
  // it changes up at the next bar line. The menus get the same tune at half the speed
  play(calm = false) {
    if (!this.c || this.seq && this.calm === calm) return; clearInterval(this.seq); const t = this.c.currentTime, g = this.mus.gain; this.quiet(calm ? .5 : .06); this.calm = calm; this.st = this.heat = 0; this.hot = false; this.nt = t + (calm ? .3 : .08);
    g.cancelScheduledValues(t); g.setTargetAtTime(this.band(), t, .02); this.duck.gain.cancelScheduledValues(t); this.duck.gain.setTargetAtTime(1, t, .02); this.seq = setInterval(() => this.tick(), 200); this.tick();
  }
  band(k = this.calm ? 1.8 : 1) { return MUS * this.music * k; }
  stopMusic(f = .4) { if (!this.seq) return; clearInterval(this.seq); this.seq = null; this.quiet(f); }
  quiet(f) { const p = this.on; this.on = null; if (p) try { p.g.gain.setTargetAtTime(0, this.c.currentTime, f / 4); p.s.stop(this.c.currentTime + f * 2); } catch { /* it had finished */ } }
  tick() { const c = this.c, now = c.currentTime; if (c.state !== 'running' || !this.tape) return; if (this.nt < now - .1) this.nt = now + .05; if (!this.calm && this.heat > .5 !== this.hot) this.turn(now); if (this.nt < now + 1) this.part(this.calm ? 'calm' : (this.hot ? LATE : ROUND)[this.st++ % (this.hot ? 2 : 4)], this.nt); }
  part(n, at, from = 0) { const c = this.c, m = SCORE.at[n], s = c.createBufferSource(), g = c.createGain(); s.buffer = this.tape; s.connect(g); g.connect(this.duck); s.start(at, Math.max(0, this.m0 + m[0] + from), m[1] - from); this.on = { s, g, n, t0: at - from }; this.nt = at - from + m[2]; }
  // the same bar of the hotter version if the chords are the same, otherwise from its top
  turn(now) { const p = this.on; if (p && p.t0 > now) return; this.hot = !this.hot; this.st = 0; if (!p) return; const at = p.t0 + Math.ceil((now + .08 - p.t0) / BAR) * BAR; if (at > this.nt - .01) return; p.g.gain.setTargetAtTime(0, at, .04); p.s.stop(at + .5); this.st = 1; this.part(this.hot ? 'four' : 'two', at, p.n === 'three' ? 0 : at - p.t0); }
  // how it ends: up into the light, or down in the dark
  sting(won) { if (!this.c) return; clearInterval(this.seq); this.seq = null; this.quiet(.12); const t = this.c.currentTime; for (const [g, v] of [[this.mus.gain, this.band(2)], [this.duck.gain, 1]]) { g.cancelScheduledValues(t); g.setTargetAtTime(v, t, .01); } if (this.tape && this.c.state === 'running') this.part(won ? 'won' : 'lost', t + .03); }
}
