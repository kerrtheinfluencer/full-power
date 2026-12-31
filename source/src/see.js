// What is in the picture. A phone has to work out every corner of everything it's told to draw, seen or not, however small the picture is.
// So nothing gets sent that can't be seen, and things far off or in the lake's mirror are drawn from a simpler copy.
import * as T from 'three';
const PI = Math.PI, wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), v = new T.Vector3();
export class See {
  constructor() { this.n = [[0, 0, 1], [0, 0, 1], [0, 0, 1], [0, 0, 1]]; this.c = [0, 0, 0]; this.mid = 0; this.half = PI; this.mir = false; this.f = [0, 0, 1]; this.px = 1; }
  // cam sits at the origin, c is where that is in the world. mir: the lake's mirror is being drawn too
  set(cam, c, mir, h = 400) {
    const I = cam.projectionMatrixInverse, q = cam.quaternion, ray = (x, y) => { v.set(x, y, .5).applyMatrix4(I).applyQuaternion(q).normalize(); return [v.x, v.y, v.z]; }, K = [ray(-1, -1), ray(1, -1), ray(1, 1), ray(-1, 1)], F = this.f = ray(0, 0); this.c = [c.x, c.y, c.z]; this.mir = mir; this.px = h * .5 * cam.projectionMatrix.elements[5];
    for (let i = 0; i < 4; i++) { const a = K[i], b = K[(i + 1) % 4], n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], l = Math.hypot(...n) || 1, s = n[0] * F[0] + n[1] * F[1] + n[2] * F[2] < 0 ? -1 / l : 1 / l; this.n[i] = n.map(x => x * s); }
    const pole = y => this.n.every(n => n[1] * y > -.03); this.mid = Math.atan2(F[2], F[0]); if (pole(1) || pole(-1)) this.half = PI; else { let m = 0; for (let e = 0; e < 4; e++) for (let k = 0; k < 5; k++) { const a = -1 + k * .4, r = ray(...[[a, -1], [1, a], [-a, 1], [-1, -a]][e]); m = Math.max(m, Math.abs(wrap(Math.atan2(r[2], r[0]) - this.mid))); } this.half = m; } if (this.all) this.half = PI;
  }
  // a ball round (x, y, z). far: leave it out when it would be smaller than this many dots
  in(x, y, z, R, small = 0) { if (this.all) return true; const c = this.c, a = x - c[0], b = y - c[1], d = z - c[2]; if (small && R * 2 * this.px < small * Math.hypot(a, b, d)) return false; return this.hit(a, b, d, R) || this.mir && this.hit(a, -y - c[1], d, R); }
  hit(a, b, d, R) { for (const n of this.n) if (n[0] * a + n[1] * b + n[2] * d < -R) return false; return true; }
  // is this compass direction in it?
  way(a, pad) { return this.all || Math.abs(wrap(a - this.mid)) < this.half + pad; }
}
// a lot of copies of one thing: only the ones in the picture go across, closed up at the front of the list
export class Herd {
  constructor(n, at) { this.n = n; this.at = at.map(([name, size]) => { const a = new Float32Array(n * size), b = new T.InstancedBufferAttribute(new Float32Array(n * size), size); b.setUsage(T.DynamicDrawUsage); return { name, size, a, b }; }); this.ids = new Int16Array(n).fill(-1); this.count = 0; this.dirty = true; }
  a(k) { return this.at[k].a; }
  dress(g) { for (const q of this.at) g.setAttribute(q.name, q.b); return g; }
  // ok(i): is it in the picture. Gives back how many are
  pick(ok, n = this.n) { let c = 0, same = !this.dirty; for (let i = 0; i < n; i++) if (ok(i)) { if (this.ids[c] !== i) { this.ids[c] = i; same = false; } c++; } if (c !== this.count) { same = same && c < this.count; this.count = c; } if (same) return c; for (const q of this.at) { const s = q.size, A = q.a, B = q.b.array; for (let k = 0; k < c; k++) { const o = this.ids[k] * s; for (let j = 0; j < s; j++) B[k * s + j] = A[o + j]; } q.b.clearUpdateRanges(); q.b.addUpdateRange(0, c * s); q.b.needsUpdate = c > 0; } this.dirty = false; return c; }
}
// the same shape from fewer corners: points that share a small box become one of them, and what's left of a triangle that shrank to nothing goes
export function coarse(g, lo, hi, box, keep) {
  const P = g.attributes.position, ix = g.index.array, n = P.count, m = new Map(), to = new Uint32Array(n), s = [0, 1, 2].map(i => (hi[i] - lo[i]) / box); for (let i = 0; i < n; i++) { const k = (Math.floor(P.getX(i) * s[0]) * 4096 + Math.floor(P.getY(i) * s[1])) * 4096 + Math.floor(P.getZ(i) * s[2]) + (keep ? keep(i) * 68719476736 : 0); const q = m.get(k); if (q === undefined) { m.set(k, i); to[i] = i; } else to[i] = q; }
  const out = []; for (let i = 0; i < ix.length; i += 3) { const a = to[ix[i]], b = to[ix[i + 1]], c = to[ix[i + 2]]; if (a !== b && b !== c && a !== c) out.push(a, b, c); } const q = new T.BufferGeometry(); for (const k in g.attributes) q.setAttribute(k, g.attributes[k]); q.setIndex(new T.BufferAttribute(n > 65535 ? new Uint32Array(out) : new Uint16Array(out), 1)); return q;
}
// the same shape without the triangles that touch a corner we don't want
export function without(g, off) { const ix = g.index.array, out = []; for (let i = 0; i < ix.length; i += 3) if (!off(ix[i]) && !off(ix[i + 1]) && !off(ix[i + 2])) out.push(ix[i], ix[i + 1], ix[i + 2]); if (out.length === ix.length) return g; const q = new T.BufferGeometry(); for (const k in g.attributes) q.setAttribute(k, g.attributes[k]); q.setIndex(new T.BufferAttribute(ix instanceof Uint32Array ? new Uint32Array(out) : new Uint16Array(out), 1)); return q; }
