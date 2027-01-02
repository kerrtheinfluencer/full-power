// Clear: our own way of making a small picture into a big sharp one, so the chip paints less than half the dots and the screen still gets all of them.
// Every picture is taken a hair to one side of the last. Each dot on the screen remembers what it has seen, finds where that has moved to, and adds this picture's
// share to it, so after a few pictures it knows more than any one of them could show. What has just been uncovered, or has changed, is forgotten at once: that's what keeps trails away.
// It smooths edges as well, so the heavier way of doing that isn't needed
import * as T from 'three'; import { COMMON } from './glsl.js';
const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };
export const CLEARFS = COMMON + /* glsl */`
#define SHARPK 9.
#define HOTC .72
#define HOTN .7
#define BODYN 1.1
#define STILLK 1.
#define NMAX 10.
in vec2 vUv; out vec4 o; uniform highp sampler2D tC,tD,tH; uniform vec4 uIn; uniform vec2 uJ, uOut; uniform mat4 uNow, uPrev; uniform vec3 uMove; uniform vec4 uWho[4]; uniform vec3 uWent[4]; uniform float uKeep;
vec3 tm(vec3 c){ return c/(1.+max(c.r,max(c.g,c.b))); }
vec3 yc(vec3 c){ return vec3(dot(c,vec3(.25,.5,.25)),.5*(c.r-c.b),.5*c.g-.25*(c.r+c.b)); }
vec3 rg(vec3 y){ float t=y.x-y.z; return vec3(t+y.y,y.x+y.z,t-y.y); }
void main(){ vec2 ip=vUv*uIn.xy; ivec2 c0=ivec2(floor(ip+uJ)), hi=ivec2(uIn.xy)-1;
  // this picture's nine nearest dots: what colour they make here, how far apart they are, and which of them is nearest to us
  vec3 sum=vec3(0.), m1=vec3(0.), m2=vec3(0.), lo=vec3(9.), up=vec3(-9.), sf=vec3(0.); float w=0., near_=0., wf=0., dz=1., who=0.; vec2 at=ip;
  for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ ivec2 k=clamp(c0+ivec2(x,y),ivec2(0),hi); vec4 s=texelFetch(tC,k,0); vec3 c=fin(s.rgb); c=yc(tm(max(c,vec3(0.)))); vec2 e=vec2(k)+.5-uJ-ip; float d=dot(e,e), x2=min(d*1.05,4.), g=.4*x2-1., g2=.25*x2-1.; g=(1.5625*g*g-.5625)*g2*g2; g2=exp(-d*.9); sum+=c*g; w+=g; sf+=c*g2; wf+=g2; near_=max(near_,exp(-d*SHARPK)); m1+=c; m2+=c*c; lo=min(lo,c); up=max(up,c); who=max(who,s.a-1.);
    if(x==0||y==0){ float z=texelFetch(tD,k,0).r; if(z<dz){ dz=z; at=vec2(k)+.5-uJ; } } }
  vec3 cur=sum/max(w,1e-4); cur=clamp(cur,lo,up); m1/=9.; m2/=9.; vec3 sg=sqrt(max(m2-m1*m1,vec3(0.)));
  // where that was in the last picture
  vec2 uvc=at/uIn.xy; vec4 q=uNow*vec4(uvc*2.-1.,dz*2.-1.,1.); vec3 rel=dz>=1.?normalize(q.xyz/q.w)*5e4:q.xyz/q.w; if(dz<1.) rel+=uMove;
  if(who>.2&&dz<1.){ float b=1e9; int j=0; for(int i=0;i<4;i++){ if(uWho[i].w<.5) continue; vec3 e=rel-uMove-uWho[i].xyz; float d=dot(e,e); if(d<b){ b=d; j=i; } } if(b<36.) rel-=uWent[j]; }
  vec4 p=uPrev*vec4(rel,1.); vec2 vel=uvc-(p.xy/max(p.w,1e-4)*.5+.5), h=vUv-vel; float fast=length(vel*uOut);
  bool gone=p.w<=0.||h.x<0.||h.y<0.||h.x>1.||h.y>1.||uKeep<.5; if(gone){ vec3 c=sf/max(wf,1e-4); o=vec4(max(rg(mix(c,cur,.5)),vec3(0.)),near_); return; }
  // what this place remembers, read through a curve so that it doesn't blur a little more each time
  vec2 sp=h*uOut, tc=floor(sp-.5)+.5, f=sp-tc, w0=f*(-.5+f*(1.-.5*f)), w1=1.+f*f*(-2.5+1.5*f), w2=f*(.5+f*(2.-1.5*f)), w3=f*f*(-.5+.5*f), w12=w1+w2; vec2 t12=(tc+w2/w12)/uOut, t0=(tc-1.)/uOut, t3=(tc+2.)/uOut;
  vec4 hc=texture(tH,t12); vec3 hs=hc.rgb*w12.x*w12.y; float hw=w12.x*w12.y; float k1=w12.x*w0.y, k2=w0.x*w12.y, k3=w3.x*w12.y, k4=w12.x*w3.y; hs+=texture(tH,vec2(t12.x,t0.y)).rgb*k1+texture(tH,vec2(t0.x,t12.y)).rgb*k2+texture(tH,vec2(t3.x,t12.y)).rgb*k3+texture(tH,vec2(t12.x,t3.y)).rgb*k4; hw+=k1+k2+k3+k4; vec3 hist=yc(max(hs/hw,vec3(0.)));
  // it can only be something that this picture could still be. The quicker it moves, the less it's believed
  float still_=1.-sat(fast*.35), g=mix(.95,1.5,still_); vec3 wd=sg*still_*STILLK, a=max(lo-wd,m1-sg*g-wd), b=min(up+wd,m1+sg*g+wd); a=min(a,cur); b=max(b,cur); vec3 mid=(a+b)*.5, ext=(b-a)*.5+vec3(.002,.001,.001), v=hist-mid, r=abs(v/ext); float mx=max(r.x,max(r.y,r.z)); vec3 kept=mx>1.?mid+v/mx:hist; float off=sat((mx-1.)*.35)*sat(length(hist-kept)*14.);
  // people bend in ways nobody has told it about, so for them, and for whatever isn't what it was, it goes mostly by what it sees now
  float body=sat((who-.05)*6.), cf=mix(mix(near_,.45+.35*near_,body),HOTC,off), n=min(hc.a,mix(NMAX,5.,sat(fast*.10))); n=mix(n,min(n,BODYN),body); n=mix(n,min(n,HOTN),off)+cf; float al=clamp(cf/max(n,.001),.02,1.); vec3 c=mix(kept,cur,al); c=rg(c); if(odd(c.x)||odd(c.y)||odd(c.z)) c=rg(cur); o=vec4(clamp(c,0.,1.),n); }`;
