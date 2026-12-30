import { bmp } from './img.js';
import * as T from 'three';
import { COMMON, ATMO, SKYREAD, FXLIGHT, SHADOW } from './glsl.js';
import { CLOUDS, OCEAN, pass } from './gfx.js';
import groundBin from '../assets/ground.bin'; import GJ from '../assets/ground.json';
import rocksBin from '../assets/rocks.bin'; import RJ from '../assets/rocks.json';
import shadeUrl from '../assets/shade.webp'; import rockUrl from '../assets/rock.webp'; import gravelUrl from '../assets/gravel.webp'; import waterUrl from '../assets/water.webp'; import mapUrl from '../assets/map.webp';

export const SEA = GJ.sea;
const tex = (bmp, o = {}) => { const t = new T.Texture(bmp); Object.assign(t, { wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping, colorSpace: T.NoColorSpace, flipY: false, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter, anisotropy: 4, needsUpdate: true }, o); return t; };

// ------------------------------------------------------------------ heights, shared with the fighting engine
const un = (b, o, n, lo, hi) => { const N = n * n, a = new Float32Array(N); let row = 0; for (let j = 0; j < n; j++) { let v = 0; for (let i = 0; i < n; i++) { const k = j * n + i; let d = b[o + k] | b[o + N + k] << 8; d = d << 16 >> 16; if (i === 0) { row = (row + d) & 65535; v = row; } else v = (v + d) & 65535; a[k] = lo + v / 65535 * (hi - lo); } } return a; };
export const NEAR = un(groundBin, 0, GJ.n, GJ.lo, GJ.hi), FAR = un(groundBin, GJ.n * GJ.n * 2, GJ.nf, GJ.flo, GJ.fhi);
const smp = (a, n, half, x, z) => { let u = (x / half * .5 + .5) * (n - 1), v = (z / half * .5 + .5) * (n - 1); u = Math.min(Math.max(u, 0), n - 1.001); v = Math.min(Math.max(v, 0), n - 1.001); const i = u | 0, j = v | 0, f = u - i, g = v - j, k = j * n + i; return (a[k] * (1 - f) + a[k + 1] * f) * (1 - g) + (a[k + n] * (1 - f) + a[k + n + 1] * f) * g; };
export const groundAt = (x, z) => { const m = Math.max(Math.abs(x), Math.abs(z)); if (m < 1150) return smp(NEAR, GJ.n, GJ.half, x, z); return smp(FAR, GJ.nf, GJ.hf, x, z); };
export const PLACES = RJ.places, SHAPES = RJ.meshes;

