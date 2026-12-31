// Looking around. A thumb, a stick or the mouse swings the picture round you; let go and after a moment it eases back to the fight
export const view = { y: 0, p: 0, ty: 0, tp: 0, idle: 9, id: null, at: [0, 0], lean: 0, on: false,
  turn(a, b) { this.ty = Math.max(-3.1, Math.min(3.1, this.ty + a)); this.tp = Math.max(-.42, Math.min(.85, this.tp + b)); this.idle = 0; },
  grab(id, x, y) { this.id = id; this.at = [x, y]; this.idle = 0; }, drag(id, x, y) { if (this.id !== id) return false; this.turn(-(x - this.at[0]) * .0062, (y - this.at[1]) * .0042); this.at = [x, y]; return true; }, drop(id) { if (id === undefined || this.id === id) this.id = null; },
  clear() { this.y = this.p = this.ty = this.tp = 0; this.idle = 9; this.id = null; this.lean = 0; this.on = false; },
  tick(dt) { if (this.id !== null) this.idle = 0; else this.idle += dt; if (this.idle > 2.2) { const k = Math.exp(-dt * 1.7); this.ty *= k; this.tp *= k; } const q = 1 - Math.exp(-dt * 16); this.y += (this.ty - this.y) * q; this.p += (this.tp - this.p) * q; return this.on = Math.abs(this.y) + Math.abs(this.p) > .002; },
  // swing a camera at P looking at L round the point o
  round(P, L, o, w = 1) { const c = Math.cos(this.y * w), s = Math.sin(this.y * w), t = p => { const x = p[0] - o[0], z = p[2] - o[2]; return [o[0] + x * c + z * s, p[1], o[2] - x * s + z * c]; }, A = t(P), B = t(L), h = Math.hypot(A[0] - B[0], A[2] - B[2]) || 1, a = Math.atan2(A[1] - B[1], h), r = Math.hypot(h, A[1] - B[1]), e = Math.max(-.5, Math.min(1.25, a + this.p * w)), k = Math.cos(e) * r / h; return [[B[0] + (A[0] - B[0]) * k, B[1] + Math.sin(e) * r, B[2] + (A[2] - B[2]) * k], B]; },
  // the stick is told toward and across from the enemy, but the thumb means toward and across the picture. lean is how far the picture already was from straight at the enemy
  steer(x, y) { const a = this.y + this.lean * Math.min(1, Math.abs(this.y) / .4), c = Math.cos(a), s = Math.sin(a); return [x * c - y * s, y * c + x * s]; } };
