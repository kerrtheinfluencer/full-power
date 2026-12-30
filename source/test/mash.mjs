// does hammering one button win? Different kinds of player against the computer: node test/mash.mjs [fights] [engine]
import fs from 'fs'; import { makeSim, rockShapes, EV, ST, readF, pack, BTN } from '../src/sim.js';
const b = fs.readFileSync('assets/ground.bin'), G = JSON.parse(fs.readFileSync('assets/ground.json')), RJ = JSON.parse(fs.readFileSync('assets/rocks.json')), P = JSON.parse(fs.readFileSync('test/thumbs.json'));
const un = (o, n, lo, hi) => { const N = n * n, a = new Float32Array(N); let row = 0; for (let j = 0; j < n; j++) { let v = 0; for (let i = 0; i < n; i++) { const k = j * n + i; let d = b[o + k] | b[o + N + k] << 8; d = d << 16 >> 16; if (!i) { row = (row + d) & 65535; v = row; } else v = (v + d) & 65535; a[k] = lo + v / 65535 * (hi - lo); } } return a; };
const S = await makeSim(fs.readFileSync(process.argv[3] || 'assets/sim.wasm'), un(0, G.n, G.lo, G.hi), un(G.n * G.n * 2, G.nf, G.flo, G.fhi), rockShapes(RJ)), N = +(process.argv[2] || 30); const { HIT, BLAST, DASH, GUARD, ULT } = BTN;
const down = new Map(); for (const [t, n, l] of P.press) for (let i = 0; i < l; i++) down.set(t + i, (down.get(t + i) || 0) | { hit: 1, dash: 4, blast: 2 }[n]); const sticks = []; { let si = 0, s = [0, 0]; for (let t = 0; t < 2380; t++) { while (si < P.stick.length && P.stick[si][0] <= t) s = P.stick[si++].slice(1); sticks.push(s); } }
const WHO = {
  'taps Hit only': t => pack(t % 11 < 5 ? HIT : 0, 0, 1),
  'Hit and Ultimate': (t, m) => pack((t % 11 < 5 ? HIT : 0) | (m.ult >= 1000 && t % 20 < 4 ? ULT : 0), 0, 1),
  'winds up only': t => pack(t % 52 < 40 ? HIT : 0, 0, 1),
  'dash, three hits': t => { const q = t % 60; return pack(q < 4 ? DASH : q > 8 && (q - 8) % 11 < 5 && q < 44 ? HIT : 0, 0, 1); },
  'runs and shoots': t => pack(t % 14 < 5 ? BLAST : 0, .7, -.6),
  'his own thumbs': t => { const q = t % 2380, [x, y] = sticks[q]; return pack(down.get(q) || 0, x, y); },
  'stands and blocks': () => pack(GUARD, 0, 0),
  // the slow-motion choice, played for all it's worth
  'slam, wind up': (t, m, q, v) => v[300] ? pack(128, 0, v[302] > 4 && v[302] < 9 ? -1 : 0) : pack(q.st === ST.STUN || t % 90 < 74 ? HIT : 0, 0, 1),
  'five hits, slam': (t, m, q, v) => v[300] ? pack(128, 0, v[302] > 4 && v[302] < 9 ? -1 : 0) : pack(t % 11 < 5 ? HIT : 0, 0, 1),
  'kick up and shoot': (t, m, q, v) => v[300] ? pack(128, 0, v[302] > 4 && v[302] < 9 ? 1 : 0) : q.st === ST.LAUNCH ? pack(t % 10 < 5 ? BLAST : 0, 0, 0) : pack(t % 11 < 5 ? HIT : 0, 0, 1),
  'away and chase': (t, m, q, v) => v[300] ? pack(128, v[302] > 4 && v[302] < 9 ? 1 : 0, 0) : m.st === ST.CHASE ? pack(t % 8 < 4 ? HIT : 0, 0, 0) : q.st === ST.LAUNCH ? pack(q.t > 5 && q.t < 9 ? DASH : 0, 0, 0) : pack(t % 11 < 5 ? HIT : 0, 0, 1) };
for (const [name, f] of Object.entries(WHO)) { const row = []; for (const lv of [1, 2, 3]) { let wins = 0, lens = [], lock = 0, locks = [], lk = 0, tot = 0, combo = 0; for (let g = 0; g < N; g++) { S.start(400 + g * 53, g % 5, (g * 3 + 1) % 5, 0, lv); let c = 0; for (let i = 0; i < 60 * 240; i++) { const v0 = S.view(), m = readF(v0, 0); S.input(0, f(i, m, readF(v0, 1), v0)); S.step(); const w = S.view(), q = readF(w, 1); S.clear; if (w[2] === 1) { tot++; if ([ST.STUN, ST.LAUNCH, ST.DOWN, ST.BREAK, ST.RECOVER].includes(q.st)) { lock++; c++; } else { if (c > 6) locks.push(c / 60); lk = Math.max(lk, c); c = 0; } } S.events(); if (w[4] >= 0) { lens.push((i - 150) / 60); if (w[4] === 0) wins++; break; } } } lens.sort((x, y) => x - y); locks.sort((x, y) => x - y); row.push(`${['', 'Easy', 'Normal', 'Hard'][lv]} wins ${(wins / N * 100).toFixed(0)}% in ${(lens[lens.length >> 1] || 0).toFixed(0)}s, foe helpless ${(lock / tot * 100).toFixed(0)}%, longest ${(lk / 60).toFixed(1)}s`); } console.log(name.padEnd(18), row.join(' | ')); }