// ------------------------------------------------------------------ surface colours and light
const HEIGHT = /* glsl */`
uniform sampler2D tHN, tHF, tGN;
const float HN=${GJ.half.toFixed(1)}, HF=${GJ.hf.toFixed(1)}, NN=${GJ.n.toFixed(1)}, NF=${GJ.nf.toFixed(1)};
vec2 uvn(vec2 w){ return ((w/HN*.5+.5)*(NN-1.)+.5)/NN; } vec2 uvf(vec2 w){ return ((w/HF*.5+.5)*(NF-1.)+.5)/NF; }
float heightAt(vec2 w){ float m=max(abs(w.x),abs(w.y)); float k=smoothstep(1000.,1180.,m); float a=k<1.?texture(tHN,uvn(w)).r:0., b=k>0.?texture(tHF,uvf(w)).r:0.; return mix(a,b,k); }
`;
export const SURF = /* glsl */`
#ifndef TOON_U
#define TOON_U
uniform float uToon;
#endif
uniform sampler2D tRock, tGravel; uniform vec4 uMood; uniform sampler2D tCloud; uniform vec2 uRes; uniform float uCloudOver; uniform vec4 uScar[8]; uniform vec4 uScarC[8];
#ifndef DET_U
#define DET_U
uniform sampler2D tDet;
#endif
vec3 SUNC(){ return texture(tTrans,transUV(RG+.1,uSun.y)).rgb*SUNL*vec3(1.05,.97,.86); }
vec3 ambient(vec3 n){ vec3 up=skyL(vec3(0.,1.,0.)), hz=skyL(normalize(vec3(n.x,.18,n.z)+1e-3)); float k=n.y*.5+.5; vec3 bounce=vec3(.55,.24,.13)*uSun.y*1.9; return mix(bounce,mix(hz,up,sat(n.y)*.75+.1)*1.55,smoothstep(.0,.75,k)); }
vec3 strata(vec3 w){ // beds of sandstone: rust, orange, cream and dark varnish
  float y=w.y+.035*w.x+1.3*(vnoise(w.xz*.017)-.5)+.7*(vnoise(w.xz*.11)-.5); float a=vnoise(vec2(y*.155,1.7)), b=vnoise(vec2(y*.52,7.3)), c=vnoise(vec2(y*1.9,3.1));
  vec3 rust=vec3(.375,.105,.045), orange=vec3(.62,.235,.095), cream=vec3(.70,.40,.225); vec3 k=mix(rust,orange,smoothstep(.22,.70,a*.7+b*.3)); k=mix(k,cream,smoothstep(.70,.93,b*.75+c*.25)*.62); return k*(.80+.36*c); }
struct Sf{ vec3 al; vec3 n; float ro; float cv; };
Sf rockSurf(vec3 w, vec3 n, float dist){ if(uToon>.5) dist+=60.;
  vec3 bl=pw(abs(n),vec3(4.)); bl/=bl.x+bl.y+bl.z; float f=exp(-dist/520.), f2=exp(-dist/110.);
  vec3 a=texture(tRock,w.zy*.052).xyz*bl.x+texture(tRock,w.xy*.052+.3).xyz*bl.z+texture(tRock,w.xz*.045).xyz*bl.y; vec3 b=vec3(.5,.5,.5); 
  if(f2>.02) b=texture(tRock,w.zy*.23+.5).xyz*bl.x+texture(tRock,w.xy*.23).xyz*bl.z+texture(tRock,w.xz*.21).xyz*bl.y;
  vec2 g=(a.xy-.5)*2.1*mix(.25,1.,f)+(b.xy-.5)*1.5*f2; vec3 t=normalize(abs(n.y)<.92?cross(vec3(0,1,0),n):vec3(1,0,0)), q=cross(n,t);
  Sf s; s.n=normalize(n+t*g.x+q*g.y); s.cv=mix(.62,a.z,.75)*mix(1.,.55+.75*b.z,f2*.8); vec3 al=strata(w); float var=vnoise(w.xz*.045+w.y*.03); al*=.72+.55*var; float streak=vnoise(vec2((w.x+w.z)*.22,w.y*.018)); al=mix(al,al*vec3(.42,.36,.36),smoothstep(.60,.88,streak)*(1.-bl.y)*.75); al*=.45+.95*s.cv; al=mix(al,vec3(.56,.245,.125),smoothstep(.72,.93,n.y)*.65); s.al=al; s.ro=.9; return s; }
// drawn ground: broad flat patches of sand and clay with clean edges, then ripples, cracks and pebbles where you can see them
Sf soilToon(vec3 w, vec3 n, float dist){ Sf s; s.ro=.95; s.n=n; vec2 p=w.xz; vec4 a=texture(tDet,p/6.8), b=texture(tDet,p.yx/27.+.37), c=texture(tDet,p/104.+.11); float nr=exp(-dist/95.), m=vnoise(p*.0125)*.42+c.a*.40+b.a*.18, q=vnoise(p*.031+7.)*.5+c.a*.2+b.a*.3, w1=fwidth(m)*.8+.004, w2=fwidth(q)*.8+.004;
  float sd=smoothstep(.47-w1,.47+w1,m), hi=smoothstep(.585-w1,.585+w1,m), dk=smoothstep(.60-w2,.60+w2,q)*(1.-sd); vec3 al=mix(vec3(.505,.200,.092),vec3(.640,.318,.158),sd); al=mix(al,vec3(.715,.385,.205),hi); al=mix(al,vec3(.390,.138,.064),dk); al*=mix(1.,.90,(1.-smoothstep(.012,.02,abs(m-.47)))*nr);
  float rp=smoothstep(.56,.66,a.b)*sd*nr; al*=1.-.15*rp; float ck=(1.-smoothstep(.05,.11,a.r))*nr+(1.-smoothstep(.03,.07,b.r))*.8*exp(-dist/220.); ck=min(ck,1.)*(1.-sd); al*=1.-.50*ck; vec4 a1=texture(tDet,(p+vec2(-.871,.491)*.062)/6.8); float g0=a.g-(a.a-.42)*.55, g1=a1.g-(a1.a-.42)*.55, st=smoothstep(.10,.16,g0)*step(.02,a.g); al*=1.-.42*smoothstep(.10,.16,g1)*step(.02,a1.g)*(1.-st)*nr; float lt=smoothstep(-.17,-.09,g0-g1); vec3 pc=mix(vec3(.390,.185,.115),vec3(.590,.330,.200),lt); pc=mix(pc,vec3(.720,.470,.310),smoothstep(.50,.56,g0)*lt); al=mix(al,pc,st*nr); s.al=al; s.cv=1.; return s; }
// drawn cliffs, close up: beds of sandstone with a dark line under every ledge, light along its top, and joints running down
Sf cliffToon(vec3 w, vec3 n, float dist){ Sf s; s.ro=.9; s.cv=1.; float ax=abs(n.x), az=abs(n.z), k=smoothstep(.42,.58,ax/(ax+az+1e-4)); vec4 c=mix(texture(tDet,vec2(w.x,w.y*1.25)/12.+.5),texture(tDet,vec2(w.z,w.y*1.25)/12.),k); float al_=mix(w.x,w.z,k);
  float y=w.y+.035*w.x+2.4*(vnoise(w.xz*.021)-.5)+.55*(vnoise(w.xz*.17)-.5)+(c.a-.5)*.35, u=y/2.7; u+=.36*sin(u*2.1+1.3)+.12*sin(u*5.3); float id=floor(u), fr=u-id, h=hash12(vec2(id,3.7)), h2=hash12(vec2(id,9.1)), aa=fwidth(u)*1.1+.004, fd=1.-smoothstep(.10,.45,aa);
  vec3 al=mix(vec3(.415,.140,.066),vec3(.555,.215,.098),step(.26,h)); al=mix(al,vec3(.655,.300,.150),step(.58,h)); al=mix(al,vec3(.730,.420,.250),step(.86,h)); al*=.90+.20*smoothstep(.47-.02,.47+.02,vnoise(vec2(al_*.09+id*3.1,id*1.7)));
  float lw=.07+.09*h2*c.a, ln=(1.-smoothstep(lw-aa*.5,lw+aa*.5,fr))*fd, tp=smoothstep(.84-aa,.84+aa,fr)*fd; float jt=(1.-smoothstep(.045,.10,c.r))*exp(-dist/90.); float vs=smoothstep(.60,.64,vnoise(vec2(al_*.20,w.y*.022+3.)))*(1.-tp);
  al=mix(al,al*vec3(.62,.54,.58),vs*.62); al*=1.-.55*ln; al*=1.-.42*jt*(1.-ln); al*=1.+.20*tp; al*=mix(1.,.38,smoothstep(1.-aa,1.,fr)*.5*fd)*mix(1.,2.6,(1.-smoothstep(0.,aa,fr))*.5*fd); s.al=al; s.n=normalize(n+vec3(0.,mix(-.28,1.25,tp)-.35*ln,0.)*fd); return s; }
Sf soilSurf(vec3 w, vec3 n, float dist){ if(uToon>.5) return soilToon(w,n,dist);
  float f=exp(-dist/34.), f1=exp(-dist/150.); vec3 a=texture(tGravel,w.xz*.190).xyz, b=texture(tGravel,w.zx*.71+.2).xyz, c2=texture(tGravel,(w.xz+w.zx*vec2(.3,-.3))*.031+.4).xyz; vec2 g=(c2.xy-.5)*.9*mix(.4,1.,f1)+(a.xy-.5)*1.5*f1+(b.xy-.5)*1.7*f; Sf s; s.n=normalize(n+vec3(g.x,0.,g.y)); float z=mix(.5,a.z,.4+.6*f1)*.62+mix(.5,b.z,f)*.38; s.cv=clamp(.30+z*.95,0.,1.);
  float m=vnoise(w.xz*.011)*.55+vnoise(w.xz*.047+3.)*.3+vnoise(w.xz*.21)*.15; vec3 al=mix(vec3(.40,.130,.056),vec3(.64,.300,.150),smoothstep(.25,.75,m)); al=mix(al,vec3(.33,.105,.05),smoothstep(.56,.8,vnoise(w.xz*.024+9.))*.55); al*=.62+.72*s.cv; al=mix(al,al*vec3(.9,.98,1.08),smoothstep(.62,.8,a.z)*.5); s.al=al; s.ro=.95; return s; }
// where someone hit the ground: a bowl with a raised lip, and cracks running out of it
vec3 craters(vec3 w, inout vec3 n, inout Sf s){ vec3 e=vec3(0.); for(int i=0;i<8;i++){ if(uScar[i].w<=0.) continue; float R=uScar[i].z; vec2 q=w.xz-uScar[i].xy; float r=length(q)/R; if(r>2.1) continue; float a=atan(q.y,q.x), sd=fract(R*7.13+uScar[i].x*.37); r+=(vnoise(vec2(a*2.2+sd*40.,sd*9.))-.5)*.20+(vnoise(vec2(a*7.+sd*20.,3.))-.5)*.09; vec2 d=q/max(length(q),1e-3); float aa=fwidth(r)+.004, on=uScar[i].w;
    float wall=smoothstep(.30,.42,r)*(1.-smoothstep(.80,.86,r)), lip=smoothstep(.82,.88,r)*(1.-smoothstep(1.0,1.16,r)); n=normalize(n+vec3(-d.x,0.,-d.y)*wall*.95*on+vec3(d.x,0.,d.y)*lip*.65*on); s.n=n; s.al*=mix(1.,.70,(1.-smoothstep(.84-aa,.84+aa,r))*on); s.al*=1.+.22*lip*on;
    float N=11.+floor(sd*5.), u=a/6.2831853*N+(vnoise(vec2(r*4.+sd*30.,floor(a*1.7)))-.5)*.55, id=floor(u), h=hash12(vec2(id,floor(sd*91.))), ln=1.05+h*.95, wd=.15*max(1.-r/ln,0.)*(.5+h); float ck=smoothstep(wd+.02,wd-.02,abs(fract(u)-.5))*step(.005,wd)*smoothstep(.62,.80,r)*on; s.al*=1.-.72*ck; e+=uScarC[i].rgb*uScarC[i].a*(ck*2.4+(1.-smoothstep(.25,.75,r))*.9); } return e; }
vec3 scars(vec3 w, vec3 c, vec3 n, inout Sf s){ vec3 e=vec3(0.); for(int i=0;i<8;i++){ if(uScar[i].w<=0.) continue; vec2 q=w.xz-uScar[i].xy; float r=length(q)/uScar[i].z; if(r>2.4) continue; float a=atan(q.y,q.x); float ray=vnoise(vec2(a*7.,uScar[i].z)); float k=smoothstep(1.35+ray*.9,.35,r)*uScar[i].w; s.al=mix(s.al,s.al*vec3(.30,.24,.24)+.004,k*.85);
    float cr=abs(vnoise(vec2(a*5.+r*1.3,r*3.))-.5); float glow=smoothstep(.045,.0,cr)*smoothstep(1.5,.2,r)*uScarC[i].a; e+=uScarC[i].rgb*(glow*3.+smoothstep(.55,.0,r)*uScarC[i].a*.8); } return e; }
vec3 finish(vec3 c, vec3 rel){ c=aerial(c,rel); if(uCloudOver>.5){ vec4 cl=paint(cloudAt(tCloud,gl_FragCoord.xy/uRes),max((uCam.y-uSea)*1e-3,.002)); c=c*cl.a+cl.rgb; } return mix(c,c*uMood.rgb+uMood.rgb*.05,uMood.a); }
vec3 litSurf(Sf s, vec3 n0, vec3 rel, float sun, float ao){
  if(uToon>.5){ vec3 n=normalize(mix(n0,s.n,.55)); float nl=dot(n,uSun); float w=.03+fwidth(nl)*.6; float a=smoothstep(.10-w,.10+w,nl)*smoothstep(.40,.60,sun), b=smoothstep(.52-w,.52+w,nl)*smoothstep(.40,.60,sun); float l=dot(s.al,vec3(.3,.6,.1)); vec3 al=mix(vec3(l),s.al,1.16)*vec3(1.02,.84,.78); float cr=smoothstep(.30,.36,s.cv); vec3 sh=(al*vec3(.345,.330,.54)+l*vec3(.0,.052,.128))*mix(.55,1.,smoothstep(.2,.7,ao)); vec3 c=mix(sh,al*.96,a); c=mix(c,al*1.22,b*.8); c*=mix(.66,1.,cr); vec3 fl=min(fxLight(rel,n),vec3(4.)); return c*2.55*vec3(1.04,.98,.92)+al*fl*.8; }
  float nl=sat(dot(s.n,uSun))*smoothstep(-.05,.25,dot(n0,uSun)+.05); vec3 v=-normalize(rel); float ca=sat(.35+s.cv); vec3 c=s.al*(SUNC()*nl*sun/PI*1.0+ambient(s.n)*ao*ca*.42+fxLight(rel,s.n)); return c; }
`;
const HEAD = COMMON + ATMO + SKYREAD + FXLIGHT + CLOUDS + OCEAN;

