// Everything that can be smashed: the rocks that stand about the canyon, the stacks round a landing in the sea and the ones adrift in space.
// A blow takes the foot out from under a rock; what's left standing stays, and the rest topples over or sinks into its own dust.
import * as T from 'three';
import { COMMON, ATMO, SKYREAD, FXLIGHT, raw } from './glsl.js'; import { CLOUDS, OCEAN } from './gfx.js'; import { SURF, SHAPES } from './world.js'; import { Shade } from './shade.js'; import { FALL } from './fall.js'; import { Herd } from './see.js';
const HEAD = COMMON + ATMO + SKYREAD + FXLIGHT + CLOUDS + OCEAN, NOTHING = 1e5;
// a rock between you and a fighter goes thin instead of getting in the way
export const THIN = /* glsl */`uniform vec4 uSee[2]; uniform float uMir; float thin(vec3 rel, float dist){ float k=1.-smoothstep(1.4,3.4,dist); if(uMir>.5) return 0.; for(int i=0;i<2;i++){ if(uSee[i].w<.5) continue; float L=length(uSee[i].xyz); vec3 e=uSee[i].xyz/max(L,.01); float al=dot(rel,e); if(al<0.||al>L-1.) continue; k=max(k,1.-smoothstep(1.3+.012*L,2.3+.030*L,length(rel-e*al))); } return k; }\n`;
const ROCKV = COMMON + FALL + /* glsl */`in vec3 position; in float ao; in vec2 nrm; in vec4 iA,iB,iC; uniform mat4 projectionMatrix, viewMatrix; uniform vec3 uLo,uHi,uCam,uOff,uAt; uniform float uFx,uTime,uKind,uLeg; out vec3 vR,vN,vW; out vec3 vA; out float vK,vL;
#ifdef TOP
const float TP=1.;
#else
const float TP=0.;
#endif
void main(){ float a=iB.x, c=cos(a), s=sin(a); vec3 p=mix(uLo,uHi,position)*iA.w, n=vec3(nrm.x,1.-abs(nrm.x)-abs(nrm.y),nrm.y); if(n.y<0.) n.xz=(1.-abs(n.zx))*vec2(n.x>=0.?1.:-1.,n.z>=0.?1.:-1.); n=normalize(n);
  if(uKind>1.5){ vec3 x=normalize(vec3(sin(iB.y*9.),.6,cos(iB.y*9.))); float w=uTime*(.05+.16*iB.y)*(3./(1.+iA.w)); float C=cos(w), S=sin(w); p=p*C+cross(x,p)*S+x*dot(x,p)*(1.-C); n=n*C+cross(x,n)*S+x*dot(x,n)*(1.-C); }
  vA=vec3(ao,iB.y,0.); vL=0.; if(abs(iB.z)<9e4){ float cy=iB.z+(vnoise(p.xz*.8/iA.w+iB.y*40.)-.5)*1.5*iA.w+(vnoise(p.xz*2.3/iA.w+iB.y*9.)-.5)*.6*iA.w, ex=(p.y-cy)*(TP>.5?-1.:1.); if(ex>0.){ vec2 m=vec2(uLeg*sign(p.x)*iA.w,0.); p.xz=m+(p.xz-m)*(1.-smoothstep(0.,2.2*iA.w,ex)); p.y=cy; n=vec3(0.,TP>.5?-1.:1.,0.); vA.x=1.; vL=1.; } }
  p=vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z); n=vec3(c*n.x+s*n.z,n.y,-s*n.x+c*n.z); vK=iB.z-p.y; vW=p+iA.xyz+uAt;
  #ifdef TOP
  float t=uFx-iC.w, k=t*iB.w; if(iB.z>9e4||t<0.||k>1.9||iC.z>1.5){ gl_Position=vec4(2.,2.,2.,1.); return; } n=falling(n,vec4(iC.xyz,iB.w),0.,t,true); p=falling(p,vec4(iC.xyz,iB.w),iB.z,t,false); vA.z=smoothstep(1.15,1.85,k);
  #else
  if(iB.z<-9e4){ gl_Position=vec4(2.,2.,2.,1.); return; }
  #endif
  vN=n; 
  vR=p+iA.xyz+(uKind>.5?uOff:-uCam);
  gl_Position=projectionMatrix*viewMatrix*vec4(vR,1.); }`;
