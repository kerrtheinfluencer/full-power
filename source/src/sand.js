// Loose sand, a few centimetres to the dot, for the ground round the fighters. Everything that presses into it, drags through it or blows across it
// leaves its shape: the sand pushed out of a hole stands in a rim round it, and any side steeper than sand can hold slides until it lies easy.
// The picture is a window that moves along with the fight. The marks themselves are kept in a list, so walking back shows them where they were left.
import * as T from 'three'; import { COMMON, raw } from './glsl.js'; import { pass } from './gfx.js';
export const SZ = 64, BL = 8; const K = SZ / BL, MAX = 4096, BATCH = 512;
export const SAND = /* glsl */`uniform sampler2D tSand; uniform vec4 uSand;\n`;
export class Sand {
  constructor(W, n = 1024) {
    this.W = W; this.G = W.gfx; this.N = n; const rt = () => new T.WebGLRenderTarget(n, n, { type: T.HalfFloatType, format: T.RGBAFormat, minFilter: T.LinearFilter, magFilter: T.LinearFilter, wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping, depthBuffer: false, generateMipmaps: false }); this.a = rt(); this.b = rt(); W.u.tSand.value = this.a.texture; this.u = W.u.uSand; this.L = new Float32Array(MAX * 8); this.reset();
    const g = this.g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); this.at = ['iA', 'iB', 'iC'].map((k, i) => { const b = new T.InstancedBufferAttribute(new Float32Array(BATCH * (i === 2 ? 2 : 4)), i === 2 ? 2 : 4); b.setUsage(T.DynamicDrawUsage); g.setAttribute(k, b); return b; });
    const m = new T.Mesh(g, raw({ glslVersion: T.GLSL3, depthTest: false, depthWrite: false, transparent: true, side: T.DoubleSide, blending: T.CustomBlending, blendEquation: T.AddEquation, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, vertexShader: /* glsl */`precision highp float; in vec3 position; in vec4 iA,iB; in vec2 iC; out vec2 vP,vS; flat out vec4 fB; flat out float fS;
      void main(){ vec2 e=iB.w<.5?vec2(1.5,2.0):iB.w<1.5?vec2(1.,2.1):vec2(1.7), p=position.xy*e; vec2 w=iA.xy+iA.zw*p.x*iB.x+vec2(-iA.w,iA.z)*p.y*iB.y; vP=p; vS=p*iB.xy; fB=iB; fS=fract(iA.x*.731+iA.y*.377); vec2 t=w/${SZ.toFixed(1)}-iC; gl_Position=vec4(t*2.-1.,0.,1.); }`,
      fragmentShader: COMMON + /* glsl */`in vec2 vP,vS; flat in vec4 fB; flat in float fS; out vec4 o;
      void main(){ float d=fB.z, h=0., a=0., f=0.; vec2 p=vP;
        if(fB.w<.5){ // a foot: heel, ball, and the narrow part between them
          float he=length((p-vec2(-.62,0.))*vec2(1.25,.62))-.42, ba=length((p-vec2(.42,.06))*vec2(.95,.70))-.52, wa=max(abs(p.x+.1)-.5,abs(p.y)*.62-.27), s=min(min(he,ba),wa); h=-d*smoothstep(.05,-.16,s)*(.82+.30*smoothstep(-.2,.9,p.x))+d*.42*smoothstep(.0,.12,s)*smoothstep(.42,.14,s); a=smoothstep(.10,-.02,s)*.9; f=smoothstep(.45,.05,s); }
        else if(fB.w<1.5){ // a groove, thrown up on both sides
          float n=(vnoise(vec2(vS.x*5.+fS*40.,sign(p.y)*3.+fS*9.))-.5)*.34, y=abs(p.y)+n; h=-d*(1.-smoothstep(.30,.92,y))+d*.62*smoothstep(.86,1.16,y)*(1.-smoothstep(1.24,1.75,y)); a=(1.-smoothstep(.70,1.05,y))*.85; f=1.-smoothstep(1.4,1.9,y); }
        else if(fB.w<2.5){ // a dent
          float an=atan(p.y,p.x), r=length(p)*(1.+(vnoise(vec2(an*1.6+fS*30.,2.))-.5)*.30); h=-d*pw(max(1.-r*r,0.),1.4)+d*.38*smoothstep(.86,1.08,r)*(1.-smoothstep(1.12,1.55,r)); a=(1.-smoothstep(.75,1.05,r))*.9; f=1.-smoothstep(1.2,1.6,r); }
        else { // blown outward along the ground: ripples gone, the sand combed into rays and left in a ragged bank at the edge
          float an=atan(p.y,p.x), l=length(p), r=l*(1.+(vnoise(vec2(an*2.+fS*30.,1.))-.5)*.34), y=vnoise(vec2(an*13.+fS*60.,l*1.7))*.6+vnoise(vec2(an*31.,l*3.+fS*9.))*.4; float in_=1.-smoothstep(.80,1.02,r); h=(-d*.75*pw(max(1.-r,0.),1.2)+d*(y-.5)*1.1*smoothstep(.10,.5,r))*in_+d*.55*smoothstep(.84,1.04,r)*(1.-smoothstep(1.08,1.5,r))*(.55+.9*y); a=in_*.72; f=1.-smoothstep(1.05,1.5,r); }
        if(f+a<.004) discard; o=vec4(h,f,0.,a); }` })); m.frustumCulled = false; this.sc = new T.Scene(); this.sc.add(m); this.cm = new T.OrthographicCamera();
    // sand lies no steeper than about thirty-three degrees: what's over that goes downhill, grain for grain
    const c = SZ / n; this.v = { t0: { value: null } }; this.ps = pass(COMMON + /* glsl */`out vec4 o; uniform sampler2D t0; const int N=${n}; const float LIM=${(c * .66).toFixed(5)}; float g(ivec2 p){ return texelFetch(t0,p&(N-1),0).r; } float fl(float a, float b, float l){ float d=b-a; return sign(d)*max(abs(d)-l,0.); } void main(){ ivec2 p=ivec2(gl_FragCoord.xy); vec4 c=texelFetch(t0,p,0); if(c.g<.002&&abs(c.r)<1e-4){ o=c; return; } float h=c.r, q=0.; q+=fl(h,g(p+ivec2(1,0)),LIM)+fl(h,g(p-ivec2(1,0)),LIM)+fl(h,g(p+ivec2(0,1)),LIM)+fl(h,g(p-ivec2(0,1)),LIM); q+=(fl(h,g(p+ivec2(1,1)),LIM*1.414)+fl(h,g(p-ivec2(1,1)),LIM*1.414)+fl(h,g(p+ivec2(1,-1)),LIM*1.414)+fl(h,g(p+ivec2(-1,1)),LIM*1.414))*.5; o=vec4(h+q*.13,c.g,0.,1.); }`, this.v);
  }
  reset() { this.i = 0; this.q = []; this.own = new Array(BL * BL).fill(null); this.busy = 0; this.c = null; this.u.value.w = 0; }
  // ---- the marks. yaw: which way it points
  add(x, z, dx, dz, hl, hw, d, k) { const j = (this.i++ % MAX) * 8, L = this.L; L[j] = x; L[j + 1] = z; L[j + 2] = dx; L[j + 3] = dz; L[j + 4] = hl; L[j + 5] = hw; L[j + 6] = d; L[j + 7] = k; this.q.push(j); if (this.q.length > BATCH) this.q.shift(); }
  foot(x, z, yaw, len, wid, d) { this.add(x, z, Math.sin(yaw), Math.cos(yaw), len * .5, wid * .5, d, 0); }
  drag(x0, z0, x1, z1, wid, d) { const x = x1 - x0, z = z1 - z0, l = Math.hypot(x, z); if (l < .05 || l > 12) return; this.add((x0 + x1) / 2, (z0 + z1) / 2, x / l, z / l, l * .5 + .02, wid * .5, d, 1); }
  dent(x, z, r, d) { this.add(x, z, 1, 0, r, r, d, 2); }
  blast(x, z, r, d) { this.add(x, z, 1, 0, r, r, d, 3); }
  draw(l, cell) {
    const A = this.at.map(a => a.array), L = this.L; let n = 0; const go = () => { if (!n) return; this.at.forEach(a => a.needsUpdate = true); this.g.instanceCount = n; this.G.r.setRenderTarget(this.a); this.G.r.render(this.sc, this.cm); n = 0; };
    for (const j of l) { const x = L[j], z = L[j + 1], e = Math.max(L[j + 4], L[j + 5]) * 2.2, u = x / SZ, v = z / SZ, fu = Math.floor(u), fv = Math.floor(v), eu = e / SZ; if (!cell && (Math.abs(x - this.c[0]) > SZ / 2 - 1 || Math.abs(z - this.c[1]) > SZ / 2 - 1)) continue;
      for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const p = u - fu - a, q = v - fv - b; if (p + eu < 0 || p - eu > 1 || q + eu < 0 || q - eu > 1) continue; for (let i = 0; i < 4; i++) { A[0][n * 4 + i] = L[j + i]; A[1][n * 4 + i] = L[j + 4 + i]; } A[2][n * 2] = fu + a; A[2][n * 2 + 1] = fv + b; if (++n >= BATCH) go(); } } go();
  }
  update(x, z, on) {
    if (!on) { this.u.value.w = 0; return; } const r = this.G.r, bx = Math.round(x / K), bz = Math.round(z / K), c = [bx * K, bz * K]; if (!this.c || c[0] !== this.c[0] || c[1] !== this.c[1]) { this.c = c; const n = this.N / BL, old = Math.min(this.i, MAX); for (let i = bx - BL / 2; i < bx + BL / 2; i++) for (let j = bz - BL / 2; j < bz + BL / 2; j++) { const a = ((i % BL) + BL) % BL, b = ((j % BL) + BL) % BL, id = i + ',' + j; if (this.own[a * BL + b] === id) continue; this.own[a * BL + b] = id; for (const t of [this.a]) { t.scissorTest = true; t.scissor.set(a * n, b * n, n, n); r.setRenderTarget(t); r.setClearColor(0, 0); r.clear(true, false, false); } const l = [], x0 = i * K, z0 = j * K; for (let s = Math.max(0, this.i - old); s < this.i; s++) { const o = (s % MAX) * 8, e = Math.max(this.L[o + 4], this.L[o + 5]) * 2.2, px = this.L[o], pz = this.L[o + 1]; if (px + e > x0 && px - e < x0 + K && pz + e > z0 && pz - e < z0 + K && !this.q.includes(o)) l.push(o); } if (l.length) { this.draw(l, true); this.busy = Math.max(this.busy, 60); } this.a.scissorTest = false; } }
    const ac = r.autoClear; r.autoClear = false; if (this.q.length) { this.draw(this.q); this.q = []; this.busy = 150; }
    if (this.busy > 0 && this.calm) this.busy = 0; if (this.busy > 0) { this.busy--; this.v.t0.value = this.a.texture; this.G.run(this.ps, this.b); [this.a, this.b] = [this.b, this.a]; this.W.u.tSand.value = this.a.texture; } r.setRenderTarget(null); r.autoClear = ac; this.u.value.set(c[0], c[1], 0, this.i ? 1 : 0);
  }
}