export class World {
  constructor(gfx, sh = {}) { this.gfx = gfx; this.sh = sh; }
  // cracks, pebbles, wind ripples and soft noise in one repeating picture, drawn once by the graphics chip
  detail() {
    const t = new T.WebGLRenderTarget(512, 512, { type: T.UnsignedByteType, format: T.RGBAFormat, depthBuffer: false, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter, wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping, anisotropy: 4 });
    this.gfx.run(pass(COMMON + /* glsl */`in vec2 vUv; out vec4 o; vec2 h2(vec2 p,float f){ return hash22(mod(p,f)+17.); } float vn(vec2 p,float f){ p*=f; vec2 i=floor(p),q=fract(p); q=q*q*(3.-2.*q); return mix(mix(hash12(mod(i,f)),hash12(mod(i+vec2(1,0),f)),q.x),mix(hash12(mod(i+vec2(0,1),f)),hash12(mod(i+vec2(1,1),f)),q.x),q.y); } float fb(vec2 p,float f){ return vn(p,f)*.5+vn(p+.31,f*2.)*.27+vn(p+.57,f*4.)*.15+vn(p+.13,f*8.)*.08; }
      void main(){ vec2 p=vUv; vec2 wp=p+(vec2(vn(p,9.),vn(p+.4,9.))-.5)*.045; float F=6.; vec2 x=wp*F, i=floor(x), f=fract(x), mr=vec2(0.), mg=vec2(0.); float md=8.; for(int b=-1;b<=1;b++)for(int a=-1;a<=1;a++){ vec2 g=vec2(a,b), r=g+h2(i+g,F)-f; float d=dot(r,r); if(d<md){ md=d; mr=r; mg=g; } } md=8.; for(int b=-2;b<=2;b++)for(int a=-2;a<=2;a++){ vec2 g=mg+vec2(a,b), r=g+h2(i+g,F)-f; if(dot(mr-r,mr-r)>1e-5) md=min(md,dot(.5*(mr+r),normalize(r-mr))); }
        float P=15.; vec2 y=p*P, j=floor(y), k=fract(y); float pb=0.; for(int b=-1;b<=1;b++)for(int a=-1;a<=1;a++){ vec2 g=vec2(a,b), c=mod(j+g,P); float h=hash12(c+5.); if(h>.30) continue; vec2 r=(g+hash22(c+9.)*.6+.2-k); float an=hash12(c+3.)*6.28; r=mat2(cos(an),-sin(an),sin(an),cos(an))*r*vec2(1.,1.35); float R=.10+.24*hash12(c+1.)*hash12(c+2.)*2.; float d=dot(r,r)/(R*R); if(d<1.) pb=max(pb,sat(root(1.-d)*.75+(r.y/R)*.35+.05)); }
        float rp=sin((p.y*13.+(vn(p,4.)-.5)*1.5+(vn(p+.2,11.)-.5)*.30)*6.2831853)*.5+.5; o=vec4(sat(md*2.2),pb,rp,sat((fb(p,5.)-.5)*1.7+.5)); }`, {}), t);
    this.gfx.r.setRenderTarget(null); return t.texture;
  }
  async load() {
    const g = this.gfx.g; const [a, b, c, d, e] = await Promise.all([shadeUrl, rockUrl, gravelUrl, waterUrl, mapUrl].map(bmp));
    g.tWater.value = tex(d); const tRock = tex(b), tGravel = tex(c); this.gfx.bg.u.tMap.value = tex(e, { wrapS: T.ClampToEdgeWrapping, wrapT: T.ClampToEdgeWrapping, generateMipmaps: true });
    const hf = (arr, n) => { const h = new Uint16Array(arr.length); for (let i = 0; i < h.length; i++) h[i] = T.DataUtils.toHalfFloat(arr[i]); const t = new T.DataTexture(h, n, n, T.RedFormat, T.HalfFloatType); t.minFilter = t.magFilter = T.LinearFilter; t.needsUpdate = true; return t; };
    // slope and baked shade in one picture
    const cv = document.createElement('canvas'); cv.width = cv.height = GJ.n; const x = cv.getContext('2d', { willReadFrequently: true }); x.drawImage(a, 0, 0); const sh = x.getImageData(0, 0, GJ.n, GJ.n).data;
    const n = GJ.n, st = 2 * GJ.half / (n - 1), gn = new Uint8Array(n * n * 4); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const k = j * n + i, l = j * n + Math.max(i - 1, 0), r = j * n + Math.min(i + 1, n - 1), u = Math.max(j - 1, 0) * n + i, w = Math.min(j + 1, n - 1) * n + i; const gx = (NEAR[r] - NEAR[l]) / (2 * st), gz = (NEAR[w] - NEAR[u]) / (2 * st), q = 1 / Math.hypot(gx, 1, gz); gn[k * 4] = (-gx * q * .5 + .5) * 255; gn[k * 4 + 1] = (-gz * q * .5 + .5) * 255; gn[k * 4 + 2] = sh[k * 4]; gn[k * 4 + 3] = sh[k * 4 + 1]; }
    const tGN = new T.DataTexture(gn, n, n, T.RGBAFormat, T.UnsignedByteType); Object.assign(tGN, { minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter, generateMipmaps: true, needsUpdate: true, anisotropy: 4 });
    this.u = { ...g, tHN: { value: hf(NEAR, GJ.n) }, tHF: { value: hf(FAR, GJ.nf) }, tGN: { value: tGN }, tRock: { value: tRock }, tGravel: { value: tGravel }, ...this.sh, tDet: { value: this.detail() }, uScar: { value: Array.from({ length: 8 }, () => new T.Vector4()) }, uScarC: { value: Array.from({ length: 8 }, () => new T.Vector4()) } };
    for (const k of ['tHN', 'tHF', 'tGN', 'tDet']) this.gfx.bg.u[k] = this.u[k]; this.fixBg();
    this.ground(); this.rocks(); this.lake();
  }
  fixBg() { // the far surface: real coastline, banks, land colour and the sea
    const m = this.gfx.bg.m; m.fragmentShader = m.fragmentShader.replace('void main(){ vec3 d=normalize(vDir)', /* glsl */`
      ${HEIGHT}
      vec4 region(vec2 km){ return texture(tMap,km/2300.+.5); }
      vec3 surface(vec3 rel, vec3 d, float t, float hk){
        float ang=length(rel.xz)*1e-3/RG; vec2 w=rel.xz*(ang>1e-4?asin(min(ang,.9999))/ang:1.)+uCam.xz; vec2 km=w*1e-3; float dist=t*1000.;
        vec4 r=region(km); float e=(r.r-.5)*2.; float coastKm=sign(e)*e*e*80.; float m=max(abs(w.x),abs(w.y)); float near=1.-smoothstep(7000.,13500.,m); if(near>0.){ float h=heightAt(w); coastKm=mix(coastKm,(h-uSea)*.01,near); }
        float land=smoothstep(-.18,.18,coastKm+(vnoise(km*1.7)-.5)*.5); float bank=max(r.b*(1.-near),smoothstep(-2.6,0.,coastKm)*.75);
        vec3 c=vec3(0.); vec3 sunC=texture(tTrans,transUV(RG+.1,uSun.y)).rgb*SUNL, sky=skyL(vec3(0.,1.,0.));
        if(land<1.){ float dep=mix(900.,2.5,sat(bank*1.05)); c=seaShade(rel,d,dist,dep,0.); }
        if(land>0.){ float n1=vnoise(km*.35), n2=vnoise(km*1.9+3.), n3a=vnoise(km*7.3); float redl=exp(-length(km)/5.2); vec3 green=mix(vec3(.030,.062,.020),vec3(.095,.125,.045),n1*.6+n2*.4); green=mix(green,vec3(.20,.15,.08),smoothstep(.62,.9,n2)*.5); vec3 al=mix(green,vec3(.43,.165,.08),sat(redl*1.4)); al*=.72+.5*n3a; al=mix(al,al*vec3(.55,.75,.6),r.g*.6); float rel2=vnoise(km*1.1+vec2(.22,-.12))-vnoise(km*1.1); vec3 l=al*(sunC*uSun.y*(.8+rel2*1.6*(.3+r.g))/PI+sky*.45); c=mix(c,l,land); }
        // clouds seen from far above
        float cl=smoothstep(9.,15.,hk); if(cl>0.){ vec2 q=km; float glow=0.; float sw=1.; for(int i=0;i<4;i++){ if(uHole[i].z<=0.) continue; vec2 e2=q-uHole[i].xy; float rr=length(e2), R=uHole[i].z; sw*=smoothstep(R*.62,R*1.04,rr+(vnoise(e2/R*9.)-.5)*R*.16); float x=(rr-R*1.06)/(R*.16); glow+=0.; q+=e2/max(rr,.01)*exp(-x*x)*R*.10; }
          vec2 wq=q+vec2(vnoise(q*.0050)-.5,vnoise(q*.0050+7.)-.5)*150.+vec2(vnoise(q*.019)-.5,vnoise(q*.019+3.)-.5)*34.; float a=vnoise(wq*.0062+2.)*.62+vnoise(wq*.019)*.25+vnoise(wq*.055)*.13; float pk=t*1.1/uRes.y/max(-d.y,.14), kc=1.-smoothstep(.10,.34,pk), kd=1.-smoothstep(.030,.10,pk), kb=1.-smoothstep(.45,1.5,pk); vec4 na=texture(tN3,vec3(wq*.011,.3)); const mat2 RQ=mat2(.80,.60,-.60,.80); vec2 qw=q+(vec2(vnoise(q*.085),vnoise(q*.085+9.))-.5)*14.; float nb=mix(.47,texture(tN3,vec3(qw*.041,.6)).g*.55+texture(tN3,vec3(RQ*qw*.0273,.33)).g*.45,kb), nc=mix(.47,texture(tN3,vec3(q*.19,.2)).g,kc), nd=mix(.47,texture(tN3,vec3(q*.61,.8)).g,kd); float f=na.g*.44+nb*.30+nc*.17+nd*.09; float cd=smoothstep(.02,.44,(a-.60+uCover*.15)*1.9+(f-.60)*1.7); cd*=sw*mix(1.,.42,exp(-pw(length((km-vec2(28.,-26.))/vec2(150.,62.)),4.))); vec2 so=normalize(uSun.xz)*.9; float f2b=na.g*.44+mix(.47,texture(tN3,vec3((qw+so*3.)*.041,.6)).g*.55+texture(tN3,vec3(RQ*(qw+so*3.)*.0273,.33)).g*.45,kb)*.30+mix(.47,texture(tN3,vec3((q+so)*.19,.2)).g,kc)*.17+mix(.47,texture(tN3,vec3((q+so*.35)*.61,.8)).g,kd)*.09; float li=sat(.55+(f-f2b)*4.2); if(uToon>.5){ cd=smoothstep(.16,.42,cd)*.55+smoothstep(.42,.60,cd)*.45; li=mix(li,smoothstep(.42,.60,li),.65); } vec3 cc=sunC*uSun.y*(.055+.235*li)+sky*.42; c*=1.-.35*cd*cl; c=mix(c,cc,cd*cl*.96); 
          for(int i=0;i<4;i++){ if(uHole[i].z<=0.) continue; vec2 e2=km-uHole[i].xy; float rr=length(e2), R=uHole[i].z; float x=(rr-R*1.08)/(R*.13); c+=cc*exp(-x*x)*.55*uHoleP[i].x*cl; c+=uHoleC[i].rgb*uHoleC[i].a*(exp(-rr/(R*.30))*.9+exp(-x*x)*.05); } }
        return c; }
      void main(){ vec3 d=normalize(vDir)`); m.needsUpdate = true;
  }
  ground() {
    // nested squares, each twice as coarse as the one inside it
    const N = 56, mk = hole => { const p = [], idx = []; const v = (i, j) => (j + N / 2) * (N + 1) + i + N / 2; for (let j = -N / 2; j <= N / 2; j++) for (let i = -N / 2; i <= N / 2; i++) p.push(i, 0, j); for (let j = -N / 2; j < N / 2; j++) for (let i = -N / 2; i < N / 2; i++) { if (hole && i >= -N / 4 + 1 && i < N / 4 - 1 && j >= -N / 4 + 1 && j < N / 4 - 1) continue; const a = v(i, j), b = v(i + 1, j), c = v(i, j + 1), d = v(i + 1, j + 1); if ((i + j) & 1) idx.push(a, c, b, b, c, d); else idx.push(a, c, d, a, d, b); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(idx); return g; };
    const full = mk(false), ring = mk(true); this.lv = []; this.gm = new T.RawShaderMaterial({ glslVersion: T.GLSL3, uniforms: { ...this.u, uOff: { value: new T.Vector3() }, uS: { value: 1 } }, vertexShader: COMMON + HEIGHT + /* glsl */`
      in vec3 position; uniform mat4 projectionMatrix, viewMatrix; uniform vec3 uOff, uCam; uniform float uS, uSea, uTime; out vec3 vR; out float vH;
      void main(){ vec2 g=position.xz; float e=max(abs(g.x),abs(g.y))/${(N / 2).toFixed(1)}; float m=smoothstep(.72,.94,e); vec2 f=fract(g*.5)*2.; g-=f*m; vec2 rel=g*uS+uOff.xz; vec2 w=rel+uCam.xz; float h=heightAt(w); vH=h; float y=max(h,uSea);
        if(h<uSea+1.){ float d=length(rel); float a=exp(-d/260.); y+=a*(sin(w.x*.16+uTime*1.1+sin(w.y*.05))*.45+sin(w.y*.21-uTime*1.4)*.35); }
        vR=vec3(rel.x,y-uCam.y,rel.y); gl_Position=projectionMatrix*viewMatrix*vec4(vR,1.); }`, fragmentShader: HEAD + SHADOW + HEIGHT + SURF + /* glsl */`
      in vec3 vR; in float vH; out vec4 o; uniform float uLake;
      void main(){ vec3 w=vR+uCam; float dist=length(vR); vec2 q=w.xz; float mx=max(abs(q.x),abs(q.y)); vec3 n; float sun=1., ao=1.; float k=smoothstep(1000.,1180.,mx);
        vec4 t=texture(tGN,uvn(clamp(q,-HN,HN))); vec2 xy=t.xy*2.-1.; vec3 a=vec3(xy.x,root(max(0.,1.-dot(xy,xy))),xy.y); n=a; sun=t.z; ao=t.w; if(k>0.){ float e=2.*HF/NF; float hx=texture(tHF,uvf(q+vec2(e,0.))).r-texture(tHF,uvf(q-vec2(e,0.))).r, hz=texture(tHF,uvf(q+vec2(0.,e))).r-texture(tHF,uvf(q-vec2(0.,e))).r; vec3 b=normalize(vec3(-hx/(2.*e),1.,-hz/(2.*e))); n=normalize(mix(a,b,k)); sun=mix(sun,1.,k); ao=mix(ao,.95,k); }
        vec3 c; float h=heightAt(q); vec2 un=under(vR);
        if(h<uSea+.6&&w.y<uSea+1.7){ float dep=uSea-h; float fo=smoothstep(5.5,.2,dep+(vnoise(q*.12+uTime*.25)-.5)*5.); fo*=.35+.65*smoothstep(.35,.7,vnoise(q*.45-uTime*.5)); c=seaShade(vR,vR/dist,dist,max(dep,.05),fo); c*=mix(vec3(.50,.58,.74),vec3(1.),un.x*(.4+.6*un.y)); c+=fxLight(vR,vec3(0,1,0))*.06; }
        else { float sl=1.-n.y; Sf s=soilSurf(w,n,dist); float rk=smoothstep(.10,.30,sl+(s.cv-.5)*.10); if(rk>.01){ Sf r; float nk=uToon>.5?1.-smoothstep(120.,260.,dist):0.; if(nk<1.) r=rockSurf(w,n,dist); if(nk>0.){ Sf r2=cliffToon(w,n,dist); if(nk>=1.) r=r2; else { r.al=mix(r.al,r2.al,nk); r.n=normalize(mix(r.n,r2.n,nk)); r.cv=mix(r.cv,r2.cv,nk); } } s.al=mix(s.al,r.al,rk); s.n=normalize(mix(s.n,r.n,rk)); s.cv=mix(s.cv,r.cv,rk); }
          float far=length(q); float shore=1.-smoothstep(.15,2.6,h+(vnoise(q*.10)-.5)*1.2); if(far<150.){ vec3 mud=vec3(.50,.385,.30)*(.62+.6*s.cv); s.al=mix(s.al,mud,shore*.85); float wet=1.-smoothstep(-.02,.34,h+(vnoise(q*.7)-.5)*.16); s.al*=mix(1.,.42,wet); }
          float gr=smoothstep(3500.,9000.,far)*step(0.,-q.y+9000.); s.al=mix(s.al,mix(vec3(.040,.070,.022),vec3(.13,.13,.05),vnoise(q*.0021))*(.7+.6*s.cv),gr*.92);
          vec3 e; if(uToon>.5) e=craters(w,n,s); else e=scars(w,s.al,n,s); c=litSurf(s,n,vR,sun*un.x,ao)*un.y+e; }
        o=vec4(finish(c,vR),1.); }` });
    for (let i = 0; i < 9; i++) { const m = new T.Mesh(i ? ring : full, this.gm); m.frustumCulled = false; m.renderOrder = 20 + i; const s = 1.6 * 2 ** i; const o = new T.Vector3(); m.onBeforeRender = () => { this.gm.uniforms.uOff.value.copy(o); this.gm.uniforms.uS.value = s * this.gk; this.gm.uniformsNeedUpdate = true; }; this.lv.push({ m, s, o, full, ring }); this.gfx.scene.add(m); }
    this.gk = 1;
  }
  rocks() {
    const U8 = rocksBin, buf = U8.buffer.slice(U8.byteOffset, U8.byteOffset + U8.byteLength);
    this.rmat = () => new T.RawShaderMaterial({ glslVersion: T.GLSL3, uniforms: { ...this.u, uLo: { value: new T.Vector3() }, uHi: { value: new T.Vector3() }, uPos: { value: new T.Vector3() }, uRot: { value: new T.Vector2(1, 0) }, uSc: { value: 1 }, uBreak: { value: new T.Vector4(0, 1e5, 0, 0) } }, vertexShader: COMMON + /* glsl */`
      in vec3 position; in float ao, sunv; in vec2 nrm; uniform mat4 projectionMatrix, viewMatrix; uniform vec3 uLo,uHi,uPos,uCam; uniform vec2 uRot; uniform float uSc; out vec3 vR,vN,vW; out vec2 vA;
      void main(){ vec3 p=mix(uLo,uHi,position)*uSc; p=vec3(uRot.x*p.x+uRot.y*p.z,p.y,-uRot.y*p.x+uRot.x*p.z)+uPos; vec3 n=vec3(nrm.x,1.-abs(nrm.x)-abs(nrm.y),nrm.y); if(n.y<0.) n.xz=(1.-abs(n.zx))*vec2(n.x>=0.?1.:-1.,n.z>=0.?1.:-1.); n=normalize(n); vN=vec3(uRot.x*n.x+uRot.y*n.z,n.y,-uRot.y*n.x+uRot.x*n.z); vA=vec2(ao,sunv); vW=p; vR=p-uCam; gl_Position=projectionMatrix*viewMatrix*vec4(vR,1.); }`, fragmentShader: HEAD + SURF + /* glsl */`
      in vec3 vR,vN,vW; in vec2 vA; out vec4 o; uniform vec4 uBreak;
      void main(){ float cut=0.; if(uBreak.y<9e4){ float y=uBreak.y+(vnoise(vW.xz*.16)-.5)*9.+(vnoise(vW.xz*.7)-.5)*3.; if(vW.y>y) discard; cut=smoothstep(4.,0.,y-vW.y); } float dist=length(vR); vec3 n=normalize(vN); if(!gl_FrontFacing) n=-n; Sf s=rockSurf(vW,n,dist); if(uToon>.5){ float nk=1.-smoothstep(30.,85.,dist); if(nk>0.){ Sf r=cliffToon(vW,n,dist); s.al=mix(s.al,r.al,nk*.85); s.n=normalize(mix(s.n,r.n,nk*.7)); s.cv=mix(s.cv,1.,nk); } } if(cut>0.) s.al=mix(s.al,vec3(.60,.27,.14)*(.5+s.cv),cut*.7); float base=smoothstep(9.,0.,vW.y-uBreak.z); s.al=mix(s.al,vec3(.50,.20,.10)*(.5+.8*s.cv),base*.35); vec3 c=litSurf(s,n,vR,vA.y,vA.x*vA.x*.35+vA.x*.65); o=vec4(finish(c,vR),1.); }`, side: T.DoubleSide });
    this.rk = RJ.places.map((p, k) => { const e = RJ.meshes[p[0]], ib = new T.InterleavedBuffer(new Uint8Array(0), 12); void ib; const g = this.geo(e, buf); const gg = new T.BufferGeometry(); gg.index = g.index; for (const a in g.attributes) gg.setAttribute(a, g.attributes[a]); gg.setAttribute('sunv', new T.BufferAttribute(new Uint8Array(buf, p[6], e.v), 1, true));
      const mat = this.rmat(); mat.uniforms.uLo.value.set(...e.lo); mat.uniforms.uHi.value.set(...e.hi); mat.uniforms.uPos.value.set(p[1], p[2], p[3]); mat.uniforms.uRot.value.set(Math.cos(p[4]), Math.sin(p[4])); mat.uniforms.uSc.value = p[5]; mat.uniforms.uBreak.value.z = p[2]; const m = new T.Mesh(gg, mat); m.frustumCulled = false; m.renderOrder = 10; this.gfx.scene.add(m); return { m, mat, p, e, top: p[2] + e.hi[1] * p[5], r: Math.hypot(e.hi[0] - e.lo[0], e.hi[2] - e.lo[2]) * .5 * p[5] }; });
    this.rbuf = buf; this.stones(buf);
  }
  stones(buf) {
    let r = 11; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647; const list = [[], [], []]; for (let i = 0; i < 620; i++) { const a = rnd() * 6.283, d = 84 + Math.pow(rnd(), 1.6) * 420, x = Math.cos(a) * d, z = Math.sin(a) * d, h = groundAt(x, z); if (h < .2 || h > 60) continue; const near = Math.min(...PLACES.map(p => Math.hypot(p[1] - x, p[3] - z))); const s = Math.pow(rnd(), 4) * (near < 70 ? .62 : .26) + .035; list[i % 3].push([x, h - s * 1.1, z, s, rnd() * 6.283, rnd()]); }
    this.st = list.map((l, k) => { const e = RJ.meshes[5 + k], g0 = this.geo(e, buf), g = new T.InstancedBufferGeometry(); g.index = g0.index; for (const a in g0.attributes) g.setAttribute(a, g0.attributes[a]); const A = new Float32Array(l.length * 4), B = new Float32Array(l.length * 2); l.forEach((q, i) => { A.set([q[0], q[1], q[2], q[3]], i * 4); B.set([q[4], q[5]], i * 2); }); g.setAttribute('iA', new T.InstancedBufferAttribute(A, 4)); g.setAttribute('iB', new T.InstancedBufferAttribute(B, 2)); g.instanceCount = l.length;
      const m = new T.Mesh(g, new T.RawShaderMaterial({ glslVersion: T.GLSL3, uniforms: { ...this.u, uLo: { value: new T.Vector3(...e.lo) }, uHi: { value: new T.Vector3(...e.hi) } }, vertexShader: COMMON + STONEV, fragmentShader: HEAD + SURF + `in vec3 vR,vN,vW; in vec2 vA; out vec4 o; void main(){ float dist=length(vR); vec3 n=normalize(vN); Sf s=rockSurf(vW*2.2,n,dist); s.al*=.7+.6*vA.y; vec3 c=litSurf(s,n,vR,1.,vA.x); o=vec4(finish(c,vR),1.); }` })); m.frustumCulled = false; m.renderOrder = 12; this.gfx.scene.add(m); return m; });
  }
  geo(e, buf) { this.gc ??= {}; if (this.gc[e.n]) return this.gc[e.n]; const g = new T.BufferGeometry(); const I = new T.InterleavedBuffer(new Uint16Array(buf, e.o, e.v * 6), 6), B = new T.InterleavedBuffer(new Uint8Array(buf, e.o, e.v * 12), 12), S = new T.InterleavedBuffer(new Int8Array(buf, e.o, e.v * 12), 12); g.setAttribute('position', new T.InterleavedBufferAttribute(I, 3, 0, true)); g.setAttribute('ao', new T.InterleavedBufferAttribute(B, 1, 6, true)); g.setAttribute('nrm', new T.InterleavedBufferAttribute(S, 2, 8, true)); g.setIndex(new T.BufferAttribute(new Uint16Array(buf, e.i, e.t * 3), 1)); return this.gc[e.n] = g; }
  lake() {
    const g = new T.CircleGeometry(104, 96); g.rotateX(-Math.PI / 2); const N = 40, p = [], idx = []; for (let r = 0; r <= N; r++) for (let a = 0; a < 96; a++) { const q = 104 * Math.pow(r / N, 1.0), t = a / 96 * Math.PI * 2; p.push(Math.cos(t) * q, 0, Math.sin(t) * q); } for (let r = 0; r < N; r++) for (let a = 0; a < 96; a++) { const b = (a + 1) % 96, i = r * 96 + a, j = r * 96 + b, k = i + 96, l = j + 96; idx.push(i, k, j, j, k, l); idx.length; }
    const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(p, 3)); G.setIndex(idx.map((v, i) => i % 3 === 1 ? idx[i + 1] : i % 3 === 2 ? idx[i - 1] : v));
    this.refl = new T.WebGLRenderTarget(8, 8, { type: T.HalfFloatType, format: T.RGBAFormat, minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: true, generateMipmaps: false });
    this.lk = { uBlast: { value: new T.Vector4(0, 0, -99, 0) }, uRip: { value: Array.from({ length: 10 }, () => new T.Vector4(0, 0, -99, 0)) }, tRefl: { value: this.refl.texture }, uReflOn: { value: 0 } };
    const m = this.lakeM = new T.Mesh(G, new T.RawShaderMaterial({ glslVersion: T.GLSL3, transparent: false, uniforms: { ...this.u, ...this.lk }, vertexShader: COMMON + 'uniform float uTime;\n' + LAKEV + /* glsl */`
      in vec3 position; uniform mat4 projectionMatrix, viewMatrix; uniform vec3 uCam; out vec3 vR; out float vY;
      void main(){ vec3 p=position; vY=lakeY(p.xz); p.y=vY; vR=p-uCam; gl_Position=projectionMatrix*viewMatrix*vec4(vR,1.); }`, fragmentShader: HEAD + SHADOW + HEIGHT + SURF + LAKEV + /* glsl */`
      in vec3 vR; in float vY; out vec4 o; uniform sampler2D tRefl; uniform float uReflOn;
      void main(){ vec3 w=vR+uCam; float dist=length(vR); float h=heightAt(w.xz); float dep=w.y-h; if(dep<0.) discard; vec3 d=vR/dist;
        float e=.35; float a=lakeY(w.xz), bx=lakeY(w.xz+vec2(e,0.)), bz=lakeY(w.xz+vec2(0.,e)); vec2 g=-vec2(bx-a,bz-a)/e; float f=exp(-dist/70.), f2=exp(-dist/260.); vec2 s1=wtx(w.xz/5.3+uTime*vec2(.020,.012)).xy-.5, s2=wtx(w.xz/23.-uTime*vec2(.007,.011)).yx-.5; float calm=mix(.030,.16,uBlast.w); g+=s1*calm*1.7*f+s2*calm*1.1*f2; vec3 n=normalize(vec3(g.x,1.,g.y)); float nv=max(dot(n,-d),.02); float F=.03+.97*pw(1.-nv,5.); 
        vec3 r=reflect(d,n); r.y=max(r.y,.02); vec3 rf=skyL(normalize(r)); if(uReflOn>.5){ vec2 uv=gl_FragCoord.xy/uRes; uv.y=1.-uv.y; uv.x+=n.x*.35*(.35+1./(1.+dist*.02)); uv.y=clamp(uv.y+abs(n.z)*.10-n.z*.18,.002,.998); vec4 q=texture(tRefl,vec2(uv.x,uv.y)); rf=mix(rf,q.rgb,sat(q.a)); }
        vec3 bed=vec3(.24,.105,.060)*(.6+.8*texture(tGravel,w.xz*.12+n.xz*.15).z); vec3 lit=SUNC()*uSun.y/PI*.85+ambient(vec3(0,1,0))*.42; vec3 T=exp(-dep*vec3(1.05,.62,.55)*1.35/max(-d.y,.18)); vec3 body=bed*lit*T+vec3(.060,.085,.092)*lit*(1.-T); if(uToon>.5){ float dn=smoothstep(.22,.80,-d.y); vec4 q1=texture(tDet,(w.xz+s2*3.)/38.+uTime*.0016), q2=texture(tDet,(w.zx-s2*2.)/15.-uTime*.0030); float ln=(1.-smoothstep(.02,.06,q1.r))*.75+(1.-smoothstep(.02,.07,q2.r))*.40*exp(-dist/60.); vec3 tb=mix(vec3(.055,.205,.300),vec3(.030,.110,.205),smoothstep(.4,5.,dep)); tb+=vec3(.05,.11,.13)*smoothstep(.45,.60,q1.a)*.55; body=mix(body,(tb+vec3(.16,.26,.28)*ln)*2.0,dn); }
        vec3 c=mix(body,rf,F); { vec2 un=under(vR); c*=mix(vec3(.46,.54,.72),vec3(1.),un.x*(.35+.65*un.y)); }
        vec3 hv=normalize(uSun-d); float nh=max(dot(n,hv),0.); if(uToon>.5) c=mix(c,vec3(2.7,2.45,1.95),smoothstep(.9958,.9972,nh+(s1.x+s2.y)*.004)*(.35+.65*sat(F*6.))); else c+=SUNC()*pw(nh,1400.)*9.*F*4.; c+=min(fxLight(vR,n)*.05,vec3(mix(9.,.42,uToon)));
        // the punch that empties the lake: white water combed outward
        float R=length(w.xz-uBlast.xy); vec2 bq=w.xz-uBlast.xy; float an=atan(bq.y,bq.x); float bt=uTime-uBlast.z; float bw=uBlast.w; if(bw>.002){ float pull=R*.085-bt*3.4; float px=R*uRes.y/(dist*1.2); float d2=smoothstep(1.5,5.,px/61.), d3=smoothstep(1.5,5.,px/131.); float st=vnoise(vec2(an*22.,pull))*.5+mix(.5,vnoise(vec2(an*61.,pull*2.3)),d2)*.32+mix(.5,vnoise(vec2(an*131.,pull*4.7)),d3)*.18; st=mix(st,st+.12,smoothstep(16.,2.,R)); float fo=smoothstep(.36,.70,st+.16*bw+(.10-R*.0012))*bw*mix(1.,.8,uToon*(1.-bw)); float reach=smoothstep(0.,-12.,R-bt*95.); fo*=reach; vec3 wh=vec3(.80,.81,.82)*(SUNC()*uSun.y/PI*.95+ambient(vec3(0,1,0))*.46); c=mix(c,wh*(.62+.55*st),fo*.93); }
        for(int i=0;i<10;i++){ float t=uTime-uRip[i].z; if(t<0.||t>4.||uRip[i].w<=0.) continue; float q=length(w.xz-uRip[i].xy); if(uToon>.5&&i>3){ float k=uRip[i].w; float lf=.5+.9*k; if(t>lf||q>3.) continue; float u=t/lf, r1=.10+(.45+1.9*k)*(1.-(1.-u)*(1.-u)), wd=(.016+.06*k)*(1.-u), aa=.012+dist*.0011; float br=smoothstep(.30,.42,vnoise(vec2(atan(w.z-uRip[i].y,w.x-uRip[i].x)*1.6+float(i)*3.,t*2.))+.45*(1.-u)); float ln=smoothstep(wd+aa,wd,abs(q-r1))+.55*smoothstep(wd*.6+aa,wd*.6,abs(q-r1*.58)); c=mix(c,vec3(1.9,2.1,2.25),sat(ln)*br*(1.-u)*(.40+.9*k)*exp(-dist*.012)); continue; } float ed=q-t*(7.+uRip[i].w*5.); float fo=exp(-ed*ed*.20)*exp(-t*1.3)*uRip[i].w; if(uToon>.5){ float wd=min(.05+.34*uRip[i].w*exp(-t*1.5),.16+.22*t*(7.+uRip[i].w*5.)); float br=smoothstep(.30,.36,vnoise(vec2(atan(w.z-uRip[i].y,w.x-uRip[i].x)*3.,t*1.5+float(i)))+.25*exp(-t)); float ln=smoothstep(wd+.12,wd,abs(ed))+.7*smoothstep(wd*.6+.12,wd*.6,abs(ed+min(2.2+uRip[i].w,t*6.))); c=mix(c,vec3(2.0,2.2,2.35),sat(ln*br)*exp(-t*1.3)*.85*smoothstep(0.,.06,t)); } else c=mix(c,vec3(.8)*lit*2.2,sat(fo*smoothstep(.3,.7,vnoise(w.xz*1.7))*1.2)); }
        float sh=smoothstep(.0,.10,dep); c=mix(vec3(.24,.105,.060)*lit*.9,c,sh); o=vec4(finish(c,vR),1.); }` })); m.frustumCulled = false; m.renderOrder = 15; this.gfx.scene.add(m);
  }
  update(t) {
    const c = this.gfx.camW, alt = c.y - Math.max(groundAt(c.x, c.z), SEA); const lo = Math.max(0, Math.min(3, Math.floor(Math.log2(Math.max(alt, 1) / 90)))); this.gk = 1;
    for (let i = 0; i < this.lv.length; i++) { const L = this.lv[i], s2 = L.s * 2; L.o.set(Math.round(c.x / s2) * s2 - c.x, 0, Math.round(c.z / s2) * s2 - c.z); L.m.visible = i >= lo && c.y - SEA < 16000; L.m.geometry = i === lo ? L.full : L.ring; }
    this.lakeM.visible = c.y < 3000;
  }
  reflect() {                                            // a small mirrored picture of the canyon for the lake
    const G = this.gfx, c = G.camW; const on = c.y > 0.2 && c.y < 260 && Math.hypot(c.x, c.z) < 420 && G.q.reflect; this.lk.uReflOn.value = on ? 1 : 0; if (!on) return;
    const w = Math.round(G.w * G.q.reflect), h = Math.round(G.h * G.q.reflect); if (this.refl.width !== w || this.refl.height !== h) this.refl.setSize(w, h);
    const cam = G.cam, m = this.rc ??= new T.PerspectiveCamera(); m.fov = cam.fov; m.aspect = cam.aspect; m.near = cam.near; m.far = cam.far; const f = new T.Vector3(0, 0, -1).applyQuaternion(cam.quaternion), u = new T.Vector3(0, 1, 0).applyQuaternion(cam.quaternion); f.y *= -1; u.y *= -1; m.up.copy(u).negate(); m.position.set(0, 0, 0); 
    // mirrored view: flip up again so the picture is the right way round, the shader reads it upside down
    m.up.set(-u.x, -u.y, -u.z); m.lookAt(f); m.updateProjectionMatrix(); { const P = m.projectionMatrix.elements, C = cam.projectionMatrix.elements; P[8] = C[8]; P[9] = -C[9]; m.projectionMatrixInverse.copy(m.projectionMatrix).invert(); } m.updateMatrixWorld(true); const cy = c.y; const g = G.g; g.uCam.value.y = -cy; c.y = -cy; const vis = []; for (const L of this.lv) { vis.push(L.m.visible); L.m.visible = false; } const lv = this.lakeM.visible, bv = G.bg.mesh.visible; this.lakeM.visible = false; G.bg.mesh.visible = false; const over = g.uCloudOver.value; g.uCloudOver.value = 0; const far = []; if (this.hideInMirror) for (const o of this.hideInMirror) { far.push(o.visible); o.visible = false; }
    this.mirror?.(-1); G.r.setRenderTarget(this.refl); G.r.setClearColor(0, 0); G.r.clear(true, true, false); G.r.render(G.scene, m); this.mirror?.(1);
    c.y = cy; g.uCam.value.y = cy; g.uCloudOver.value = over; this.lv.forEach((L, i) => L.m.visible = vis[i]); this.lakeM.visible = lv; G.bg.mesh.visible = bv; if (this.hideInMirror) this.hideInMirror.forEach((o, i) => o.visible = far[i]);
  }
}
const STONEV = /* glsl */`in vec3 position; in float ao; in vec2 nrm; in vec4 iA; in vec2 iB; uniform mat4 projectionMatrix, viewMatrix; uniform vec3 uLo,uHi,uCam; out vec3 vR,vN,vW; out vec2 vA;
void main(){ float c=cos(iB.x), s=sin(iB.x); vec3 p=mix(uLo,uHi,position)*iA.w; p=vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z)+iA.xyz; vec3 n=vec3(nrm.x,1.-abs(nrm.x)-abs(nrm.y),nrm.y); if(n.y<0.) n.xz=(1.-abs(n.zx))*vec2(n.x>=0.?1.:-1.,n.z>=0.?1.:-1.); n=normalize(n); vN=vec3(c*n.x+s*n.z,n.y,-s*n.x+c*n.z); vA=vec2(ao,iB.y); vW=p; vR=p-uCam; gl_Position=projectionMatrix*viewMatrix*vec4(vR,1.); }`;
const LAKEV = /* glsl */`uniform vec4 uBlast, uRip[10];
float lakeY(vec2 p){ float y=0.; for(int i=0;i<4;i++){ float t=uTime-uRip[i].z; if(t<0.||t>5.||uRip[i].w<=0.) continue; float r=length(p-uRip[i].xy), x=r-t*9.; y+=uRip[i].w*.55*cos(x*.9)*exp(-x*x*.012)*exp(-t*1.1)/(1.+r*.05); }
  float t=uTime-uBlast.z; if(uBlast.w>.002){ float r=length(p-uBlast.xy); y-=1.75*uBlast.w*smoothstep(t*95.+4.,t*95.-22.,r); } return y; }`;
