// How a master stands, gathers, throws and guards. The body follows the element: arms go where it is, hips and shoulders turn after it, weight sinks under it.
import { ST } from './sim.js';
const cl = (x, a, b) => Math.max(a, Math.min(b, x)), sm = (a, b, x) => { const t = cl((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, S = Math.sin, C = Math.cos;
const E = { IDLE: 1, DRAW: 2, CAST: 3, FORM: 4, WARD: 5, SLIP: 6, REEL: 7, FALL: 8, DOWN: 9, RISE: 10, KO: 11, WON: 12, GREAT: 13 };
const legs = (wide, low) => ({ LF: [.16 + wide * .16, -.80 + low * .10, .34 + wide * .06], LK: [.3 + wide * .4, 0, .9], RF: [-.22 - wide * .12, -.78 + low * .10, -.36 - wide * .06], RK: [-.5 - wide * .2, 0, .85] });
// reaching for a point: d is the way to it from the chest, x to their left, y up, z ahead
const reach = (d, t, w) => { const yw = Math.atan2(d[0], Math.max(d[2], .15)) * 57.3, y = cl(yw, -75, 75), p = cl(-d[1] * 28, -30, 24), a = w.beat * t, q = w.wave; return { at: [d[0] * .07 + S(a) * .015, -.13 - w.low * .10, .05 + d[2] * .03], hi: [8, y * .30 - 14 * w.lead, 0], ch: [p * .5 + 6, y * .62 - 10 * w.lead, -d[0] * 7], hd: [p * .3, y * .35, 0],
  LH: [d[0] * .78 + .15 + q * S(a), cl(d[1] * .72 + .03 + q * C(a), -.75, .92), cl(d[2] * .80, .12, .9)], LE: [.75, -.55, -.1], LP: [d[0] - .35, d[1] + .1, d[2]], LD: [d[0] * .6 + .2, .55 + d[1], d[2] * .6], LC: .10,
  RH: [d[0] * .62 - .17 + q * S(a + 2.4), cl(d[1] * .60 - .12 + q * C(a + 2.4), -.80, .85), cl(d[2] * .58, .10, .8)], RE: [-.75, -.5, -.2], RP: [d[0] + .35, d[1] + .1, d[2]], RD: [d[0] * .6 - .2, .55 + d[1], d[2] * .6], RC: .12, ...legs(w.wide, w.low) }; };
const WAY = [ // water, fire, earth, air, bolt, lava, pull, tone, crystal
  { beat: 5.2, wave: .10, low: .5, wide: .35, lead: .8 }, { beat: 15, wave: .025, low: .6, wide: .3, lead: 1.4 }, { beat: 2, wave: .02, low: 1.7, wide: 1, lead: 0 }, { beat: 8.5, wave: .22, low: .1, wide: 0, lead: .6 }, { beat: 30, wave: .012, low: .5, wide: .2, lead: 1.6 }, { beat: 3, wave: .05, low: 1.2, wide: .8, lead: .3 }, { beat: 3, wave: .04, low: .2, wide: 0, lead: 1 }, { beat: 40, wave: .02, low: .8, wide: .5, lead: 0 }, { beat: 3, wave: .03, low: 1.3, wide: .9, lead: .2 }];
// how each of them lets go: [quick one, heavy one]. A quick one changes hands every time
const LET = [['palm', 'beam'], ['cross', 'beam'], ['palm', 'hurl'], ['hook', 'palm'], ['jab', 'beam'], ['hook', 'hurl'], ['palm', 'hurl'], ['palm', 'roar'], ['cross', 'smash']];
export function act(M, i, s, o) {
  const g = M.g, D = g.F[i].def, t = s.t * 60, H = g.H[i] || 1.9, b = M.b?.[i] || ((M.b ??= [])[i] = {}); Object.assign(b, { x: s.x, y: s.y, z: s.z, vx: s.vx, vy: s.vy, vz: s.vz, yaw: s.yaw, t, pt: 60, grounded: s.gr, kind: D.kind, mv: 0, aim: 0, uy: 0, charge: 0, lvl: 0, side: 0, lx: s.dx, ly: 0, lz: s.dz, lkind: 0, dist: 0, hp: s.hp, ko: s.ko, vol: 0, fly: s.fl, show: null, seek: 0, tgt: s.tgt, form: null, st: ST.FREE });
  const cy = C(s.yaw), sy = S(s.yaw), d0 = [s.cx - s.x, s.cy - s.y - H * .76, s.cz - s.z], d = [d0[0] * cy - d0[2] * sy, d0[1], d0[0] * sy + d0[2] * cy], l = Math.hypot(...d) || 1; for (let k = 0; k < 3; k++) d[k] /= l; const w = WAY[s.el] || WAY[0];
  switch (s.st) {
    case E.DRAW: b.st = 30; b.lt = d; b.big = sm(.25, 1.1, s.t); b.form = a => ({ p: reach(d, a.time, { ...w, low: w.low + .5 * b.big }), rate: 21, run: 1, still: 0, grit: .4 + .5 * b.big, tremble: b.big * (s.el === 2 || s.el === 5 || s.el === 8 ? .5 : .15), aura: .18 + .3 * b.big, jaw: .05 }); break;
    case E.CAST: { if (b.was !== E.CAST || t < b.ct) { b.n = (b.n || 0) + 1; b.hard = b.big > .45; } b.ct = t; b.st = 30; const n = LET[s.el][b.hard ? 1 : 0], p = b.n & 1 && n !== 'beam' && n !== 'hurl' && n !== 'roar' ? '~' + n : n; b.form = () => ({ n: p, rate: t < 9 ? 58 : 24, run: 0, still: 1, yell: t < 12 ? .8 : .1, aura: .5 * (1 - sm(6, 20, t)), grit: .6 }); break; }
    case E.FORM: b.st = 30; b.form = a => ({ p: reach([S(a.time * 9) * .2, .15, .95], a.time, { ...w, beat: 14, wave: .06 }), rate: 30, run: 1, still: 0, yell: .5, aura: .4, tremble: .3 }); break;
    case E.WARD: b.st = 30; b.form = a => ({ p: { ...reach([0, .10, .9], a.time, { ...w, wave: .16, beat: s.el === 2 || s.el === 8 ? 1 : 7, low: 1.2, wide: .8, lead: 0 }), hi: [10, 0, 0], ch: [10, 0, 0] }, rate: 34, run: 1, still: 1, grit: .8, aura: .25 }); break;
    case E.GREAT: b.st = 30; b.form = () => ({ n: t < 70 ? 'lift' : 'hurl', rate: 17, run: 0, still: 1, yell: 1, jaw: 1, aura: 1, tremble: .5 }); break;
    case E.SLIP: b.st = ST.DASH; b.seek = 0; break;
    case E.REEL: b.st = ST.STUN; break;
    case E.FALL: b.st = s.ko && s.gr ? ST.KO : ST.LAUNCH; b.vol = 0; break;
    case E.DOWN: b.st = ST.DOWN; break; case E.RISE: b.st = ST.RECOVER; break; case E.KO: b.st = ST.KO; break; case E.WON: b.st = ST.WIN; break;
  }
  b.was = s.st; void o; return b;
}
