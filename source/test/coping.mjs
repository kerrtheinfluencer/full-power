// The part that decides how sharp the picture is, against phones that struggle in different ways. node test/coping.mjs
import { Pace } from '../src/pace.js'; const T = [{ max: 1.1 }, { max: 1.5 }, { max: 2 }, { max: 2.5 }]; let bad = 0, r = 3; const R = () => (r = r * 16807 % 2147483647) / 2147483647, ok = (n, c, x) => { if (!c) bad++; console.log(c ? 'ok  ' : 'BAD ', n, x); };
// cost(px, lite, t): how long a picture takes to make. The screen only shows one every 16.7 ms
const run = (cost, secs = 60, vs = 16.7) => { let L = 0, t = 0, left = 0, P = new Pace({ tiers: T, touch: true, tier: 2, k: .8, lite: () => L, extras: n => { L = n; } }); const S = { log: [], fps: 0 }; let n = 0; while (t < secs * 1000) { const c = cost(P.px() / 4, L, t / 1000) + left; let ms = Math.max(1, Math.ceil(c / vs - .02)) * vs; left = 0; t += ms; ms += (R() - .5) * 5; if (P.tick(ms)) S.log.push(`${(t / 1000).toFixed(0)}s ${P.tier}/${P.k.toFixed(2)}`); n++; if (t > (secs - 10) * 1000) S.fps += .1; } S.px = Math.sqrt(P.px()); S.L = L; S.P = P; return S; }, say = s => `ends ${s.px.toFixed(2)} dots a point, light ${s.L}, ${s.fps.toFixed(0)}/s, ${s.log.length} changes: ${s.log.slice(0, 9).join(', ')}`;
{ const s = run(() => 12 + (R() < .09 ? 9 : 0)); ok('55 a second with a wobble: left alone', s.px >= 1.55 && !s.L, say(s)); }
{ const s = run(p => 3 + 26 * p); ok('too many dots: gets smaller until it runs', s.px < 1.5 && s.px > .9 && s.fps > 50, say(s)); }
{ const s = run((p, L) => 26 - L * 4); ok('not the dots: the sharp picture stays, extras go', s.px >= 1.4 && s.L > 0, say(s)); }
{ const s = run(() => 12, 60, 33.4); ok('battery saver: 30 a second and sharp', s.px >= 1.4, say(s)); }
{ const s = run((p, L, t) => t > 20 && t < 21.5 ? 180 : 12); ok('one bad second: forgotten', s.px >= 1.4 && !s.L, say(s)); }
{ let k = 0; const s = run((p, L, t) => { const q = t / 12 | 0; if (q !== k) { k = q; return 740; } return 12; }); ok('something loads now and then: not the picture’s fault', s.px >= 1.55 && !s.L, say(s)); }
{ const s = run(() => 190, 20); ok('hopeless: gives way at once', s.px < .7 && s.L === 3 && +s.log[0]?.split('s')[0] < 5, say(s)); }
{ const s = run((p, L, t) => (t < 35 ? 6 : 13) + 14 * p - L * 2 + (R() < .1 ? 8 : 0), 90); ok('gets hot later on', s.px > .9 && s.fps > 40, say(s)); }
console.log(bad ? 'NOT GOOD' : 'all good'); process.exit(bad ? 1 : 0);
