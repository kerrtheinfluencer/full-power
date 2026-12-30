// Stone that comes off something, flies, lands and stays there. Where each piece will come down is worked out the moment it's thrown, against the
// ground as it really stands, so the graphics chip only has to move it along its arc and leave it where it stops.
import * as T from 'three'; import { COMMON, ATMO, SKYREAD, FXLIGHT } from './glsl.js'; import { CLOUDS, OCEAN } from './gfx.js'; import { SURF, SHAPES, SEA, floorAt, groundAt } from './world.js';
const U = (a, b) => a + Math.random() * (b - a), GR = 22;
const VS = COMMON + /* glsl */`in vec3 position; in float ao; in vec2 nrm; in vec4 r0,r1,r2,r3; uniform mat4 projectionMatrix, viewMatrix; uniform vec3 uLo,uHi,uCam; uniform float uFx; out vec3 vR,vN,vW; out vec2 vA; out vec3 vS;
vec3 rot(vec3 v, vec3 a, float t){ float c=cos(t), s=sin(t); return v*c+cross(a,v)*s+a*dot(a,v)*(1.-c); }
void main(){ float t=uFx-r1.w, T1=r2.w, s=r0.w; if(s<=0.||t<0.){ gl_Position=vec4(2.,2.,2.,1.); return; } vec3 ax=normalize(vec3(sin(r3.x*17.),.35,cos(r3.x*23.))); vec3 p; float sp;
  // the throw, one small bounce, and rest
  if(t<T1){ p=r1.xyz+r2.xyz*t; p.y-=.5*${GR.toFixed(1)}*t*t; sp=r3.y*(T1*1.3-t); } else { float b=t-T1, B=r3.z; p=r0.xyz; if(b<B){ float k=b/B; p.xz-=r2.xz*.12*(1.-k)*B; p.y+=4.*k*(1.-k)*r3.w; } sp=r3.y*T1*.3*exp(-max(b,0.)*5.)*step(b,B*1.6); }
  vec3 f=rot(mix(uLo,uHi,position)*s,ax,r3.x*6.28+sp); vec3 n=vec3(nrm.x,1.-abs(nrm.x)-abs(nrm.y),nrm.y); if(n.y<0.) n.xz=(1.-abs(n.zx))*vec2(n.x>=0.?1.:-1.,n.z>=0.?1.:-1.); vN=rot(normalize(n),ax,r3.x*6.28+sp); vW=mix(uLo,uHi,position)*s*1.7+r0.xyz; vA=vec2(ao,r3.x); vR=p+f-uCam; vS=vR+uCam; gl_Position=projectionMatrix*viewMatrix*vec4(vR,1.); }`;
export class Rubble {
  constructor(W, q = 1) {
    this.W = W; const u = W.u, mk = (k, n) => { const e = SHAPES[k], g0 = W.geo(e, W.rbuf), g = new T.InstancedBufferGeometry(); g.index = g0.index; for (const a in g0.attributes) g.setAttribute(a, g0.attributes[a]); const at = [0, 1, 2, 3].map(i => { const b = new T.InstancedBufferAttribute(new Float32Array(n * 4), 4); b.setUsage(T.DynamicDrawUsage); g.setAttribute('r' + i, b); return b; }); g.instanceCount = 0; const m = new T.Mesh(g, new T.RawShaderMaterial({ glslVersion: T.GLSL3, uniforms: { ...u, uLo: { value: new T.Vector3(...e.lo) }, uHi: { value: new T.Vector3(...e.hi) } }, vertexShader: VS, fragmentShader: COMMON + ATMO + SKYREAD + FXLIGHT + CLOUDS + OCEAN + SURF + `in vec3 vR,vN,vW,vS; in vec2 vA; out vec4 o; void main(){ float dist=length(vR); vec3 n=normalize(vN); Sf s=rockSurf(vW*2.,n,dist); s.al*=.78+.5*vA.y; vec3 c=litSurf(s,n,vR,litGnd(vS,.4),vA.x); o=vec4(finish(c,vR),1.); }` })); m.frustumCulled = false; m.renderOrder = 13; W.gfx.scene.add(m); return { m, g, at, n, i: 0, size: (e.hi[1] - e.lo[1]) * .5 }; };
    this.s = [mk(14, Math.round(420 * q)), mk(7, Math.round(110 * q))]; this.dirty = false;
  }
  reset() { for (const s of this.s) { s.i = 0; s.g.instanceCount = 0; s.at[0].array.fill(0); } this.dirty = true; }
  // p: from where, v: how fast, d: how big across, in metres
  add(p, v, d, delay = 0) {
    const s = this.s[d > .85 ? 1 : 0], k = d / (2 * s.size), t0 = this.W.u.uFx.value + delay, st = 1 / 30; let x = p[0], y = p[1], z = p[2], t = 0, g; if (p[1] > 900) return;
    for (let i = 0; i < 220; i++) { t += st; x = p[0] + v[0] * t; z = p[2] + v[2] * t; y = p[1] + v[1] * t - .5 * GR * t * t; g = floorAt(x, z); if (y <= g + d * .1 && v[1] - GR * t < 0) break; } if (g <= SEA + 1 || g > groundAt(x, z) + .25) return; // it went into the water
    const i = s.i++ % s.n, o = i * 4, vy = Math.min(16, Math.abs(v[1] - GR * t)); s.at[0].array.set([x, g + d * U(.02, .20), z, k], o); s.at[1].array.set([p[0], p[1], p[2], t0], o); s.at[2].array.set([v[0], v[1], v[2], t], o); s.at[3].array.set([Math.random(), U(2, 9) * (Math.random() < .5 ? -1 : 1), .10 + vy * .017, vy * vy * .004], o); s.g.instanceCount = Math.min(s.n, s.i); this.dirty = true; if (d > .3) this.land?.(x, z, d, t + delay);
  }
  // the ground has moved under them: they go with it. Anything caught in the middle of a blow is gone
  moved(x, z, r, gone) { for (const s of this.s) { const a = s.at[0].array, b = s.at[1].array, now = this.W.u.uFx.value; for (let i = 0; i < s.g.instanceCount; i++) { const o = i * 4; if (!a[o + 3]) continue; const d = Math.hypot(a[o] - x, a[o + 2] - z); if (d > r) continue; if (gone && d < r * gone && now > b[o + 3] + s.at[2].array[o + 3]) a[o + 3] = 0; else { const g = floorAt(a[o], a[o + 2]); a[o + 1] = g > groundAt(a[o], a[o + 2]) + .3 ? -1e3 : g + a[o + 3] * s.size * .16; } this.dirty = true; } } }
  update(low) { for (const s of this.s) { s.m.visible = low && s.g.instanceCount > 0; if (this.dirty) for (const a of s.at) a.needsUpdate = true; } this.dirty = false; }
}
