// Do the buttons answer? node test/feel.mjs [engine.wasm]
// 1: a real player's thumbs, read off his screen recording, played against the computer. How many presses get an answer, and how soon
// 2: every button pressed at every awkward moment, and how long until something happens
import fs from 'fs'; import { makeSim, rockShapes, EV, ST, readF, pack, BTN } from '../src/sim.js';
const b = fs.readFileSync('assets/ground.bin'), G = JSON.parse(fs.readFileSync('assets/ground.json')), RJ = JSON.parse(fs.readFileSync('assets/rocks.json')), quick = process.argv.includes('-q'), file = process.argv.slice(2).find(a => a.endsWith('.wasm')) || 'assets/sim.wasm';
const un = (o, n, lo, hi) => { const N = n * n, a = new Float32Array(N); let row = 0; for (let j = 0; j < n; j++) { let v = 0; for (let i = 0; i < n; i++) { const k = j * n + i; let d = b[o + k] | b[o + N + k] << 8; d = d << 16 >> 16; if (!i) { row = (row + d) & 65535; v = row; } else v = (v + d) & 65535; a[k] = lo + v / 65535 * (hi - lo); } } return a; };
const S = await makeSim(fs.readFileSync(file), un(0, G.n, G.lo, G.hi), un(G.n * G.n * 2, G.nf, G.flo, G.fhi), rockShapes(RJ)), P = JSON.parse(fs.readFileSync('test/thumbs.json')), SN = Object.fromEntries(Object.entries(ST).map(([k, v]) => [v, k]));
const F = [{}, {}]; let W; const read = () => { W = S.view(); readF(W, 0, F[0]); readF(W, 1, F[1]); }; const BT = { hit: BTN.HIT, dash: BTN.DASH, blast: BTN.BLAST, guard: BTN.GUARD, ult: BTN.ULT };
const ms = n => Math.round(n / 60 * 1000), med = a => a.length ? [...a].sort((x, y) => x - y)[a.length >> 1] : NaN, pc = (a, q) => a.length ? [...a].sort((x, y) => x - y)[Math.min(a.length - 1, Math.floor(a.length * q))] : NaN;
// what counts as an answer: the fighter starts something new because of that button
const ANS = { hit: [ST.RUSH, ST.STRIKE, ST.CHARGE, ST.SRUSH, ST.SMASH, ST.CHASE], dash: [ST.DASH, ST.CHASE], blast: [ST.BLAST, ST.BCHG], guard: [ST.GUARD, ST.PARRY], ult: [ST.LIFT] }, FREE = [ST.FREE, ST.CHARGE, ST.BLAST, ST.BCHG, ST.BEAM, ST.DASH, ST.GUARD, ST.STRIKE, ST.SMASH, ST.RUSH, ST.SRUSH, ST.CHASE, ST.PARRY];
{
  const R = { hit: [], dash: [], blast: [] }, lost = { hit: 0, dash: 0, blast: 0 }, all = { hit: 0, dash: 0, blast: 0 }; let landed = 0, wall = 0, worst = 0, hold = 0, tot = 0, taps = 0, own = []; const N = quick ? 12 : 60;
  for (let g = 0; g < N; g++) {
    S.input(0, 0); S.input(1, 0); S.start(77 + g * 131, 3, 0, 0, 2); S.x.cheat(0, 4, 0); S.step(); S.x.cheat(0, 1, 0); S.events(); read(); let last = [F[0].st, 0, F[0].mv], stick = [0, 0], si = 0; const starts = [], T = 2380; let run = 0, z = 0;
    const down = new Map(); for (const [t, n, l] of P.press) for (let i = 0; i < l; i++) down.set(t + i, (down.get(t + i) || 0) | BT[n]);
    for (let t = 0; t < T; t++) { while (si < P.stick.length && P.stick[si][0] <= t) stick = P.stick[si++].slice(1); // the stick on the screen: up is toward them
      S.input(0, pack(down.get(t) || 0, stick[0], stick[1])); S.x.cheat(0, 0, Math.max(F[0].hp, 400)); S.x.cheat(1, 0, Math.max(F[1].hp, 400)); S.step(); read(); if (F[0].st !== last[0] || F[0].t < last[1] - 1e-9 || F[0].mv !== last[2] && F[0].st === ST.STRIKE) starts.push([t, F[0].st]); last = [F[0].st, F[0].t, F[0].mv]; tot++; if (FREE.includes(F[0].st)) hold++;
      for (const e of S.events()) { if (e.k === EV.VANISH && e.a === 0 && e.p < 1) starts.push([t, ST.DASH]); if (e.a !== 0) continue; if (e.k === EV.HIT || e.k === EV.SMASH) { landed++; run = 0; } if (e.k === EV.BLOCK) { wall++; run++; if (run === 1) z = t; worst = Math.max(worst, t - z); if (run > 1) own.push(run); } } }
    for (const [t, n] of P.press) { const a = starts.find(q => q[0] >= t && q[0] < t + 24 && ANS[n].includes(q[1])); all[n]++; if (n === 'hit') taps++; if (a) R[n].push(a[0] - t); else lost[n]++; }
  }
  console.log(`--- his own thumbs, ${N} fights`); for (const n of ['hit', 'dash', 'blast']) console.log(n.padEnd(6), `answered ${(100 * R[n].length / all[n]).toFixed(0)}%`.padEnd(15), `half of them within ${ms(med(R[n]))} ms, nine in ten within ${ms(pc(R[n], .9))} ms`.padEnd(58), `ignored: ${(lost[n] / N).toFixed(1)} a fight`);
  console.log(`hits landed per tap ${(landed / taps).toFixed(2)}, blocked per tap ${(wall / taps).toFixed(2)}, longest spell punching a block ${(worst / 60).toFixed(1)} s, in control ${(100 * hold / tot).toFixed(0)}%`);
}
// ---- every button at every awkward moment
const run = (n, f) => { for (let i = 0; i < n; i++) { const q = f ? f(i) : [0, 0]; S.input(0, q[0]); S.input(1, q[1]); S.step(); read(); } };
const begin = (gap, k0 = 3, k1 = 0) => { S.input(0, 0); S.input(1, 0); S.start(5, k0, k1, 0, 0); S.x.cheat(0, 4, 0); S.step(); S.events(); for (let i = 0; i < 2; i++) { S.x.cheat(i, 6, -200 + i * gap); S.x.cheat(i, 7, -500); S.x.cheat(i, 5, S.x.floor_at(-200 + i * gap, -500)); S.x.cheat(i, 2, 1000); } run(20); S.events(); };
const until = (f, n = 200, inp) => { for (let i = 0; i < n; i++) { if (f()) return true; run(1, inp && (() => inp(i))); } return false; }; const HIT = i => [i < 4 ? BTN.HIT : 0, 0];
const MOMENTS = {
  'standing, close': () => begin(3), 'standing, 12 m off': () => begin(12), 'walking': () => { begin(12); run(20, () => [pack(0, 1, 0), 0]); },
  'punch just started': () => { begin(3); until(() => F[0].st === ST.STRIKE, 60, HIT); run(1); }, 'punch just landed': () => { begin(3); until(() => F[0].st === ST.STRIKE, 60, HIT); until(() => F[1].st === ST.STUN, 30); run(1); },
  'last punch of five': () => { begin(3); until(() => F[1].st === ST.LAUNCH, 300, i => [i % 10 < 4 ? BTN.HIT : 0, 0]); run(2); }, 'big hit just landed': () => { begin(3); until(() => F[1].st === ST.LAUNCH, 200, i => [i < 45 ? BTN.HIT : 0, 0]); run(2); },
  'just broke a block': () => { begin(3); run(40, () => [0, BTN.GUARD]); until(() => F[1].st === ST.BREAK, 200, i => [i < 42 ? BTN.HIT : 0, BTN.GUARD]); run(2); }, 'big hit missed': () => { begin(3); until(() => F[0].st === ST.SMASH, 200, i => [i < 45 ? BTN.HIT : 0, 0]); S.x.cheat(1, 6, 40); run(10); },
  'just fired': () => { begin(20); until(() => F[0].st === ST.BLAST, 60, i => [i < 4 ? BTN.BLAST : 0, 0]); run(1); }, 'in a dash': () => { begin(12); until(() => F[0].st === ST.DASH, 30, i => [pack(i < 4 ? BTN.DASH : 0, 1, 0), 0]); run(3); }, 'blocking': () => { begin(3); run(20, () => [BTN.GUARD, 0]); },
  'just been hit': () => { begin(3, 0, 3); until(() => F[0].st === ST.STUN, 60, i => [0, i < 4 ? BTN.HIT : 0]); run(1); }, 'knocked down': () => { begin(3, 0, 3); until(() => F[0].st === ST.DOWN, 500, i => [0, i < 45 ? BTN.HIT : 0]); run(1); }, 'getting up': () => { begin(3, 0, 3); until(() => F[0].st === ST.RECOVER, 600, i => [0, i < 45 ? BTN.HIT : 0]); run(1); },
};
console.log('--- how long after the press something happens, in ms. A quick tap, 80 ms. "-" is never'); console.log(''.padEnd(22), ['hit', 'dash', 'guard', 'blast'].map(n => n.padStart(7)).join(''));
const sum = []; for (const [n, f] of Object.entries(MOMENTS)) { const row = []; for (const q of ['hit', 'dash', 'guard', 'blast']) { f(); S.events(); let a = null, l = [F[0].st, F[0].t, F[0].mv]; for (let i = 0; i < 60 && a === null; i++) { run(1, () => [i < 5 ? BT[q] : 0, 0]); const nw = F[0].st !== l[0] || F[0].t < l[1] - 1e-9 || F[0].st === ST.STRIKE && F[0].mv !== l[2]; for (const e of S.events()) if (q === 'dash' && e.k === EV.VANISH && e.a === 0) a = i; if (nw && (ANS[q].includes(F[0].st) || q !== 'hit' && F[0].st === ST.RECOVER && l[0] === ST.DOWN || q === 'hit' && F[0].st === ST.RECOVER && l[0] === ST.DOWN)) a = i; l = [F[0].st, F[0].t, F[0].mv]; } const v = a === null ? '-' : ms(a); sum.push(a === null ? 60 : a); row.push(String(v).padStart(7)); } console.log(n.padEnd(22), row.join('')); }
console.log('typical', ms(med(sum)), 'ms; never answered', sum.filter(v => v === 60).length, 'of', sum.length);
