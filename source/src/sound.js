// Every sound is made here, live: no recordings.
const R = () => Math.random() * 2 - 1, U = (a, b) => a + Math.random() * (b - a);
export class Snd {
  constructor(ctx) { this.vol = 1; this.music = 1; this.still = this.tries = this.fresh = 0; this.asked = this.tapped = this.made = -1e9; this.away = false; if (ctx) this.wire(ctx); }

  // ------------------------------------------------ keeping the sound alive
  // An iPhone can take the sound away from a page at any moment: a call, an alarm, Siri, another app, the screen locking. It
  // doesn't give it back by itself, and now and then it says it's playing while its clock stands still. So we watch that clock,
  // ask for the sound back, and when asking doesn't help we start again with a new one
  start() { if (this.c) return this.wake(true); this.open(); }
  open() {
    const K = window.AudioContext || window.webkitAudioContext; if (!K) return; this.loud(); let c; try { c = new K({ latencyHint: 'interactive' }); } catch { return; /* no sound on this device */ }
    this.wire(c); this.nt = c.currentTime + .08; this.still = this.tries = 0; this.last = -1; c.onstatechange = () => { if (c === this.c && c.state !== 'running') setTimeout(() => this.wake(false), 250); };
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
  wire(c) {
    this.c = c; const g = (v, to) => { const n = c.createGain(); n.gain.value = v; n.connect(to); return n; }; const cp = c.createDynamicsCompressor(); cp.threshold.value = -14; cp.knee.value = 12; cp.ratio.value = 7; cp.attack.value = .003; cp.release.value = .18; const lm = c.createDynamicsCompressor(); lm.threshold.value = -5; lm.knee.value = 0; lm.ratio.value = 20; lm.attack.value = .001; lm.release.value = .09; cp.connect(lm); lm.connect(c.destination); this.end = lm; this.out = g(this.vol * .72, cp); this.lp = c.createBiquadFilter(); this.lp.type = 'lowpass'; this.lp.frequency.value = 20000; this.lp.connect(this.out); this.fx = g(1, this.lp); this.mus = g(.24 * this.music, this.lp); this.duck = g(1, this.mus);
    const N = c.sampleRate * 2, b = this.noise = c.createBuffer(1, N, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < N; i++) d[i] = R(); const L = c.sampleRate * 2.2 | 0, ir = c.createBuffer(2, L, c.sampleRate); for (let k = 0; k < 2; k++) { const q = ir.getChannelData(k); let z = 0; for (let i = 0; i < L; i++) { const t = i / L; z += (R() - z) * (.55 - .45 * t); q[i] = z * (1 - t) ** 3.2; } } const cv = c.createConvolver(); cv.buffer = ir; cv.connect(this.lp); this.rev = g(.9, cv); const sh = this.dist = c.createWaveShaper(), cur = new Float32Array(1024); for (let i = 0; i < 1024; i++) { const x = i / 512 - 1; cur[i] = Math.tanh(x * 3.2); } sh.curve = cur; sh.connect(this.fx);
    // sounds that never stop, only rise and fall
    this.wind = this.loop('bandpass', 500, .8, 0); this.hum = c.createOscillator(); this.hum.type = 'sawtooth'; this.hum.frequency.value = 60; this.humF = c.createBiquadFilter(); this.humF.type = 'lowpass'; this.humF.frequency.value = 300; this.humG = g(0, this.dist); this.hum.connect(this.humF); this.humF.connect(this.humG); this.hum.start(); this.fire = this.loop('bandpass', 1400, .5, 0); this.ray = this.loop('bandpass', 900, .4, 0);
  }
  loop(type, f, q, v) { const c = this.c, s = c.createBufferSource(); s.buffer = this.noise; s.loop = true; const b = c.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; const g = c.createGain(); g.gain.value = v; s.connect(b); b.connect(g); g.connect(this.fx); s.start(); return { f: b.frequency, g: g.gain }; }
  env(g, t, v, a, d) { g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); }
  tone(type, f0, f1, d, v, o = {}) { const c = this.c, t = c.currentTime + (o.at || 0), s = c.createOscillator(), g = c.createGain(); s.type = type; s.frequency.setValueAtTime(f0, t); s.frequency.exponentialRampToValueAtTime(Math.max(8, f1), t + (o.sweep || d)); this.env(g, t, v, o.a || .002, d); s.connect(g); g.connect(o.to || this.fx); if (o.rev) { const r = c.createGain(); r.gain.value = o.rev; g.connect(r); r.connect(this.rev); } s.start(t); s.stop(t + d + .1); }
  hiss(type, f0, f1, q, d, v, o = {}) { const c = this.c, t = c.currentTime + (o.at || 0), s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.noise; s.loop = true; b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f0, t); b.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + (o.sweep || d)); this.env(g, t, v, o.a || .002, d); s.connect(b); b.connect(g); g.connect(o.to || this.fx); if (o.rev) { const r = c.createGain(); r.gain.value = o.rev; g.connect(r); r.connect(this.rev); } s.start(t, Math.random()); s.stop(t + d + .1); }
  hit(k = 1) { if (!this.c) return; this.tone('sine', 190 * U(.9, 1.1), 46, .17 + .06 * k, 1.35 * Math.min(1.2, .55 + .45 * k), {}); this.hiss('bandpass', 2400 * U(.85, 1.15), 600, .6, .10 + .05 * k, 1.5, {}); this.hiss('highpass', 5200, 3000, .5, .03, .8); }
  smash(l = 2) { if (!this.c) return; this.dip(.35, .5); this.tone('sine', 130, 24, .9 + .25 * l, 1.15, { rev: .25 }); this.tone('triangle', 260, 40, .18, .8, { to: this.dist }); this.hiss('lowpass', 3600, 110, .6, .7 + .2 * l, 1.0, { rev: .5 }); this.hiss('highpass', 4000, 1500, .4, .06, .9); this.hiss('bandpass', 1500, 320, .6, .28, .8); }
  boom(s = 1) { if (!this.c) return; this.dip(.5, .4); this.tone('sine', 82, 20, 1.0 + .5 * s, Math.min(1.2, .6 + .3 * s), { rev: .3 }); this.hiss('lowpass', 1500, 70, .5, 1.1 + .6 * s, Math.min(1.2, .6 + .25 * s), { rev: .6 }); for (let i = 0; i < 4 + 3 * s; i++) this.hiss('bandpass', U(300, 1400), U(120, 500), 1.2, U(.05, .16), U(.12, .3), { at: U(.1, .8) }); }
  whoosh(k = 1, up = 1) { if (!this.c) return; this.hiss('bandpass', up ? 350 : 2400, up ? 2600 : 300, .9, .26 * k + .08, .95 * Math.min(1.4, k), { a: .05 }); }
  // taking off
  lift(k = 1) { if (!this.c) return; this.hiss('bandpass', 260, 1900, .8, .42 * k, .8, { a: .04 }); this.tone('sine', 70, 150, .30 * k, .5); }
  zip() { if (!this.c) return; this.hiss('bandpass', 900, 5200, 1.2, .18, 1.5, { a: .01 }); this.tone('square', 700, 2600, .10, .12); }
  splash(s = 1) { if (!this.c) return; this.hiss('highpass', 700, 2200, .4, .5 + .35 * s, .30 + .12 * s, { a: .01, rev: .2 }); this.hiss('lowpass', 900, 160, .5, .6 + .4 * s, .45 + .15 * s); this.tone('sine', 110, 32, .35, .5); }
  parry() { if (!this.c) return; this.dip(.3, .7); for (const [f, v] of [[1310, .20], [1970, .15], [2830, .10], [4210, .06]]) this.tone('sine', f, f * .995, 1.1, v, { rev: .6 }); this.hiss('highpass', 6000, 3000, .5, .05, .7); this.tone('sine', 220, 60, .2, .7); }
  block() { if (!this.c) return; this.tone('triangle', 210, 80, .18, 1.3); this.hiss('bandpass', 900, 380, .8, .12, 1.2); }
  level(l) { if (!this.c) return; const f = [0, 330, 440, 660][l] || 330; this.tone('square', f, f * 1.5, .16, .09, { rev: .2 }); if (l === 3) { this.tone('sawtooth', 165, 660, .5, .12, { to: this.dist, rev: .2 }); this.tone('square', 990, 1320, .35, .08, { at: .07, rev: .4 }); this.hiss('bandpass', 700, 5200, .8, .45, .30, { a: .05 }); } }
  bolt() { if (!this.c) return; this.tone('sawtooth', 1500, 220, .20, .38); this.hiss('bandpass', 3600, 900, 1, .16, .7); }
  pop(s = 1) { if (!this.c) return; this.tone('sine', 150, 38, .3, .65 * s); this.hiss('lowpass', 2600, 180, .6, .32, .5 * s); }
  roar() { if (!this.c) return; const c = this.c, t = c.currentTime; for (const [f, v] of [[62, .30], [93, .22], [127, .14]]) this.tone('sawtooth', f * 1.35, f * .8, 1.25, v, { a: .12, to: this.dist, rev: .25, sweep: 1.2 }); this.hiss('bandpass', 620, 300, 1.3, 1.2, .45, { a: .1, rev: .3 }); void t; }
  nova() { if (!this.c) return; this.dip(.1, 1.8); this.hiss('highpass', 9000, 400, .4, .35, .5); this.tone('sine', 60, 16, 3.6, 1.25, { rev: .5 }); this.hiss('lowpass', 5200, 60, .5, 3.4, 1.15, { rev: .8 }); this.hiss('bandpass', 240, 90, .7, 3, .8, { at: .25, a: .4 }); }
  // steel catching the light: they're about to move
  tell() { if (!this.c) return; for (const [f, v, d] of [[3140, .16, .34], [4710, .10, .26], [6280, .05, .18]]) this.tone('sine', f, f * 1.012, d, v, { rev: .5 }); this.hiss('highpass', 7000, 9000, .7, .07, .5); }
  brake() { if (!this.c) return; this.hiss('bandpass', 2600, 420, .9, .22, 1.3); this.tone('triangle', 160, 90, .14, .6); }
  tap() { if (!this.c) return; this.tone('square', 520, 780, .07, .16); this.hiss('highpass', 4000, 4000, .5, .02, .3); }
  ko() { if (!this.c) return; this.stopMusic(1.2); [0, 3, 7, 12].forEach((n, i) => this.tone('sawtooth', 110 * 2 ** (n / 12), 110 * 2 ** (n / 12), 1.8, .11, { at: .02 * i, a: .02, to: this.dist, rev: .5 })); }
  dip(to, back) { const g = this.duck.gain, t = this.c.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(Math.min(1, to), t); g.linearRampToValueAtTime(1, t + back); }
  // every picture: how fast the air moves, how hard the power hums, how high up we are
  air(speed, charge, beam, alt, flame) { if (!this.c) return; const t = this.c.currentTime, s = (p, v, k = .07) => p.setTargetAtTime(v, t, k); const thin = alt > 14000 ? Math.max(0, 1 - (alt - 14000) / 26000) : 1; s(this.wind.g, Math.min(.55, speed / 420) * (.12 + .88 * thin)); s(this.wind.f, 260 + Math.min(1500, speed * 3)); s(this.humG.gain, charge * .16); s(this.hum.frequency, 46 + charge * 74, .1); s(this.humF.frequency, 220 + charge * 1100, .1); s(this.fire.g, flame * .10); s(this.ray.g, beam * .55, .04); s(this.lp.frequency, 620 + 19000 * thin * thin, .25); }
  hush() { if (this.c) this.air(0, 0, 0, 0, 0); }
  set(v, m) { this.vol = v; this.music = m; this.loud(); if (this.c) { this.out.gain.setTargetAtTime(v * .72, this.c.currentTime, .05); this.mus.gain.setTargetAtTime(.24 * m, this.c.currentTime, .05); } }

  // ------------------------------------------------ the music: steppers drums, a heavy bass and an off-beat organ
  play() { if (!this.c || this.seq) return; this.st = 0; this.nt = this.c.currentTime + .08; this.heat = 0; this.duck.gain.setTargetAtTime(1, this.c.currentTime, .05); this.seq = setInterval(() => this.tick(), 45); }
  stopMusic(f = .4) { if (!this.seq) return; clearInterval(this.seq); this.seq = null; const g = this.duck.gain, t = this.c.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(.0001, t + f); }
  tick() { const s16 = 60 / 146 / 4; if (this.nt < this.c.currentTime - .3) this.nt = this.c.currentTime + .05; while (this.nt < this.c.currentTime + .18) { this.step16(this.st, this.nt - this.c.currentTime, s16); this.nt += s16; this.st = (this.st + 1) % 256; } }
  step16(n, at, d) {
    const s = n % 16, bar = (n / 16 | 0), sec = bar % 16, hot = this.heat > .5; at = Math.max(0, at); const M = { to: this.duck, at }; const root = [0, 0, 3, -2, 0, 0, 5, 7][bar % 8], hz = k => 41.2 * 2 ** ((k + root) / 12);
    if (s % 4 === 0) { this.tone('sine', 128, 41, .20, .95, M); this.hiss('highpass', 3500, 2500, .5, .012, .22, M); }
    if (s === 8) { this.hiss('bandpass', 1900, 1300, .8, .15, .62, { ...M, rev: .12 }); this.tone('triangle', 235, 150, .09, .42, M); } if (s === 14 && bar % 2) this.hiss('bandpass', 2300, 1700, 1.2, .06, .26, M);
    if (s % 2 === 0) this.hiss('highpass', 8200, 8200, .7, s % 4 === 2 ? .085 : .028, s % 4 === 2 ? .20 : .11, M);
    const bass = [[0, 0, 5], [6, 0, 2], [8, 7, 2], [11, 10, 2], [14, 12, 2]]; for (const [q, k, l] of bass) if (q === s) { this.tone('triangle', hz(k), hz(k), d * l * 1.25, .80, { ...M, a: .008 }); this.tone('sawtooth', hz(k) * 2, hz(k) * 2, d * l, .085, { ...M, a: .008 }); }
    if (s % 8 === 4 || s % 8 === 6 && hot) for (const k of [24, 27, 31]) this.tone('square', hz(k), hz(k), .075, .050, { ...M, rev: .10 });
    if (sec >= 8 || hot) { const mel = [0, , , 3, , , 7, , 10, , 7, , 3, , 5, ,][s]; if (mel !== undefined && bar % 2 === 0) this.tone('sawtooth', hz(mel + 36), hz(mel + 36), d * 2.4, .050, { ...M, a: .01, rev: .3 }); if (bar % 4 === 3 && s >= 8 && s % 2 === 0) this.tone('sine', 190 - (s - 8) * 13, 70, .22, .55, { ...M, rev: .15 }); }
    if (bar % 8 === 0 && s === 0) for (const k of [12, 19, 24, 27]) this.tone('sawtooth', hz(k), hz(k), 1.3, .055, { ...M, a: .02, rev: .4 });
  }
}
