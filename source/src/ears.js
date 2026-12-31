// What the element game sounds like. Everything is a real recording out of the game's one tape, pitched to the size of whatever made it.
import { ES, EX, GOAL } from './elem.js';
const cl = (x, a, b) => Math.max(a, Math.min(b, x)), U = (a, b) => a + Math.random() * (b - a), any = (n, k) => n + (Math.random() * k | 0);
export function ears(C, S) {
  const { snd } = C; let hold = 0, moving = 0;
  const hear = e => {
    if (!snd.c || S.at !== 'fight' && S.at !== 'pick' && S.at !== 'hub') return; const E = C.G.el, v = E.v, G = C.G, a = v[e.a & 3], cw = G.G.camW, near = Math.hypot(e.pos[0] - cw.x, e.pos[1] - cw.y, e.pos[2] - cw.z), q = cl(26 / (near + 12), .10, 1) * (S.at === 'fight' ? 1 : .55), F = G.cam.ff || [0, 0, 1], x = e.pos[0] - cw.x, z = e.pos[2] - cw.z, p = cl((F[0] * z - F[2] * x) / (near + 2), -.8, .8) * cl(near / 7, .3, 1), el = a?.el ?? 2, K = i => G.F[i]?.def.kind ?? 0, f = (n, vol, o = {}) => snd.fire(n, { vol: vol * q, rate: U(.94, 1.07), pan: p, echo: .12, ...o, ...(o.r ? { rate: o.r * U(.95, 1.05) } : {}) }), Bg = { to: snd.big, echo: .3 };
    switch (e.k) {
      case EX.PULL: if (e.b === 0) f('gulp', .55, { r: 1.0 }); else if (e.b === 1) f('ember', .9); else if (e.b === 2 || e.b === 20) f('rock', e.b === 20 ? .55 : .42, { r: 1.25 }); else if (e.b === 22) { snd.dip(.4, .8, .6); f('rock', 1.2, { ...Bg, r: .6 }); } else if (e.b === 3) f(any('swing', 3), .7, { r: .7 }); else if (e.b === 4) f('zap1', .5, { r: 1.1 }); else if (e.b === 5) f('rock', .4, { r: .9 }); else if (e.b === 6) f('well', .35, { r: 1.4 }); else if (e.b === 7) f('tell', .5, { r: .7 }); else f('chip', .8); break;
      case EX.CAST: { const k = cl(e.q / 3000, .25, 1.2); f(any('swing', 3), .8, { echo: 0 }); snd.cry(e.a & 3, 'ha' + K(e.a & 3), .5, q, p); if (el === 0) f(any('splash', 3), .55 + .5 * k, { r: 1.2 - .25 * k }); else if (el === 1) f(any('bolt', 3), .5 + .4 * k, { r: .85 }); else if (el === 2) f(any('heave', 2), .9, { r: .9 }); else if (el === 3) { f('cloud', .5 + .4 * k, { r: 1.3 }); f(any('dash', 2), .7, { r: .8 }); } else if (el === 5) { f('ember', 1, { r: .7 }); f(any('heave', 2), .7, { r: .8 }); } else if (el === 6) f('launch', .7, { ...Bg, r: .8 }); break; }
      case EX.FORM: if (e.b === 3 && (hold = (hold + 1) % 3) === 0) f('cloud', .4, { r: 1.2 }); break;
      case EX.FREEZE: f('chip', 1, { r: 1.4 }); f('mirror', .5, { r: 1.5 }); break;
      case EX.HURT: { const h = e.p > 34; if (e.p > 5) f(h ? any('heavy', 3) : any('hit', 6), h ? 1 : .45 + e.p * .014); if (e.p > 14) snd.cry(e.b & 3, 'ow' + K(e.b & 3), h ? .8 : .35, q, p); if (e.p > 60) snd.dip(.55, .35); break; }
      case EX.SPLASH: f(e.b === 3 ? any('splash', 3) : 'spray', cl(.25 + .3 * e.p, .2, 1), { r: e.b === 3 ? 1 : 1.2 }); break;
      case EX.BREAK: if (e.b === 2 || e.b === 3) { f('chip', .8, { r: 1.5 }); f('crush', .4, { r: 1.7 }); } else { f('rock', cl(.3 + .6 * e.p, .3, 1.1), { ...(e.p > .8 ? Bg : {}), r: 1.5 - .6 * cl(e.p, 0, 1.2) }); f('chip', .5); } break;
      case EX.THUD: { const k = e.p * cl(e.q / 12, .2, 1.6); if (e.b === 1) break; if (k > .5) snd.wide('boom', 3, cl(.35 * k + .2, 0, .9) * q, { ...Bg, pan: p * .5, rate: cl(1.35 - .35 * e.p, .7, 1.4) }); else f(any('pop', 2), cl(.3 + k, .2, .8), { r: .9 }); break; }
      case EX.HISS: f('spray', .35, { r: 1.5 }); break; case EX.SET: f('spray', .22, { r: 1.7 }); break;
      case EX.ARC: f(any('zap', 2), .4 + .6 * e.p, { r: 1.15 - .25 * e.p }); if (e.p > .6) { f(any('boom', 3), .5 * e.p, { ...Bg, r: 1.5 }); } if (e.q > 8) { snd.dip(.5, .4, .7); snd.wide('boom', 3, .5 * q, { ...Bg, rate: 1.2 }); } break;
      case EX.BURST: if (e.b === 0) { snd.dip(.4, 1, .6); f('plunge', 1.1, Bg); } else if (e.b === 1) { snd.wide('boom', 3, (.35 + .4 * e.p) * q, { ...Bg, rate: 1.15 }); f('ember', .9, { r: .7 }); } else if (e.b === 4) { f(any('zap', 2), 1); f('zap1', .7, { r: .7 }); } else if (e.b === 5) { snd.dip(.5, .8, .7); f('rock', 1, { ...Bg, r: .7 }); f(any('boom', 3), .7, { ...Bg, r: .8 }); } else if (e.b === 26) f('well', .9, { r: .8 }); else { f('launch', .9, { ...Bg, r: .7 }); f('well', .6); } break;
      case EX.TONE: { snd.dip(.45, .6, .7); f('beamon', .8 + .3 * e.p, { ...Bg, r: 1.35 - .4 * e.p, free: 1 }); f('roar3', .55, { r: 1.5, free: 1 }); break; }
      case EX.LAND: if (e.p > 4) f(e.b ? any('splash', 3) : e.p > 13 ? any('boom', 3) : any('step', 3), e.b ? .6 : e.p > 13 ? .5 : cl(e.p * .3, 1, 3)); break;
      case EX.SLIP: f(any('dash', 2), .9); if (el === 4) f('zap0', .6, { r: 1.3 }); else if (el === 0) f('splash1', .4, { r: 1.3 }); else if (el === 2 || el === 5) f('rock', .35, { r: 1.4 }); break;
      case EX.TAKE: snd.dip(.4, .7, .6); f('parry', 1, { to: snd.big, r: 1 }); break; case EX.JUMP: f(e.b >= 1 ? 'brake' : 'swing0', e.b >= 1 ? .7 : .4, { r: 1.1 }); break;
      case EX.FLY: if (e.p) f('fly', .8, { r: [1, .9, .75, 1.2, 1.1, .75, .8, 1.1][el] || 1 }); break;
      case EX.GREAT: snd.dip(.2, 1.2, .5); snd.roar(K(e.a & 3), 1); f('launch', .9, { ...Bg, r: .7 }); f('level3', .8, { r: 1 }); break;
      case EX.JOIN: f('launch', .5, { ...Bg, r: 1.3 }); f(any('vanish', 2), .8); break; case EX.GONE: f(any('vanish', 2), .7, { r: .8 }); f('spray', .3); break;
      case EX.SPOT: snd.dip(.5, .6, .8); f('ring', 1, { echo: .3, r: 1 }); f('home', .8, Bg); if (e.b === 2) f('rock', 1, { ...Bg, r: .8 }); else if (e.b === 0) f('gulp', 1); else if (e.b === 1) f('ember', 1.2); break;
      case EX.UP: f('level2', 1, { r: 1 }); break; case EX.ROCK: snd.dip(.4, .6, .65); f('rock', 1, { ...Bg }); break;
      case EX.KO: if (v[e.b & 3]?.still || !E.goal.flags) { snd.stopMusic(.25); snd.dip(.1, 2, .35); f('ko', 1, { ...Bg, r: 1 }); snd.wide('smash', 3, .55, { ...Bg, rate: .85, wide: .8 }); } else { f(any('smash', 3), .8, Bg); snd.cry(e.b & 3, 'ow' + K(e.b & 3), 1, q, p); } break;
    }
  };
  // what goes on as long as it goes on: the fire in their hands, the wind, the weight
  hear.air = (me, T, dt) => {
    if (!snd.c) return; const d = s => s && s.on && s.st === ES.DRAW ? cl(.25 + s.t * .7, 0, 1) : s && s.on && s.st === ES.FORM && (s.el === 1 || s.el === 3) ? .9 : 0, L = [me, T], of = (...k) => Math.max(...L.map(s => s && k.includes(s.el) ? d(s) : 0)), fly = Math.max(...L.map(s => s && s.fl ? cl(s.fly, 0, 1) : 0)), sp = Math.hypot(me.vx, me.vy, me.vz), G = C.G, R = C.G.el.o.rules || {}, wind = Math.hypot(R.wx || 0, R.wz || 0); moving += (sp - moving) * (1 - Math.exp(-6 * dt));
    { const f = G.fall?.foot, c = G.G.camW, far = f ? Math.hypot(c.x - f[0], (c.y - 8) * 1.3, c.z - f[2]) : 1e4, w = Math.max(of(0) * .62, R.rain ? .45 : 0); snd.falls(Math.min(far, w > 0 ? 300 * (1 - w ** .42) : 1e4)); }
    snd.air(moving * 4 + of(3) * 230 + wind * 9 + fly * 40, of(4) * .8, of(7) * .6, G.G.camW.y, Math.max(of(1, 5) * 1.1, L.some(s => s && s.fl && (s.el === 1 || s.el === 5)) ? fly : 0), of(6), 0); snd.heat = Math.min(me.hp / me.hpm, C.G.el.goal.flags & GOAL.FOES ? 1 : (T?.hp ?? 1) / (T?.hpm || 1)) < .4 ? 1 : 0;
  };
  return hear;
}