export class Clear {
  constructor(G, pass) { this.G = G; this.n = 0; this.cold = true; this.J = new T.Vector2(); const m = () => new T.Matrix4(), v3 = () => new T.Vector3(), v4 = () => new T.Vector4(); this.vp = m(); this.now = m(); this.was = null; this.cw = null; this.at = [null, null, null, null]; this.rt = null;
    this.p = pass(CLEARFS, { tC: { value: null }, tD: { value: null }, tH: { value: null }, uIn: { value: v4() }, uJ: { value: this.J }, uOut: { value: new T.Vector2() }, uNow: { value: m() }, uPrev: { value: m() }, uMove: { value: v3() }, uWho: { value: [0, 1, 2, 3].map(v4) }, uWent: { value: [0, 1, 2, 3].map(v3) }, uKeep: { value: 0 } }); this.fwd = [0, 0, 1]; }
  size(w, h) { if (this.w === w && this.h === h) return; this.w = w; this.h = h; this.rt?.forEach(r => r.dispose()); this.rt = [0, 1].map(() => new T.WebGLRenderTarget(w, h, { type: T.HalfFloatType, format: T.RGBAFormat, minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: false, generateMipmaps: false })); this.cold = true; }
  // a hair to one side. Called when the lens is set and before anything is painted
  nudge(cam, w, h) { const N = 24; this.n = (this.n + 1) % N; this.J.set(halton(this.n + 1, 2) - .5, halton(this.n + 1, 3) - .5); this.vp.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); const e = cam.projectionMatrix.elements; e[8] -= 2 * this.J.x / w; e[9] -= 2 * this.J.y / h; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); }
  // G.main has just been painted. Gives back the full-size picture
  run(who) {
    const G = this.G, U = this.p.u, c = G.camW, f = G.cam.matrixWorld.elements; const fwd = [-f[8], -f[9], -f[10]], mv = this.cw ? [c.x - this.cw[0], c.y - this.cw[1], c.z - this.cw[2]] : [0, 0, 0], cut = !this.cw || Math.hypot(...mv) > 5 || fwd[0] * this.fwd[0] + fwd[1] * this.fwd[1] + fwd[2] * this.fwd[2] < .90;
    U.tC.value = G.main.texture; U.tD.value = G.main.depthTexture; U.uIn.value.set(G.w, G.h, 1 / G.w, 1 / G.h); U.uOut.value.set(this.w, this.h); U.uNow.value.copy(this.vp).invert(); if (this.was) U.uPrev.value.copy(this.was); U.uMove.value.set(...mv); U.uKeep.value = cut || this.cold ? 0 : 1;
    for (let i = 0; i < 4; i++) { const p = who?.[i], a = this.at[i], W = U.uWho.value[i], D = U.uWent.value[i]; if (!p) { W.w = 0; this.at[i] = null; continue; } W.set(p[0] - c.x, p[1] + 1 - c.y, p[2] - c.z, 1); const d = a ? [p[0] - a[0], p[1] - a[1], p[2] - a[2]] : [0, 0, 0]; if (Math.hypot(...d) > 4) d.fill(0); D.set(...d); this.at[i] = [p[0], p[1], p[2]]; }
    const [to, from] = this.rt; U.tH.value = from.texture; G.run(this.p, to); this.rt.reverse(); (this.was ??= new T.Matrix4()).copy(this.vp); this.cw = [c.x, c.y, c.z]; this.fwd = fwd; this.cold = false; return to; }
}