const ROCKF = HEAD + SURF + THIN + /* glsl */`uniform float uKind; in vec3 vR,vN,vW; in vec3 vA; in float vK,vL; out vec4 o; void main(){ float cut=vK;
  #ifdef TOP
  if(vA.z>0.&&vnoise(vW.xy*1.1+vW.z*.9)*.7+vnoise(vW.zy*3.1+vW.x)*.3<vA.z*1.05) discard;
  #endif
  float dist=length(vR), hid=thin(vR,dist); if(hid>0.&&ign(gl_FragCoord.xy)<hid*.96) discard; vec3 n=normalize(vN); Sf s=stone(vW,n,dist,60.,95.); s.al*=.86+.28*vA.y; float ao=vA.x, sun=1.;
  if(uKind<.5) sun=litRock(vW,.9);
 
  // looking down into a broken end: fill it with fresh stone
  if(vL>.5||(vK<9e4&&!gl_FrontFacing)){ n=vL>.5?normalize(vec3(vnoise(vW.xz*1.7)-.5,1.2,vnoise(vW.zx*1.7+5.)-.5)):vec3(0.,1.,0.); s.n=n; s.cv=1.; float g=vnoise(vW.xz*2.1)*.6+vnoise(vW.xz*5.3)*.4; s.al=mix(vec3(.60,.27,.14),vec3(.74,.42,.25),smoothstep(.35,.65,g)); ao=1.; }
  else if(vK<9e4) s.al=mix(s.al,vec3(.72,.38,.22),smoothstep(1.3,.0,abs(cut))*.75);
  if(uKind>1.5) s.al=mix(vec3(dot(s.al,vec3(.4,.4,.2))),s.al,.30)*vec3(.95,.98,1.18); else if(uKind>.5) s.al*=mix(1.,.40,smoothstep(3.4,.6,vW.y-uSea+(vnoise(vW.xz*.6)-.5)*1.6));
  vec3 c=litSurf(s,n,vR,sun,ao*ao*.35+ao*.65); o=vec4(finish(c,vR),1.); }`;
