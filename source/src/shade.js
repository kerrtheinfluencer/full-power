// Where the sun doesn't reach: for every place in the canyon, how high up you'd have to be to stand in the light. The walls come first, worked out
// from the ground as it is now, so a gap smashed through a hill lets the sun in. Then every rock still standing adds its own long shadow.
import * as T from 'three'; import { COMMON } from './glsl.js'; import { pass } from './gfx.js'; import { HEIGHT } from './world.js';
export const SR = 320, SN = 1024;
const rt = () => new T.WebGLRenderTarget(SN, SN, { type: T.HalfFloatType, format: T.RGBAFormat, minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: false, generateMipmaps: false });
export const SHADE = /* glsl */`uniform sampler2D tS; float lit(vec4 z, float y, float e){ return 1.-smoothstep(-e,e,z.r-y); } float litRock(vec3 w, float e){ if(max(abs(w.x),abs(w.z))>318.) return 1.; return 1.-smoothstep(-e,e,texture(tS,w.xz/640.+.5).g-w.y); }\n`;
export class Shade {
  constructor(W, R) {
    this.W = W; this.G = W.gfx; const U = W.u, L = this.L = R.filter(r => r.grp === 0 && Math.max(Math.abs(r.x), Math.abs(r.z)) < SR + 90), n = L.length; this.at = new Map(L.map((r, k) => [r.i, k])); this.a = rt(); this.b = rt(); this.t = rt(); U.tS.value = this.t.texture; const H = `const float SR=${SR.toFixed(1)}, CELL=${(2 * SR / SN).toFixed(5)}; `;
    this.p0 = pass(COMMON + HEIGHT + H + `out vec4 o; void main(){ vec2 w=gl_FragCoord.xy*CELL-SR; o=vec4(heightAt(w),0.,0.,1.); }`, { tHN: U.tHN, tHF: U.tHF, tD: U.tD });
    // each pass looks twice as far toward the sun as the one before it, so eight of them reach right across
    this.v = { t0: { value: null }, uK: { value: new T.Vector3() } }; this.p1 = pass(COMMON + H + `out vec4 o; uniform sampler2D t0; uniform vec3 uK; void main(){ vec2 uv=gl_FragCoord.xy/${SN.toFixed(1)}; o=vec4(max(texture(t0,uv).r,texture(t0,uv+uK.xy).r-uK.z),0.,0.,1.); }`, this.v);
    this.p2 = pass(COMMON + HEIGHT + H + `out vec4 o; uniform sampler2D t0; void main(){ vec2 uv=gl_FragCoord.xy/${SN.toFixed(1)}; float c=texture(t0,uv).r; o=vec4(c,c,0.,1.); }`, this.v);
    const g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const at = (k, f) => { const b = new T.InstancedBufferAttribute(new Float32Array(n * 4), 4); L.forEach((r, i) => b.array.set(f(r), i * 4)); g.setAttribute(k, b); return b; }; at('iA', r => [r.x, r.z, r.base, r.top - r.base]); at('iB', r => [r.dx, r.dz, r.half, r.r]); this.C = at('iC', r => [r.solid, (r.i * .6180339) % 1, 1, r.s]); this.C.setUsage(T.DynamicDrawUsage); g.instanceCount = n;
    const m = this.m = new T.Mesh(g, new T.RawShaderMaterial({ glslVersion: T.GLSL3, uniforms: { tHN: U.tHN, tHF: U.tHF, tD: U.tD, uSun: U.uSun }, depthTest: false, depthWrite: false, transparent: true, side: T.DoubleSide, blending: T.CustomBlending, blendEquation: T.MaxEquation, blendSrc: T.OneFactor, blendDst: T.OneFactor, vertexShader: COMMON + H + /* glsl */`in vec3 position; in vec4 iA,iB,iC; uniform vec3 uSun; out vec2 vW; flat out vec4 fA,fB,fC;
      void main(){ vec2 d=-normalize(uSun.xz), x=vec2(-d.y,d.x); float k=iC.x>1.5&&iC.x<2.5?110.*iC.w:iB.z+iB.w*1.35+2., l=iA.w*iC.z*length(uSun.xz)/uSun.y; vec2 w=iA.xy+d*mix(-k,l+k,position.x)+x*position.y*k; vW=w; fA=iA; fB=iB; fC=iC; gl_Position=iC.z<=.01?vec4(2.,2.,2.,1.):vec4(w/SR,0.,1.); }`,
      fragmentShader: COMMON + HEIGHT + /* glsl */`in vec2 vW; flat in vec4 fA,fB,fC; uniform vec3 uSun; out vec4 o; float el(vec2 p, vec2 r){ return length(p/r); }
      // how far inside the stone a point is, by the same shapes the fight engine uses
      float body(float a, float h, float b){ float s=fC.w, top=(fA.w*fC.z-h)*.8, rg=(vnoise(vec2(h*.42/s+fC.y*31.,a*.42/s+b*.3))-.5);
        if(fC.x>2.5){ vec2 q=vec2(a,h)/s; return min(top,min(min(1.-el(q+vec2(0.,1.),vec2(13.4,18.)),.0+(el(q-vec2(0.,.5),vec2(6.3,10.2))-1.)*.6)*11.,3.1-abs(b)/s)*s+rg*1.6*s); }
        if(fC.x>1.5){ vec2 q=vec2(a,h)/s; float m=max(max((1.-el(q+vec2(4.,6.),vec2(66.,80.)))*66.,(1.-el(q+vec2(66.,4.),vec2(30.,20.)))*24.),min(min(q.x-8.,132.-q.x),56.*(1.-smoothstep(.05,1.,(q.x-20.)/118.))-6.-q.y)); return min(top,min(min(m,(el(q-vec2(-10.,10.),vec2(24.,26.))-1.)*24.),17.-abs(b)/s)*s+rg*6.*s); }
        float e=a-clamp(a,-fB.z,fB.z), t=clamp(h/fA.w,0.,1.); return min(top,fB.w*(1.25-.45*t)-length(vec2(e,b))+rg*min(fB.w*.75,4.)); }
      void main(){ vec2 sd=normalize(uSun.xz), q=vW-fA.xy; float tn=uSun.y/length(uSun.xz), g=heightAt(vW); if(dot(vW,vW)<16900.) g=max(g,-.02); vec2 D=fB.xy; float a0=dot(q,D), b0=q.y*D.x-q.x*D.y, da=dot(sd,D), db=sd.y*D.x-sd.x*D.y, th=fC.x>2.5?3.1*fC.w:fC.x>1.5?17.*fC.w:fB.w*1.25, rr=fC.x>1.5&&fC.x<2.5?110.*fC.w:fB.z+fB.w*1.3+1.;
        float t0=0., t1=1e4; { float pb=dot(q,sd), c=dot(q,q)-rr*rr, ds=pb*pb-c; if(ds<=0.) discard; ds=sqrt(ds); t0=max(-pb-ds,0.); t1=-pb+ds; } if(abs(db)>.02){ float u=(-th-b0)/db, v=(th-b0)/db; t0=max(t0,min(u,v)-.5); t1=min(t1,max(u,v)+.5); } if(t1<=t0) discard;
        float s=-1e3; for(int i=0;i<14;i++){ float t=mix(t0,t1,(float(i)+.5)/14.); s=max(s,body(a0+da*t,g+t*tn-fA.z,b0+db*t)); } o=vec4(g+clamp(s,-5.,30.),-1e4,0.,1.); }` })); m.frustumCulled = false; this.sc = new T.Scene(); this.sc.add(m); this.cm = new T.OrthographicCamera(); this.land = true; this.n = 0;
  }
  // a rock is standing (1), broken off part of the way up, or gone (0)
  set(i, f) { const k = this.at.get(i); if (k == null || this.C.array[k * 4 + 2] === f) return; this.C.array[k * 4 + 2] = f; this.C.needsUpdate = true; this.dirty = true; }
  whole() { for (let k = 0; k < this.L.length; k++) this.C.array[k * 4 + 2] = 1; this.C.needsUpdate = true; this.dirty = this.land = true; }
  update() {
    const G = this.G, V = this.v; if (this.land) { this.land = false; this.dirty = true; G.run(this.p0, this.a); const s = this.W.u.uSun.value, l = Math.hypot(s.x, s.z), c = 2 * SR / SN; for (let k = 0; k < 8; k++) { const d = c * 2 ** k; V.t0.value = this.a.texture; V.uK.value.set(s.x / l * d / (2 * SR), s.z / l * d / (2 * SR), d * s.y / l); G.run(this.p1, this.b); [this.a, this.b] = [this.b, this.a]; } }
    if (this.dirty) { this.dirty = false; V.t0.value = this.a.texture; G.run(this.p2, this.t); const r = G.r, ac = r.autoClear; r.autoClear = false; r.setRenderTarget(this.t); r.render(this.sc, this.cm); r.setRenderTarget(null); r.autoClear = ac; }
  }
}
