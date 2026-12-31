// The bridge to the Rust fight engine.
export const ST = { INTRO: 0, FREE: 1, RUSH: 2, STRIKE: 3, CHARGE: 4, SRUSH: 5, SMASH: 6, BLAST: 7, BCHG: 8, BEAM: 9, DASH: 10, GUARD: 11, PARRY: 12, STUN: 13, LAUNCH: 14, DOWN: 15, RECOVER: 16, CHASE: 17, LIFT: 18, HURL: 19, KO: 20, WIN: 21, BREAK: 22, HELD: 23, FOLLOW: 24 };
export const EV = { SWING: 1, HIT: 2, SMASH: 3, LAUNCH: 4, GROUND: 5, LAKE: 6, SKIP: 7, PLUNGE: 8, ROCK: 9, CLOUD: 10, SPACE: 11, BOLT: 12, BOOM: 13, BEAM: 14, BLOCK: 16, PARRY: 17, CRUSH: 18, DASH: 19, VANISH: 20, LEVEL: 21, LIFT: 22, HURL: 23, NOVA: 24, KO: 25, RECOVER: 26, LAND: 27, RUSH: 28, CLASH: 29, BEAMHIT: 30, HOME: 31, WELL: 32, POP: 33, ARMOR: 34, MIRROR: 35, STAGE: 36, SCENE: 37, TELL: 38, BRAKE: 39, ARRIVE: 40, FLY: 41, NO: 42, WALL: 43, CLOSE: 44, SLIP: 45, GO: 46 };
export const BTN = { HIT: 1, BLAST: 2, DASH: 4, GUARD: 8, ULT: 16, UP: 32, DOWN: 64 };
export const pack = (b, x = 0, y = 0) => { const q = v => (Math.max(-127, Math.min(127, Math.round(v * 127))) & 255); return (b | q(x) << 16 | q(y) << 24) >>> 0; };
// how thick each kind is and how long, for the engine. The great arch and the gates have a way through, which the engine knows the shape of
const THICK = { spire: [2.5, 0], spire2: [2.5, 0], hoodoo: [2.9, 0], fin: [2.5, 13], block: [5.3, 0], gate: [3.2, 9.8], drift: [4.9, 2] };
// every rock in the game, in the engine's order: the big ones, the ones that stand between them, the stacks round a landing in the sea, the ones adrift in space
export function rockShapes(RJ) {
  // browsers disagree about the last digit of a cosine, and two phones in one fight mustn't
  const nr = v => Math.round(v * 1e7) / 1e7; const one = (p, grp) => { const e = RJ.meshes[p[0]], s = p[5], k = e.n, w = (e.hi[0] - e.lo[0]) * s, wall = k === 'wall', T = THICK[k]; const r = T ? T[0] * s : wall ? 17 * s : k === 'butte' ? 27 * s : k === 'arch' ? 34 * s : 15.5 * s, y = p[2];
    return { x: p[1], z: p[3], dx: nr(Math.cos(p[4])), dz: nr(-Math.sin(p[4])), half: nr(T ? T[1] * s : wall ? w * .5 - 18 * s : k === 'arch' ? 96 * s : 0), r: nr(r), base: k === 'drift' ? nr(y - 5 * s) : y, top: nr(k === 'drift' ? y + 5 * s : y + e.hi[1] * s), solid: k === 'gate' ? 3 : k === 'arch' ? 2 : 1, grp, s, kind: k, mesh: p[0], y, a: p[4] }; };
  return [...RJ.places.map(p => one(p, 0)), ...(RJ.more || []).map(p => one(p, 0)), ...(RJ.sea || []).map(p => one(p, 1)), ...(RJ.void || []).map(p => one(p, 2))].map((r, i) => (r.i = i, r));
}
export async function makeSim(bytes, near, far, rocks, plain) {
  let x; try { x = (await WebAssembly.instantiate(bytes, {})).instance.exports; } catch (e) { if (!plain) throw e; x = plain(); } const mem = x.memory; const f32 = (p, n) => new Float32Array(mem.buffer, p, n);
  f32(x.near_ptr(), near.length).set(near); f32(x.far_ptr(), far.length).set(far); const R = new Float64Array(mem.buffer, x.rocks_ptr(), 192 * 11); rocks.forEach((r, i) => R.set([r.x, r.z, r.dx, r.dz, r.half, r.r, r.base, r.top, r.solid, r.grp, r.s], i * 11)); x.set_rocks(rocks.length); x.settle();
  const ES = 16 + 24 + 24 + 16; const S = { x, mem, start: (seed, k0, k1, a0, a1) => x.start(seed, k0, k1, a0, a1), input: (i, v) => { new Uint32Array(mem.buffer, x.inputs(), 2)[i] = v; }, step: () => x.step(), view: () => new Float64Array(mem.buffer, x.view(), 512), save: s => x.save(s), load: s => x.load(s), sum: () => x.checksum() >>> 0, sumAt: s => x.checksum_at(s) >>> 0,
    grab: s => new Uint8Array(mem.buffer, x.slot_ptr(s), x.size()).slice(), put: (s, b) => { if (b.length !== x.size()) return false; new Uint8Array(mem.buffer, x.slot_ptr(s), b.length).set(b); return true; },
    events: () => { const n = x.event_count(), out = []; if (n) { const p = x.events(), d = new DataView(mem.buffer); for (let i = 0; i < n; i++) { const o = p + i * ES, f = k => d.getFloat64(o + 16 + k * 8, true); out.push({ k: d.getUint32(o, true), a: d.getUint32(o + 4, true), b: d.getUint32(o + 8, true), n: d.getUint32(o + 12, true), pos: [f(0), f(1), f(2)], dir: [f(3), f(4), f(5)], p: f(6), q: f(7) }); } x.clear_events(); } return out; } };
  return S;
}
// one fighter's numbers, by name
export const FV = ['x', 'y', 'z', 'vx', 'vy', 'vz', 'yaw', 'pitch', 'st', 't', 'mv', 'hp', 'en', 'ult', 'gd', 'charge', 'lvl', 'aim', 'lx', 'ly', 'lz', 'lkind', 'ldur', 'dist', 'grounded', 'inv', 'wet', 'kind', 'side', 'lspd', 'combo', 'hold', 'bhold', 'ko', 'gheld', 'chain', 'home', 'fx', 'fy', 'fz'];
export const readF = (v, i, o = {}) => { const b = 16 + i * 40; for (let k = 0; k < 40; k++) o[FV[k]] = v[b + k]; o.pl = Math.floor(o.home / 10); o.home %= 10; const c = 324 + i * 8; o.bore = v[c]; o.drive = v[c + 2]; o.thru = v[c + 3]; o.out = [v[c + 4], v[c + 5], v[c + 6]]; return o; };
// the moment each finishing move lands, in steps from the press; the engine holds the same numbers
export const HIT_AT = [250, 252, 236, 256, 258], CUT = 52;