// and the white water round the foot of a stack in the sea
const FOV = COMMON + /* glsl */`in vec3 position; in vec4 iA,iB; uniform mat4 projectionMatrix, viewMatrix; uniform vec3 uCam,uOff,uAt; uniform float uSea,uTime; out vec2 vQ; out vec3 vR; out vec2 vW;
void main(){ vec2 r=position.xz*iB.y*2.4; vec2 w=iA.xz+r+uAt.xz; vW=w; vQ=r/iB.y; vec3 p=vec3(iA.x+r.x,uSea-uAt.y,iA.z+r.y)+uOff; float d=length(p); p.y+=exp(-d/260.)*(sin(w.x*.16+uTime*1.1+sin(w.y*.05))*.45+sin(w.y*.21-uTime*1.4)*.35)+.22+.002*d; vR=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
const FOF = COMMON + /* glsl */`in vec2 vQ,vW; in vec3 vR; out vec4 o; uniform float uTime; void main(){ float r=length(vQ), an=atan(vQ.y,vQ.x); float n=vnoise(vW*.32+uTime*.35)*.55+vnoise(vW*.9-uTime*.5)*.45, w=1.42+.26*sin(uTime*.9+an*2.)+(n-.5)*1.1; float a=smoothstep(w+.10,w-.04,r)*smoothstep(.55,.60,n+.34*smoothstep(1.9,1.05,r))*exp(-length(vR)/1400.); if(a<.02) discard; o=vec4(vec3(2.1,2.3,2.4)*a,a); }`;

export class Breaks {
  constructor(W, R) {
    this.W = W; this.R = R; this.on = new Uint8Array(R.length).fill(1); this.at = []; this.org = [[0, 0, 0], [0, 0, -9e4], [9e5, 74000, 0]]; this.falls = []; this.wait = new Float32Array(R.length); this.sets = []; const U = W.u, sc = W.gfx.scene; this.off = [1, 2].map(() => ({ uOff: { value: new T.Vector3() }, uAt: { value: new T.Vector3() } })); const here = { uOff: { value: new T.Vector3() }, uAt: { value: new T.Vector3() } };
    R.forEach((r, i) => { if (i < W.rk.length) return; let s = this.sets.find(s => s.grp === r.grp && s.mesh === r.mesh); if (!s) this.sets.push(s = { grp: r.grp, mesh: r.mesh, l: [] }); this.at[i] = [s, s.l.length]; s.l.push(i); });
    for (const s of this.sets) {
      const e = SHAPES[s.mesh], g0 = W.geo(e, W.rbuf), n = s.l.length, mk = k => { const g = new T.InstancedBufferGeometry(); g.index = g0.index; for (const a in g0.attributes) g.setAttribute(a, g0.attributes[a]); s.h.dress(g); g.instanceCount = 0; const m = new T.Mesh(g, raw({ mist: true, glslVersion: T.GLSL3, defines: k ? { TOP: 1 } : {}, uniforms: { ...U, uKind: { value: s.grp }, uLeg: { value: e.n === 'gate' ? 9.8 : 0 }, ...(s.grp ? this.off[s.grp - 1] : here), uLo: { value: new T.Vector3(...e.lo) }, uHi: { value: new T.Vector3(...e.hi) } }, vertexShader: ROCKV, fragmentShader: ROCKF, side: T.DoubleSide })); m.frustumCulled = false; m.renderOrder = 11; m.visible = !k; sc.add(m); return m; };
      s.h = new Herd(n, [['iA', 4], ['iB', 4], ['iC', 4]]); [s.A, s.B, s.C] = [0, 1, 2].map(k => s.h.a(k)); s.wide = Math.hypot(e.hi[0] - e.lo[0], e.hi[1] - e.lo[1], e.hi[2] - e.lo[2]) * .5; s.tall = (e.hi[1] - e.lo[1]) * .5; s.l.forEach((i, k) => { const r = R[i]; s.A.set([r.x, r.y, r.z, r.s], k * 4); s.B.set([r.a, (i * .6180339) % 1, NOTHING, 1], k * 4); }); s.low = mk(0); s.top = s.grp === 2 ? null : mk(1); s.live = 0;
    }
    // shadows on the land, foam on the sea
    const strip = (nu, nv, x0) => { const p = [], ix = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) p.push(x0 + (1 - x0) * i / nu, 0, j / nv * 2 - 1); for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + nu + 1; ix.push(a, b, a + 1, a + 1, b, b + 1); } const g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(ix); return g; }, put = (g, l, f) => { const a = new T.InstancedBufferAttribute(new Float32Array(l.length * 4), 4), b = new T.InstancedBufferAttribute(new Float32Array(l.length * 4), 4); l.forEach((i, k) => { const [p, q] = f(R[i], i); a.array.set(p, k * 4); b.array.set(q, k * 4); }); b.setUsage(T.DynamicDrawUsage); g.setAttribute('iA', a); g.setAttribute('iB', b); g.instanceCount = l.length; return b; };
    this.shade = new Shade(W, R);
    const F = R.filter(r => r.grp === 1).map(r => r.i); const gf = strip(1, 1, -1); put(gf, F, r => [[r.x, r.y, r.z, r.s], [0, r.r * 1.3 + r.half * .55, 1, 0]]); this.foam = new T.Mesh(gf, raw({ glslVersion: T.GLSL3, uniforms: { ...U, ...this.off[0] }, vertexShader: FOV, fragmentShader: FOF, transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor })); this.foam.frustumCulled = false; this.foam.renderOrder = 41; sc.add(this.foam);
    // the great ones have a falling half of their own, made the first time it's needed
    this.tops = [];
  }
  hidden() { return [this.foam, ...this.sets.filter(s => s.grp).flatMap(s => [s.low, s.top].filter(Boolean))]; }
  // which rocks are standing, as the engine sees it. A guess that was wrong (online) is put right here
  sync(w, cam, dt) {
    for (const [g, o] of [[1, w.sea], [2, w.void]]) if (o) { this.org[g] = o; const u = this.off[g - 1]; u.uOff.value.set(o[0] - cam.x, (g === 2 ? o[1] : 0) - cam.y, o[2] - cam.z); u.uAt.value.set(o[0] % 512, g === 2 ? 0 : 0, o[2] % 512); if (g === 1) u.uAt.value.set(o[0], 0, o[2]); }
    const low = cam.y < 6000, sea = low && this.org[1][2] > -5e4, up = cam.y > 30000 && !w.orbOn; for (const s of this.sets) { s.low.visible = s.grp === 0 ? low : s.grp === 1 ? sea : up; if (s.top) { s.live = Math.max(0, s.live - dt); s.top.visible = s.live > 0 && s.low.visible; } } this.foam.visible = sea;
    for (let i = 0; i < this.R.length; i++) { const up = w.rocks[i >> 5] >>> (i & 31) & 1; if (up === this.on[i]) { this.wait[i] = 0; continue; } this.wait[i] += dt; if (this.wait[i] > (up ? .25 : .6)) { if (up) this.whole(i); else this.cut(i, .3); this.wait[i] = 0; } }
    for (const t of this.tops) if (t) { t.u.uTop.value.w = this.W.u.uFx.value - t.t0; t.m.visible = low && t.u.uTop.value.w * t.rate < 1.9; }
  }
  see() { for (const s of this.sets) if (s.low.visible) this.pick(s); }
  // the ones in the picture. One that's coming down takes up its own height all round
  pick(s) { const S = this.W.see, o = s.grp ? this.org[s.grp] : [0, 0, 0], y = s.grp === 2 ? o[1] : 0, A = s.A, B = s.B, n = s.h.pick(k => { const q = k * 4, z = A[q + 3], cut = B[q + 2]; if (cut < -9e4) return false; const down = cut < 9e4; return S.in(A[q] + o[0], A[q + 1] + y + (s.grp === 2 ? 0 : s.tall * z), A[q + 2] + o[2], s.wide * z * (down ? 2.4 : 1.1) + 1, 3); }); s.low.geometry.instanceCount = n; if (s.top) s.top.geometry.instanceCount = n; if (!n) { s.low.visible = false; if (s.top) s.top.visible = false; } }
  whole(i) { this.on[i] = 1; this.shade.set(i, 1); const a = this.at[i]; if (a) { const [s, k] = a; s.B[k * 4 + 2] = NOTHING; s.h.dirty = true; } else { this.W.rk[i].mat.uniforms.uBreak.value.y = NOTHING; if (this.tops[i]) this.tops[i].m.visible = false; } }
  cut(i, f) { this.on[i] = 0; this.shade.set(i, f); const a = this.at[i], r = this.R[i]; if (a) { const [s, k] = a; s.B[k * 4 + 2] = s.grp === 2 ? -NOTHING : (r.top - r.y) * f; s.h.dirty = true; s.C[k * 4 + 2] = 2; s.h.dirty = true; } else this.W.rk[i].mat.uniforms.uBreak.value.y = r.y + (r.top - r.y) * f; }
  reset() { for (let i = 0; i < this.R.length; i++) this.whole(i); this.wait.fill(0); this.falls = []; for (const s of this.sets) s.live = 0; this.shade.whole(); }
  // somebody has just gone through it. p: where, n: which way. Says what broke, so the dust and stones can match
  smash(i, p, n) {
    const r = this.R[i], o = this.org[r.grp], t0 = this.W.u.uFx.value; if (!r) return null; this.on[i] = 0; this.wait[i] = 0; const x = r.x + (r.grp ? o[0] : 0), z = r.z + (r.grp ? o[2] : 0), y0 = r.y + (r.grp === 2 ? o[1] : 0), H = r.top - r.y, big = !this.at[i], l = Math.hypot(n[0], n[2]) || 1, d = l > .15 ? [n[0] / l, n[2] / l] : [1, 0];
    if (r.grp === 2) { const [s, k] = this.at[i]; s.B[k * 4 + 2] = -NOTHING; s.h.dirty = true; return { i, x, z, y: y0, y0: y0 - r.s * 5, H: r.s * 10, r: r.s * 5, big: r.s > 2, void: true, mode: 2, kind: r.kind }; }
    const lie = r.kind === 'arch' || r.kind === 'gate' || r.kind === 'wall' || r.kind === 'fin' || r.kind === 'butte' || r.kind === 'block', c = Math.min(H * .62, Math.max(lie ? H * .16 : H * .13, big ? 6 : 1.4 * r.s, p[1] - y0 - (big ? 3 : .6))), top = H - c, rate = Math.sqrt((big ? 24 : 15) / Math.max(6, top)), mode = lie ? 1 : 0;
    if (big) { const q = this.W.rk[i], T_ = this.tops[i] ??= this.W.top(i); q.mat.uniforms.uBreak.value.y = y0 + c; T_.u.uBreak.value.y = y0 + c; T_.u.uTop.value.set(d[0], d[1], mode, 0); T_.u.uTopK.value.set(rate, c); T_.t0 = t0; T_.rate = rate; T_.m.visible = true; }
    else { const [s, k] = this.at[i]; s.B[k * 4 + 2] = c; s.B[k * 4 + 3] = rate; s.C.set([d[0], d[1], mode, t0], k * 4); s.h.dirty = true; s.live = 9; } this.shade.set(i, Math.min(1, c / H));
    const b = { i, x, z, y0, y: y0 + c, H: top, r: r.r, half: r.half, dx: r.dx, dz: r.dz, d, big, mode, kind: r.kind, sea: r.grp === 1 }; this.falls.push({ T: t0 + (mode ? .75 : 1.12) / rate, b }); return b;
  }
  // the parts that have come down since last time
  landed() { if (!this.falls.length) return []; const t = this.W.u.uFx.value, out = this.falls.filter(f => f.T <= t); if (out.length) this.falls = this.falls.filter(f => f.T > t); return out.map(f => f.b); }
}
