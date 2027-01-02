import { bmp } from './img.js';
import * as T from 'three';
import { See, Herd } from './see.js'; import { COMMON, ATMO, SKYREAD, FXLIGHT, SHADOW, raw } from './glsl.js';
import { CLOUDS, OCEAN, pass } from './gfx.js'; import { FALL } from './fall.js';
import groundBin from '../assets/ground.bin'; import GJ from '../assets/ground.json'; export { GJ };
import rocksBin from '../assets/rocks.bin'; import RJ from '../assets/rocks.json';
import shadeUrl from '../assets/shade.webp'; import rockUrl from '../assets/rock.webp'; import waterUrl from '../assets/water.webp'; import mapUrl from '../assets/map.webp';

export const SEA = GJ.sea;
const tex = (bmp, o = {}) => { const t = new T.Texture(bmp); Object.assign(t, { wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping, colorSpace: T.NoColorSpace, flipY: false, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter, anisotropy: 4, needsUpdate: true }, o); return t; };

// ------------------------------------------------------------------ heights, shared with the fighting engine
const un = (b, o, n, lo, hi) => { const N = n * n, a = new Float32Array(N); let row = 0; for (let j = 0; j < n; j++) { let v = 0; for (let i = 0; i < n; i++) { const k = j * n + i; let d = b[o + k] | b[o + N + k] << 8; d = d << 16 >> 16; if (i === 0) { row = (row + d) & 65535; v = row; } else v = (v + d) & 65535; a[k] = lo + v / 65535 * (hi - lo); } } return a; };
export const NEAR = un(groundBin, 0, GJ.n, GJ.lo, GJ.hi), FAR = un(groundBin, GJ.n * GJ.n * 2, GJ.nf, GJ.flo, GJ.fhi);
const smp = (a, n, half, x, z) => { let u = (x / half * .5 + .5) * (n - 1), v = (z / half * .5 + .5) * (n - 1); u = Math.min(Math.max(u, 0), n - 1.001); v = Math.min(Math.max(v, 0), n - 1.001); const i = u | 0, j = v | 0, f = u - i, g = v - j, k = j * n + i; return (a[k] * (1 - f) + a[k + 1] * f) * (1 - g) + (a[k + n] * (1 - f) + a[k + n + 1] * f) * g; };
const baseAt = (x, z) => { const m = Math.max(Math.abs(x), Math.abs(z)); if (m < 1150) return smp(NEAR, GJ.n, GJ.half, x, z); return smp(FAR, GJ.nf, GJ.hf, x, z); };
// once the engine is running it's the one that knows how the ground stands: it's the only one keeping count of the holes
let live = null, stand = null; export const setGround = (g, f) => { live = g; stand = f; }; export const groundAt = (x, z) => live ? live(x, z) : baseAt(x, z), floorAt = (x, z) => stand ? stand(x, z) : Math.max(baseAt(x, z), SEA);
export const PLACES = RJ.places, SHAPES = RJ.meshes;

// ------------------------------------------------------------------ surface colours and light
export const HEIGHT = /* glsl */`
uniform sampler2D tHN, tHF, tGN, tD;
const float HN=${GJ.half.toFixed(1)}, HF=${GJ.hf.toFixed(1)}, NN=${GJ.n.toFixed(1)}, NF=${GJ.nf.toFixed(1)};
vec2 uvn(vec2 w){ return ((w/HN*.5+.5)*(NN-1.)+.5)/NN; } vec2 uvf(vec2 w){ return ((w/HF*.5+.5)*(NF-1.)+.5)/NF; }
float baseAt(vec2 w){ float m=max(abs(w.x),abs(w.y)); float k=smoothstep(1000.,1180.,m); float a=k<1.?textureLod(tHN,uvn(w),0.).r:0., b=k>0.?textureLod(tHF,uvf(w),0.).r:0.; return mix(a,b,k); }
// what the fight has done to it: how far down it has been dug, or heaped up
vec2 uvd(vec2 w){ return w/1024.+.5; } float dugL(vec2 w, float l){ return max(abs(w.x),abs(w.y))<511.?textureLod(tD,uvd(w),l).r:0.; }
float heightAt(vec2 w){ return baseAt(w)+dugL(w,0.); }
`;
export const SURF = /* glsl */`
#ifndef TOON_U
#define TOON_U
uniform float uToon;
#endif
uniform sampler2D tRock; uniform vec4 uMood; uniform sampler2D tCloud; uniform vec2 uRes; uniform float uCloudOver; uniform vec4 uScar[8]; uniform vec4 uScarC[8]; uniform vec4 uScarN[8]; uniform sampler2D tS;
// is the sun on it? r: counting everything that throws a shadow, for the ground. g: only the walls, for the rocks themselves
float litGnd(vec3 w, float e){ if(max(abs(w.x),abs(w.z))>318.) return 1.; return 1.-smoothstep(-e,e,texture(tS,w.xz/640.+.5).r-w.y); } float litRock(vec3 w, float e){ if(max(abs(w.x),abs(w.z))>318.) return 1.; return 1.-smoothstep(-e,e,texture(tS,w.xz/640.+.5).g-w.y); }
#ifndef DET_U
#define DET_U
uniform sampler2D tDet;
#endif
vec3 strata(vec3 w){ // beds of sandstone: rust, orange, cream and dark varnish
  float y=w.y+.035*w.x+1.3*(vnoise(w.xz*.017)-.5)+.7*(vnoise(w.xz*.11)-.5); float a=vnoise(vec2(y*.155,1.7)), b=vnoise(vec2(y*.52,7.3)), c=vnoise(vec2(y*1.9,3.1));
  vec3 rust=vec3(.375,.105,.045), orange=vec3(.62,.235,.095), cream=vec3(.70,.40,.225); vec3 k=mix(rust,orange,smoothstep(.22,.70,a*.7+b*.3)); k=mix(k,cream,smoothstep(.70,.93,b*.75+c*.25)*.62); return k*(.80+.36*c); }
struct Sf{ vec3 al; vec3 n; float ro; float cv; };
Sf rockSurf(vec3 w, vec3 n, float dist){ float f=exp(-(dist+60.)/520.), kx=smoothstep(.36,.64,abs(n.x)/(abs(n.x)+abs(n.z)+1e-4)); vec3 a=mix(texture(tRock,w.xy*.052+.3).xyz,texture(tRock,w.zy*.052).xyz,kx);
  vec2 g=(a.xy-.5)*2.3*mix(.25,1.,f); vec3 t=abs(n.y)<.92?normalize(vec3(n.z,0.,-n.x)):vec3(0.,0.,1.), q=cross(n,t);
  Sf s; s.n=normalize(n+t*g.x+q*g.y); s.cv=mix(.62,a.z,.75); vec3 al=strata(w); al*=.72+.55*vnoise(w.xz*.045+w.y*.03); al=mix(al,al*vec3(.42,.36,.36),smoothstep(.60,.88,vnoise(vec2((w.x+w.z)*.22,w.y*.018)))*(1.-n.y*n.y)*.75); al*=.45+.95*s.cv; al=mix(al,vec3(.56,.245,.125),smoothstep(.72,.93,n.y)*.65); s.al=al; s.ro=.9; return s; }
// drawn ground: broad flat patches of sand and clay with clean edges, then ripples, cracks and pebbles where you can see them. gFresh: how far it has been churned up, which takes the ripples with it
float gFresh=0., gSand=1.;
Sf soilToon(vec3 w, vec3 n, float dist){ Sf s; s.ro=.95; s.n=n; vec2 p=w.xz; vec4 a=texture(tDet,p/6.8), b=texture(tDet,p.yx/27.+.37), c=texture(tDet,p/104.+.11); float nr=exp(-dist/95.), m=vnoise(p*.0125)*.42+c.a*.40+b.a*.18, q=vnoise(p*.031+7.)*.5+c.a*.2+b.a*.3, w1=fwidth(m)*.8+.004, w2=fwidth(q)*.8+.004;
  float sd=smoothstep(.47-w1,.47+w1,m), hi=smoothstep(.585-w1,.585+w1,m), dk=smoothstep(.60-w2,.60+w2,q)*(1.-sd); vec3 al=mix(vec3(.505,.200,.092),vec3(.640,.318,.158),sd); al=mix(al,vec3(.715,.385,.205),hi); al=mix(al,vec3(.390,.138,.064),dk); al*=mix(1.,.90,(1.-smoothstep(.012,.02,abs(m-.47)))*nr);
  gSand=max(sd,dk*.4); float rp=smoothstep(.56,.66,a.b)*sd*nr*(1.-gFresh); al*=1.-.15*rp; float ck=(1.-smoothstep(.05,.11,a.r))*nr+(1.-smoothstep(.03,.07,b.r))*.8*exp(-dist/220.); ck=min(ck,1.)*(1.-sd); al*=1.-.50*ck; if(dist<170.){ vec4 a1=textureLod(tDet,(p+vec2(-.871,.491)*.062)/6.8,max(0.,log2(length(fwidth(p))*53.))); float g0=a.g-(a.a-.42)*.55, g1=a1.g-(a1.a-.42)*.55, st=smoothstep(.10,.16,g0)*step(.02,a.g)*step(gFresh,.45), nr2=nr*smoothstep(170.,130.,dist); al*=1.-.42*smoothstep(.10,.16,g1)*step(.02,a1.g)*(1.-st)*nr2; float lt=smoothstep(-.17,-.09,g0-g1); vec3 pc=mix(vec3(.390,.185,.115),vec3(.590,.330,.200),lt); pc=mix(pc,vec3(.720,.470,.310),smoothstep(.50,.56,g0)*lt); al=mix(al,pc,st*nr2); } s.al=al; s.cv=1.; return s; }
// drawn cliffs, close up: beds of sandstone with a dark line under every ledge, light along its top, and joints running down
Sf cliffToon(vec3 w, vec3 n, float dist){ Sf s; s.ro=.9; s.cv=1.; float ax=abs(n.x), az=abs(n.z), k=smoothstep(.42,.58,ax/(ax+az+1e-4)); vec4 c=mix(texture(tDet,vec2(w.x,w.y*1.25)/12.+.5),texture(tDet,vec2(w.z,w.y*1.25)/12.),k); float al_=mix(w.x,w.z,k);
  float y=w.y+.035*w.x+2.4*(vnoise(w.xz*.021)-.5)+.55*(vnoise(w.xz*.17)-.5)+(c.a-.5)*.35, u=y/2.7; u+=.36*sin(u*2.1+1.3)+.12*sin(u*5.3); float id=floor(u), fr=u-id, h=hash12(vec2(id,3.7)), h2=hash12(vec2(id,9.1)), aa=fwidth(u)*1.1+.004, fd=1.-smoothstep(.10,.45,aa);
  vec3 al=mix(vec3(.415,.140,.066),vec3(.555,.215,.098),step(.26,h)); al=mix(al,vec3(.655,.300,.150),step(.58,h)); al=mix(al,vec3(.730,.420,.250),step(.86,h)); al*=.90+.20*smoothstep(.47-.02,.47+.02,vnoise(vec2(al_*.09+id*3.1,id*1.7)));
  float lw=.07+.09*h2*c.a, ln=(1.-smoothstep(lw-aa*.5,lw+aa*.5,fr))*fd, tp=smoothstep(.84-aa,.84+aa,fr)*fd; float jt=(1.-smoothstep(.045,.10,c.r))*exp(-dist/90.); float vs=smoothstep(.60,.64,vnoise(vec2(al_*.20,w.y*.022+3.)))*(1.-tp);
  al=mix(al,al*vec3(.62,.54,.58),vs*.62); al*=1.-.55*ln; al*=1.-.42*jt*(1.-ln); al*=1.+.20*tp; al*=mix(1.,.38,smoothstep(1.-aa,1.,fr)*.5*fd)*mix(1.,2.6,(1.-smoothstep(0.,aa,fr))*.5*fd); s.al=al; s.n=normalize(n+vec3(0.,mix(-.28,1.25,tp)-.35*ln,0.)*fd); return s; }
// stone, whatever stands: the close look or the far look, and both only in the stretch where one turns into the other
Sf stone(vec3 w, vec3 n, float dist, float a, float b){ float k=1.-smoothstep(a,b,dist); if(k>=1.) return cliffToon(w,n,dist); Sf s=rockSurf(w,n,dist); if(k>0.){ Sf r=cliffToon(w,n,dist); s.al=mix(s.al,r.al,k); s.n=normalize(mix(s.n,r.n,k)); s.cv=mix(s.cv,1.,k); } return s; }
// where someone hit the ground: a bowl with a raised lip, and cracks running out of it
vec3 craters(vec3 w, inout vec3 n, inout Sf s){ vec3 e=vec3(0.); for(int i=0;i<8;i++){ if(uScar[i].w<=0.) continue; float R=uScar[i].z; vec3 Q=uScarN[i].xyz, q3=w-vec3(uScar[i].x,uScarN[i].w,uScar[i].y); bool fl=Q.y>.9; if(!fl&&abs(dot(q3,Q))>R*1.4) continue; vec3 T1=fl?vec3(1.,0.,0.):normalize(vec3(Q.z,0.,-Q.x)), T2=fl?vec3(0.,0.,1.):cross(Q,T1); vec2 q=vec2(dot(q3,T1),dot(q3,T2)); float r=length(q)/R; if(r>2.1) continue; float a=atan(q.y,q.x), sd=fract(R*7.13+uScar[i].x*.37); r+=(vnoise(vec2(a*2.2+sd*40.,sd*9.))-.5)*.20+(vnoise(vec2(a*7.+sd*20.,3.))-.5)*.09; vec2 d=q/max(length(q),1e-3); float aa=fwidth(r)+.004, on=uScar[i].w;
    float dent=on>.75?1.:0., wall=smoothstep(.30,.42,r)*(1.-smoothstep(.80,.86,r))*dent, lip=smoothstep(.82,.88,r)*(1.-smoothstep(1.0,1.16,r))*dent; if(dent<.5) on*=1.6; n=normalize(n+(T1*d.x+T2*d.y)*(lip*.65-wall*.95)*on); s.n=n; s.al*=mix(1.,.70,(1.-smoothstep(.84-aa,.84+aa,r))*on*dent); s.al*=1.+.22*lip*on;
    float N=11.+floor(sd*5.), u=a/6.2831853*N+(vnoise(vec2(r*4.+sd*30.,floor(a*1.7)))-.5)*.55, id=floor(u), h=hash12(vec2(id,floor(sd*91.))), ln=1.05+h*.95, wd=.15*max(1.-r/ln,0.)*(.5+h); float ck=smoothstep(wd+.02,wd-.02,abs(fract(u)-.5))*step(.005,wd)*smoothstep(.62,.80,r)*on; s.al*=1.-.72*ck; e+=uScarC[i].rgb*uScarC[i].a*(ck*2.4+(1.-smoothstep(.25,.75,r))*.9); } return e; }
vec3 finish(vec3 c, vec3 rel){ c=aerial(c,rel); if(uCloudOver>.5){ vec4 cl=paint(cloudAt(tCloud,gl_FragCoord.xy/uRes),max((uCam.y-uSea)*1e-3,.002)); c=c*cl.a+cl.rgb; } return mix(c,c*uMood.rgb+uMood.rgb*.05,uMood.a); }
vec3 litSurf(Sf s, vec3 n0, vec3 rel, float sun, float ao){
  vec3 n=normalize(mix(n0,s.n,.55)); float nl=dot(n,uSun); float w=.03+fwidth(nl)*.6; float a=smoothstep(.10-w,.10+w,nl)*smoothstep(.40,.60,sun), b=smoothstep(.52-w,.52+w,nl)*smoothstep(.40,.60,sun); float l=dot(s.al,vec3(.3,.6,.1)); vec3 al=mix(vec3(l),s.al,1.16)*vec3(1.02,.84,.78); float cr=smoothstep(.30,.36,s.cv); vec3 sh=(al*vec3(.345,.330,.54)+l*vec3(.0,.052,.128))*mix(.55,1.,smoothstep(.2,.7,ao)); vec3 c=mix(sh,al*.96,a); c=mix(c,al*1.22,b*.8); c*=mix(.66,1.,cr); vec3 fl=min(fxLight(rel,n),vec3(4.)); return c*2.55*vec3(1.04,.98,.92)+al*fl*.8;
}
`;
const HEAD = COMMON + ATMO + SKYREAD + FXLIGHT + CLOUDS + OCEAN;

// moving water, drawn over whatever it has run into. dep: how deep it is here. W: its surface, its foam, and which way it's going
const POND = /* glsl */`
uniform sampler2D tW, tRefl; uniform float uReflOn; uniform vec4 uBlast, uRip[10];
vec3 pond(vec3 w, float dist, float dep, vec4 W, float h, float lt, vec2 un){ vec3 d=(w-uCam)/dist; vec2 vel=W.ba; float sp=length(vel), still=1.-smoothstep(.6,3.,sp); vec2 uv0=w.xz/640.+.5; float px=1.25/640.; float ed=smoothstep(.05,.7,dep);
  vec2 g=-vec2(texture(tW,uv0+vec2(px,0.)).r-texture(tW,uv0-vec2(px,0.)).r,texture(tW,uv0+vec2(0.,px)).r-texture(tW,uv0-vec2(0.,px)).r)/2.5*ed; g=clamp(g,-.6,.6); float f=exp(-dist/70.), f2=exp(-dist/260.); float P=fract(uTime*.55), P2=fract(P+.5), bl=abs(P*2.-1.); vec2 a1=w.xz-vel*(P-.5)*1.6, a2=w.xz-vel*(P2-.5)*1.6+3.7;
  vec2 s1=mix(texture(tWater,a1/5.3+uTime*vec2(.020,.012)).xy,texture(tWater,a2/5.3+uTime*vec2(.020,.012)).xy,bl)-.5, s2=texture(tWater,w.xz/23.-uTime*vec2(.007,.011)).yx-.5; float calm=mix(.030,.17,max(uBlast.w,1.-still)); g+=s1*calm*1.7*f+s2*calm*1.1*f2; vec3 n=normalize(vec3(g.x,1.,g.y)); float nv=max(dot(n,-d),.02), F=.03+.97*pw(1.-nv,5.); const vec3 lit=vec3(2.35,2.05,1.75);
  vec3 r=reflect(d,n); r.y=max(r.y,.02); vec3 rf=skyL(normalize(r)); if(uReflOn>.5&&abs(W.r)<.8){ vec2 uv=gl_FragCoord.xy/uRes; uv.y=1.-uv.y; uv.x+=n.x*.35*(.35+1./(1.+dist*.02)); uv.y=clamp(uv.y+abs(n.z)*.10-n.z*.18,.002,.998); vec4 q=texture(tRefl,uv); rf=mix(rf,q.rgb,sat(q.a)); }
  float dn=smoothstep(.10,.75,-d.y); vec4 q1=texture(tDet,(a1+s2*3.)/38.+uTime*.0016), q2=texture(tDet,(w.zx-s2*2.)/15.-uTime*.0030); float ln=(1.-smoothstep(.015,.05,q1.r))*.38+(1.-smoothstep(.02,.06,q2.r))*.22*exp(-dist/50.);
  vec3 bed=mix(vec3(.50,.235,.120),vec3(.30,.125,.070),smoothstep(.2,2.,dep)); vec3 shal=vec3(.085,.285,.330), deep=vec3(.030,.110,.205); vec3 tb=mix(mix(bed*.62,shal,smoothstep(.02,.45,dep)),deep,smoothstep(.5,4.2,dep)); tb+=vec3(.05,.11,.13)*smoothstep(.45,.60,q1.a)*.55*smoothstep(.1,.5,dep); vec3 body=(tb+vec3(.16,.26,.28)*ln*smoothstep(.1,.4,dep))*2.0; vec3 c=mix(body,rf,F*smoothstep(.0,.25,dep)); body=body*dn+c*(1.-dn); c=mix(c,body,.35*dn);
  c*=mix(vec3(.46,.54,.72),vec3(1.),un.x*lt*(.35+.65*un.y));
  vec3 hv=normalize(uSun-d); float nh=max(dot(n,hv),0.); { float gl=smoothstep(.972,.9985,nh); if(gl>0.){ float sp2=smoothstep(.70,.76,vnoise(w.xz*2.3+vec2(uTime*.7,-uTime*.5))*.6+vnoise(w.xz*5.9-uTime*.9)*.4); c=mix(c,vec3(2.6,2.45,2.05),sat(gl*(ln*1.7+sp2*.9))*lt); } } c+=min(fxLight(w-uCam,n)*.05,vec3(.42));
  // white water: where it runs fast, where it breaks, and a line along the edge of it
  float fo=max(W.g,0.), wf=0.; if(fo>.01){ float nz1=mix(vnoise(a1*.62),vnoise(a2*.62),bl)*.5+mix(vnoise(a1*1.9),vnoise(a2*1.9),bl)*.32+vnoise(w.xz*5.1)*.18; wf=smoothstep(1.02-fo*.95,1.10-fo*.95,nz1+.18*fo); } vec2 wx=dFdx(w.xz), wy=dFdy(w.xz); float gd=length(vec2(dFdx(dep),dFdy(dep)))/max(root(dot(wx,wx)+dot(wy,wy)),1e-4), lap=0.; if(dep<.6){ float thn=mix(1.,.22,smoothstep(.10,.30,gd)), eg=dep/clamp(gd,.03,.9)/thn; lap=smoothstep(.60,.38,abs(eg-.40-.30*sin(uTime*1.1+w.x*.35+w.z*.27))+(vnoise(w.xz*1.7+uTime*.22)-.45)*.9); } wf=max(wf*smoothstep(.0,.10,dep),lap*.85*exp(-dist/240.)); c=mix(c,vec3(1.95,2.12,2.22),wf*.92);
  float R=length(w.xz-uBlast.xy), bw=uBlast.w; if(bw>.002&&R<130.){ vec2 bq=w.xz-uBlast.xy; float an=atan(bq.y,bq.x), bt=uTime-uBlast.z, pull=R*.085-bt*3.4, st=vnoise(vec2(an*22.,pull))*.6+vnoise(vec2(an*61.,pull*2.3))*.4; float fo2=smoothstep(.40,.70,st+.16*bw+(.10-R*.0012))*bw*smoothstep(0.,-12.,R-bt*95.); c=mix(c,vec3(1.9,2.0,2.1)*(.62+.55*st),fo2*.9); }
  for(int i=0;i<10;i++){ float t=uTime-uRip[i].z; if(t<0.||t>4.||uRip[i].w<=0.) continue; float q=length(w.xz-uRip[i].xy); if(i>3){ float k=uRip[i].w; float lf=.5+.9*k; if(t>lf||q>3.) continue; float u=t/lf, r1=.10+(.45+1.9*k)*(1.-(1.-u)*(1.-u)), wd=(.016+.06*k)*(1.-u), aa=.012+dist*.0011; float br=smoothstep(.30,.42,vnoise(vec2(atan(w.z-uRip[i].y,w.x-uRip[i].x)*1.6+float(i)*3.,t*2.))+.45*(1.-u)); float l2=smoothstep(wd+aa,wd,abs(q-r1))+.55*smoothstep(wd*.6+aa,wd*.6,abs(q-r1*.58)); c=mix(c,vec3(1.9,2.1,2.25),sat(l2)*br*(1.-u)*(.40+.9*k)*exp(-dist*.012)); continue; } float e2=q-t*(7.+uRip[i].w*5.), wd=min(.05+.34*uRip[i].w*exp(-t*1.5),.16+.22*t*(7.+uRip[i].w*5.)), br=smoothstep(.30,.36,vnoise(vec2(atan(w.z-uRip[i].y,w.x-uRip[i].x)*3.,t*1.5+float(i)))+.25*exp(-t)), l2=smoothstep(wd+.12,wd,abs(e2))+.7*smoothstep(wd*.6+.12,wd*.6,abs(e2+min(2.2+uRip[i].w,t*6.))); c=mix(c,vec3(2.0,2.2,2.35),sat(l2*br)*exp(-t*1.3)*.85*smoothstep(0.,.06,t)); }
  return mix(bed*lit*.9,c,smoothstep(.0,.07,dep)); }
`;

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
    const g = this.gfx.g; const [a, b, d, e] = await Promise.all([shadeUrl, rockUrl, waterUrl, mapUrl].map(bmp));
    g.tWater.value = tex(d); const tRock = tex(b); this.gfx.bg.u.tMap.value = tex(e, { wrapS: T.ClampToEdgeWrapping, wrapT: T.ClampToEdgeWrapping, generateMipmaps: true });
    const hf = (arr, n) => { const h = new Uint16Array(arr.length); for (let i = 0; i < h.length; i++) h[i] = T.DataUtils.toHalfFloat(arr[i]); const t = new T.DataTexture(h, n, n, T.RedFormat, T.HalfFloatType); t.minFilter = t.magFilter = T.LinearFilter; t.needsUpdate = true; return t; };
    // slope and baked shade in one picture
    const cv = document.createElement('canvas'); cv.width = cv.height = GJ.n; const x = cv.getContext('2d', { willReadFrequently: true }); x.drawImage(a, 0, 0); const sh = x.getImageData(0, 0, GJ.n, GJ.n).data;
    const n = GJ.n, st = 2 * GJ.half / (n - 1), gn = new Uint8Array(n * n * 4); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const k = j * n + i, l = j * n + Math.max(i - 1, 0), r = j * n + Math.min(i + 1, n - 1), u = Math.max(j - 1, 0) * n + i, w = Math.min(j + 1, n - 1) * n + i; const gx = (NEAR[r] - NEAR[l]) / (2 * st), gz = (NEAR[w] - NEAR[u]) / (2 * st), q = 1 / Math.hypot(gx, 1, gz); gn[k * 4] = (-gx * q * .5 + .5) * 255; gn[k * 4 + 1] = (-gz * q * .5 + .5) * 255; gn[k * 4 + 2] = sh[k * 4]; gn[k * 4 + 3] = sh[k * 4 + 1]; }
    const tGN = new T.DataTexture(gn, n, n, T.RGBAFormat, T.UnsignedByteType); Object.assign(tGN, { minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter, generateMipmaps: true, needsUpdate: true, anisotropy: 4 });
    this.u = { ...g, tHN: { value: hf(NEAR, GJ.n) }, tHF: { value: hf(FAR, GJ.nf) }, tGN: { value: tGN }, tRock: { value: tRock }, ...this.sh, tDet: { value: this.detail() }, uScar: { value: Array.from({ length: 8 }, () => new T.Vector4()) }, uScarC: { value: Array.from({ length: 8 }, () => new T.Vector4()) }, uScarN: { value: Array.from({ length: 8 }, () => new T.Vector4(0, 1, 0, 0)) }, tS: { value: null }, tSand: { value: null }, uSand: { value: new T.Vector4() }, uFx: { value: 0 }, uMir: { value: 0 }, tD: { value: null }, tW: { value: null }, uSee: { value: [new T.Vector4(), new T.Vector4()] }, uClear: { value: 0 } };
    for (const k of ['tHN', 'tHF', 'tGN', 'tDet', 'tD']) this.gfx.bg.u[k] = this.u[k]; this.fixBg();
    this.water(); this.ground(); this.rocks();
  }
  fixBg() { // the far surface: real coastline, banks, land colour and the sea
    const m = this.gfx.bg.m; m.fragmentShader = m.fragmentShader.replace('void main(){ vec3 d=normalize(vDir)', /* glsl */`
      ${HEIGHT}
      vec4 region(vec2 km){ return texture(tMap,km/2300.+.5); }
      vec3 surface(vec3 rel, vec3 d, float t, float hk){
        float ang=length(rel.xz)*1e-3/RG; vec2 w=rel.xz*(ang>1e-4?asin(min(ang,.9999))/ang:1.)+uCam.xz; vec2 km=w*1e-3; float dist=t*1000.;
        vec4 r=region(km); float e=(r.r-.5)*2.; float coastKm=sign(e)*e*e*80.; float m=max(abs(w.x),abs(w.y)); float near=1.-smoothstep(7000.,13500.,m); if(near>0.){ float h=baseAt(w); coastKm=mix(coastKm,(h-uSea)*.01,near); }
        float land=smoothstep(-.18,.18,coastKm+(vnoise(km*1.7)-.5)*.5); float bank=max(r.b*(1.-near),smoothstep(-2.6,0.,coastKm)*.75);
        vec3 c=vec3(0.); vec3 sunC=SUNAIR*SUNL, sky=skyL(vec3(0.,1.,0.));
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
    const mk = (N, hole) => { const p = [], idx = []; const v = (i, j) => (j + N / 2) * (N + 1) + i + N / 2; for (let j = -N / 2; j <= N / 2; j++) for (let i = -N / 2; i <= N / 2; i++) p.push(i, 0, j); for (let j = -N / 2; j < N / 2; j++) for (let i = -N / 2; i < N / 2; i++) { if (hole && i >= -N / 4 + 1 && i < N / 4 - 1 && j >= -N / 4 + 1 && j < N / 4 - 1) continue; const a = v(i, j), b = v(i + 1, j), c = v(i, j + 1), d = v(i + 1, j + 1); if ((i + j) & 1) idx.push(a, c, b, b, c, d); else idx.push(a, c, d, a, d, b); } // laid out by compass direction, twice round, so any stretch of it can be drawn in one go. What's right under the camera is always drawn
      const D = 64, bin = Array.from({ length: D }, () => []), near = []; for (let q = 0; q < idx.length; q += 3) { let x = 0, z = 0; for (let k = 0; k < 3; k++) { x += p[idx[q + k] * 3]; z += p[idx[q + k] * 3 + 2]; } (!hole && x * x + z * z < 900 ? near : bin[Math.floor((Math.atan2(z, x) / 6.2831853 + 1) * D) % D]).push(idx[q], idx[q + 1], idx[q + 2]); } const out = [], at = []; for (let r = 0; r < 2; r++) for (const b of bin) { at.push(out.length); for (const q of b) out.push(q); } at.push(out.length); const pos = new T.Float32BufferAttribute(p, 3), geo = ix => { const g = new T.BufferGeometry(); g.setAttribute('position', pos); g.setIndex(ix); return g; }, g = geo(out); g.at = at; if (!hole) g.near = geo(near); return g; };
    const sz = this.gfx.q.mesh || 128, sizes = {}; const get = n => sizes[n] ??= { full: mk(n, false), ring: mk(n, true) }; const full = get(sz).full, ring = get(sz).ring, half = { value: sz / 2 }; this.lv = []; this.dense = n => { const g = get(n); half.value = n / 2; for (const L of this.lv) { L.full = g.full; L.ring = g.ring; } }; this.gm = raw({ mist: true, glslVersion: T.GLSL3, uniforms: { ...this.u, ...this.lk, uOff: { value: new T.Vector3() }, uS: { value: 1 }, uHalf: half, uWall: { value: 0 }, uArc: { value: new T.Vector3(1, 0, 2) } }, vertexShader: COMMON + HEIGHT + /* glsl */`
      in vec3 position; uniform mat4 projectionMatrix, viewMatrix; uniform vec3 uOff, uCam; uniform float uS, uSea, uTime, uHalf, uWall; uniform vec3 uArc; uniform sampler2D tW; out vec3 vR; out float vH;
      void main(){ if(uWall>.5){ vec2 w=position.xz; vH=heightAt(w); vR=vec3(w.x,vH+position.y,w.y)-uCam; gl_Position=projectionMatrix*viewMatrix*vec4(vR,1.); return; } vec2 g=position.xz; float e=max(abs(g.x),abs(g.y))/uHalf; float m=smoothstep(.72,.94,e); vec2 f=fract(g*.5)*2.; g-=f*m; vec2 rel=g*uS+uOff.xz; vec2 w=rel+uCam.xz; float h=baseAt(w)+dugL(w,max(0.,log2(uS*(1.+m)*1.6))); vH=h; float y=max(h,uSea); if(max(abs(w.x),abs(w.y))<318.) y=max(y,textureLod(tW,w/640.+.5,0.).r);
        if(h<uSea+1.){ float d=length(rel); float a=exp(-d/260.); y+=a*(sin(w.x*.16+uTime*1.1+sin(w.y*.05))*.45+sin(w.y*.21-uTime*1.4)*.35); }
        { float rr=length(w); if(rr>195.&&rr<327.&&dot(w,uArc.xy)<uArc.z*rr) y-=70.; } vR=vec3(rel.x,y-uCam.y,rel.y); gl_Position=projectionMatrix*viewMatrix*vec4(vR,1.); }`, fragmentShader: HEAD + SHADOW + HEIGHT + SURF + POND + /* glsl */`
      in vec3 vR; in float vH; out vec4 o; uniform float uWall; uniform sampler2D tSand; uniform vec4 uSand;
      void main(){ vec3 w=vR+uCam; float dist=length(vR); vec2 q=w.xz; float mx=max(abs(q.x),abs(q.y)); vec3 n; float sun=1., ao=1.; float k=smoothstep(1000.,1180.,mx);
        vec4 t=texture(tGN,uvn(clamp(q,-HN,HN))); vec2 xy=t.xy*2.-1.; vec3 a=vec3(xy.x,root(max(0.,1.-dot(xy,xy))),xy.y); n=a; sun=t.z; ao=t.w; if(k>0.){ float e=2.*HF/NF; float hx=texture(tHF,uvf(q+vec2(e,0.))).r-texture(tHF,uvf(q-vec2(e,0.))).r, hz=texture(tHF,uvf(q+vec2(0.,e))).r-texture(tHF,uvf(q-vec2(0.,e))).r; vec3 b=normalize(vec3(-hx/(2.*e),1.,-hz/(2.*e))); n=normalize(mix(a,b,k)); sun=mix(sun,1.,k); ao=mix(ao,.95,k); }
        // dug ground: its own slopes, its own shadows, and the colours of what's further down
        float B=baseAt(q), D=0., occ=1., act=mx<500.?abs(textureLod(tD,uvd(q),5.).r):0.; float fw=max(length(fwidth(q)),.05); vec4 W=vec4(-1e4,0.,0.,0.); if(mx<318.) W=texture(tW,q/640.+.5);
        if(act>.0006){ float l=max(0.,log2(fw*1.4)), e=max(.5,fw*.8); D=textureLod(tD,uvd(q),l).r; float dx=textureLod(tD,uvd(q+vec2(e,0.)),l).r-textureLod(tD,uvd(q-vec2(e,0.)),l).r, dz=textureLod(tD,uvd(q+vec2(0.,e)),l).r-textureLod(tD,uvd(q-vec2(0.,e)),l).r; n=normalize(vec3(n.x/max(n.y,.05)-dx/(2.*e),1.,n.z/max(n.y,.05)-dz/(2.*e)));
          if(dist<170.){ float h0=B+D, oc=0., tn=uSun.y/length(uSun.xz); vec2 sd=normalize(uSun.xz); for(int i=0;i<4;i++){ float t=.8*pow(2.3,float(i)); vec2 p=q+sd*t; oc=max(oc,(baseAt(p)+dugL(p,min(l+float(i)*.4,3.))-h0-t*tn)/(.10+t*.05)); } occ=1.-smoothstep(.0,1.,oc); ao*=mix(1.,.62,smoothstep(.4,3.5,-D)); } }
        // prints and grooves in the loose sand
        float sh=0.; if(dist<48.&&uSand.w>.5){ float ed=max(abs(q.x-uSand.x),abs(q.y-uSand.y)), k=smoothstep(48.,24.,dist)*smoothstep(31.,28.,ed); if(k>0.){ vec2 u=q/64.; vec4 s0=textureLod(tSand,u,0.); if(s0.g>.004){ float e=max(.0625,fw*.7), u1=e/64.; float dx=textureLod(tSand,u+vec2(u1,0.),0.).r-textureLod(tSand,u-vec2(u1,0.),0.).r, dz=textureLod(tSand,u+vec2(0.,u1),0.).r-textureLod(tSand,u-vec2(0.,u1),0.).r; float ny=max(n.y,.05); n=normalize(vec3(n.x/ny-dx/(2.*e)*k*2.3,1.,n.z/ny-dz/(2.*e)*k*2.3)); sh=s0.r*k; gFresh=min(s0.g,1.)*k; } } }
        vec3 c; float h=B+D; vec2 un=under(vR); float dep=w.y>W.r+.5+dist*.002?-1.:W.r-h;
        if(mx<318.){ float sp=root(max(1./max(n.y*n.y,.01)-1.,0.)), e=.22+min(fw,.6)*.5+sp*.35, b=min(sp*.75,7.); sun=mix(1.-smoothstep(b,b+2.*e,texture(tS,q/640.+.5).r-h),sun,smoothstep(300.,318.,mx)); } sun*=occ;
        if(dep>.012&&h>-60.) c=pond(w,dist,dep,W,h,litGnd(w,.3),un);
        else
        if(h<uSea+.6&&w.y<uSea+1.7){ float dep=mix(uSea-h,240.,smoothstep(2200.,8000.,dist)); float fo=smoothstep(5.5,.2,dep+(vnoise(q*.12+uTime*.25)-.5)*5.); fo*=.35+.65*smoothstep(.35,.7,vnoise(q*.45-uTime*.5)); c=seaShade(vR,vR/dist,dist,max(dep,.05),fo); c*=mix(vec3(.50,.58,.74),vec3(1.),un.x*(.4+.6*un.y)); c+=fxLight(vR,vec3(0,1,0))*.06; }
        else { float sl=1.-n.y; Sf s=soilToon(w,n,dist); s.al*=1.-.34*smoothstep(.004,.05,-sh); s.al*=1.+.16*smoothstep(.004,.03,sh);
          // what comes up: red clay, then dark stone. Loose rubble where it has been heaped
          if(D<-.05){ float dp=-D+(vnoise(q*.55)-.5)*.5; s.al=mix(s.al,vec3(.47,.165,.080)*(.86+.28*vnoise(q*1.7)),smoothstep(.12,.55,dp)*.92); s.al=mix(s.al,vec3(.30,.115,.075)*(.8+.4*vnoise(q*2.3)),smoothstep(1.5,2.6,dp)*.9); s.al=mix(s.al,vec3(.17,.085,.080)*(.8+.4*vnoise(q*1.9)),smoothstep(4.0,6.0,dp)); }
          else if(D>.06){ vec4 g=textureLod(tDet,q/4.4+D*.02,max(0.,log2(fw*116.))), g2=textureLod(tDet,(q+vec2(-.871,.491)*.16)/4.4+D*.02,max(0.,log2(fw*116.))); float hs=g.a, st=smoothstep(.10,.17,g.r), sd=smoothstep(.10,.17,g2.r), k=smoothstep(.06,.30,D)*exp(-dist/90.); s.al=mix(s.al,mix(vec3(.54,.23,.115),vec3(.70,.37,.21),smoothstep(.35,.65,hs)),k*.75); s.al*=1.-.46*k*(1.-st); s.al*=1.+.20*k*st*(1.-sd); }
          float rk=gFresh>.01?0.:smoothstep(.065,.19,sl+(s.cv-.5)*.06); if(rk>.01){ Sf r=cliffToon(w,n,dist); s.al=mix(s.al,r.al,rk); s.n=normalize(mix(s.n,r.n,rk)); s.cv=mix(s.cv,r.cv,rk); }
          float far=length(q); { float bed=smoothstep(-3.0,-3.9,B)*step(far,640.)*(1.-smoothstep(.12,.3,sl)); if(bed>.01){ vec4 m1=texture(tDet,q/8.5), m2=texture(tDet,q.yx/31.+.2); float ck=(1.-smoothstep(.05,.13,m1.r))*exp(-dist/130.)+(1.-smoothstep(.03,.08,m2.r))*.7*exp(-dist/300.); vec3 mud=mix(vec3(.50,.300,.190),vec3(.62,.400,.265),smoothstep(.42,.58,m2.a)); s.al=mix(s.al,mud*(1.-.55*min(ck,1.)),bed*.9); } }
          float damp=max(-W.g,0.)*(1.-smoothstep(.25,1.1,h-max(W.r,h-9.)+(vnoise(q*.7)-.5)*.3)); if(mx<316.) s.al*=mix(1.,.46,damp);
          float gr=smoothstep(3500.,9000.,far)*step(0.,-q.y+9000.); s.al=mix(s.al,mix(vec3(.040,.070,.022),vec3(.13,.13,.05),vnoise(q*.0021))*(.7+.6*s.cv),gr*.92);
          vec3 e=craters(w,n,s); c=litSurf(s,n,vR,sun*un.x,ao)*un.y+e; }
        o=vec4(finish(c,vR),1.); }` });
    for (let i = 0; i < 10; i++) { const m = new T.Mesh(i ? ring : full, this.gm); m.frustumCulled = false; m.renderOrder = 4 + i * .1; const s = .75 * 2 ** i; const o = new T.Vector3(); m.onBeforeRender = () => { this.gm.uniforms.uWall.value = 0; this.gm.uniforms.uOff.value.copy(o); this.gm.uniforms.uS.value = s * this.gk; this.gm.uniformsNeedUpdate = true; }; this.lv.push({ m, s, o, full, ring }); this.gfx.scene.add(m); } { const m = this.nm = new T.Mesh(full.near, this.gm); m.frustumCulled = false; m.renderOrder = 4; m.onBeforeRender = () => { const L = this.lv[this.lo || 0]; this.gm.uniforms.uWall.value = 0; this.gm.uniforms.uOff.value.copy(L.o); this.gm.uniforms.uS.value = L.s * this.gk; this.gm.uniformsNeedUpdate = true; }; this.gfx.scene.add(m); } this.see = new See();
    this.gk = 1; this.walls();
  }
  // the canyon's walls have a mesh of their own, with its points gathered where the rock is steep, so a ledge keeps its edge however far off it is
  walls() {
    const A = 600, R = 42, r0 = 192, r1 = 330, S = 277, P = new Float32Array((A + 1) * R * 3), Q = []; for (let i = 0; i < A; i++) { const a = i / A * 6.2831853, c = Math.cos(a), s = Math.sin(a), L = [0]; let p = groundAt(c * r0, s * r0); for (let k = 1; k < S; k++) { const r = r0 + (r1 - r0) * k / (S - 1), h = groundAt(c * r, s * r); L.push(L[k - 1] + .22 + Math.min(4, Math.abs(h - p))); p = h; } const q = []; let k = 0; for (let j = 0; j < R; j++) { const t = L[S - 1] * j / (R - 1); while (k < S - 2 && L[k + 1] < t) k++; q.push(r0 + (r1 - r0) * (k + Math.min(1, (t - L[k]) / (L[k + 1] - L[k]))) / (S - 1)); } Q.push(q); }
    for (let i = 0; i <= A; i++) for (let j = 0; j < R; j++) { const a = i / A * 6.2831853, r = (Q[(i + A - 1) % A][j] + 2 * Q[i % A][j] + Q[(i + 1) % A][j]) / 4, o = (i * R + j) * 3; P[o] = Math.cos(a) * r; P[o + 1] = j === 0 || j === R - 1 ? -.3 : 0; P[o + 2] = Math.sin(a) * r; }
    const ix = []; for (let q = 0; q < A * 2; q++) for (let j = 0, i = q % A; j < R - 1; j++) { const a = i * R + j, b = a + R; ix.push(a, b, a + 1, b, b + 1, a + 1); } this.wa = { A, per: (R - 1) * 6 }; const pos = new T.BufferAttribute(P, 3), g = new T.BufferGeometry(); g.setAttribute('position', pos); g.setIndex(ix); { const rows = [0]; for (let j = 1; j < R - 1; j += 2) rows.push(j); rows.push(R - 1); const lx = []; for (let q = 0; q < A * 2; q += 3) for (let j = 0, i = q % A; j < rows.length - 1; j++) { const a = i * R + rows[j], b = a + 3 * R, c = i * R + rows[j + 1], d = c + 3 * R; lx.push(a, b, c, b, d, c); } const l = this.wlo = new T.BufferGeometry(); l.setAttribute('position', pos); l.setIndex(lx); this.wa.lo = (rows.length - 1) * 6; this.whi = g; } const m = this.wl = new T.Mesh(g, this.gm); m.frustumCulled = false; m.renderOrder = 3.9; m.onBeforeRender = () => { this.gm.uniforms.uWall.value = 1; this.gm.uniformsNeedUpdate = true; }; this.gfx.scene.add(m);
  }
  rocks() {
    const U8 = rocksBin, buf = U8.buffer.slice(U8.byteOffset, U8.byteOffset + U8.byteLength);
    this.rmat = top => raw({ mist: true, glslVersion: T.GLSL3, defines: top ? { TOP: 1 } : {}, uniforms: { ...(top ? { uTop: { value: new T.Vector4() }, uTopK: { value: new T.Vector2(1, 0) } } : {}), ...this.u, uLo: { value: new T.Vector3() }, uHi: { value: new T.Vector3() }, uPos: { value: new T.Vector3() }, uRot: { value: new T.Vector2(1, 0) }, uSc: { value: 1 }, uBreak: { value: new T.Vector4(0, 1e5, 0, 0) } }, vertexShader: COMMON + FALL + /* glsl */`
      in vec3 position; in float ao, sunv; out float vD; uniform vec4 uTop; uniform vec2 uTopK; in vec2 nrm; uniform mat4 projectionMatrix, viewMatrix; uniform vec3 uLo,uHi,uPos,uCam; uniform vec2 uRot; uniform float uSc; uniform vec4 uBreak; out vec3 vR,vN,vW; out vec2 vA; out float vL;
      void main(){ vec3 f=mix(uLo,uHi,position)*uSc; vL=0.; if(uBreak.y<9e4){ float cy=uBreak.y-uPos.y+(vnoise(f.xz*.16)-.5)*8.+(vnoise(f.xz*.7)-.5)*2.6; float ex=f.y-cy;
        #ifdef TOP
        ex=-ex;
        #endif
        if(ex>0.){ f.xz*=1.-smoothstep(0.,16.*uSc,ex); f.y=cy; vL=1.; } } f=vec3(uRot.x*f.x+uRot.y*f.z,f.y,-uRot.y*f.x+uRot.x*f.z); vec3 p=f+uPos; vD=0.; vec3 n=vec3(nrm.x,1.-abs(nrm.x)-abs(nrm.y),nrm.y); if(n.y<0.) n.xz=(1.-abs(n.zx))*vec2(n.x>=0.?1.:-1.,n.z>=0.?1.:-1.); n=normalize(n); vN=vec3(uRot.x*n.x+uRot.y*n.z,n.y,-uRot.y*n.x+uRot.x*n.z); vA=vec2(ao,sunv); vW=p;
        #ifdef TOP
        vec4 h=vec4(uTop.xyz,uTopK.x); vN=falling(vN,h,0.,uTop.w,true); p=falling(f,h,uTopK.y,uTop.w,false)+uPos; vD=smoothstep(1.15,1.85,uTop.w*uTopK.x);
        #endif
        vR=p-uCam; gl_Position=projectionMatrix*viewMatrix*vec4(vR,1.); }`, fragmentShader: HEAD + SURF + /* glsl */`
      in vec3 vR,vN,vW; in vec2 vA; in float vD,vL; out vec4 o; uniform vec4 uBreak;
      void main(){ float cut=0.; if(uBreak.y<9e4){
        #ifdef TOP
        if(vD>0.&&vnoise(vW.xy*.32+vW.z*.27)*.7+vnoise(vW.zy*.9+vW.x)*.3<vD*1.05) discard;
        #endif
        cut=vL; } float dist=length(vR); vec3 n=normalize(vN); if(!gl_FrontFacing) n=-n; Sf s=stone(vW,n,dist,60.,95.); if(cut>0.) s.al=mix(s.al,vec3(.60,.27,.14)*(.5+s.cv),cut*.7); float base=smoothstep(9.,0.,vW.y-uBreak.z); s.al=mix(s.al,vec3(.50,.20,.10)*(.5+.8*s.cv),base*.35); float sv=vA.y; if(vL>.5){ n=normalize(vec3(vnoise(vW.xz*.6)-.5,1.2,vnoise(vW.zx*.6+5.)-.5)); s.n=n; s.cv=1.; sv=1.; float g=vnoise(vW.xz*.55)*.6+vnoise(vW.xz*1.7)*.4; s.al=mix(vec3(.60,.27,.14),vec3(.74,.42,.25),smoothstep(.35,.65,g)); } vec3 c=litSurf(s,n,vR,sv,vA.x*vA.x*.35+vA.x*.65); o=vec4(finish(c,vR),1.); }`, side: T.DoubleSide });
    this.rk = RJ.places.map((p, k) => { const e = RJ.meshes[p[0]], ib = new T.InterleavedBuffer(new Uint8Array(0), 12); void ib; const g = this.geo(e, buf); const gg = new T.BufferGeometry(); gg.index = g.index; for (const a in g.attributes) gg.setAttribute(a, g.attributes[a]); gg.setAttribute('sunv', new T.BufferAttribute(new Uint8Array(buf, p[6], e.v), 1, true));
      const mat = this.rmat(); mat.uniforms.uLo.value.set(...e.lo); mat.uniforms.uHi.value.set(...e.hi); mat.uniforms.uPos.value.set(p[1], p[2], p[3]); mat.uniforms.uRot.value.set(Math.cos(p[4]), Math.sin(p[4])); mat.uniforms.uSc.value = p[5]; mat.uniforms.uBreak.value.z = p[2]; const m = new T.Mesh(gg, mat); m.frustumCulled = false; m.renderOrder = 10; this.gfx.scene.add(m); return { m, mat, p, e, top: p[2] + e.hi[1] * p[5], r: Math.hypot(e.hi[0] - e.lo[0], e.hi[2] - e.lo[2]) * .5 * p[5] }; });
    this.rbuf = buf; this.stones(buf);
  }
  // the half of a big rock that comes down, drawn from the same shape
  top(i) { const q = this.rk[i], mat = this.rmat(true); for (const k of ['uLo', 'uHi', 'uPos', 'uRot', 'uBreak']) mat.uniforms[k].value.copy(q.mat.uniforms[k].value); mat.uniforms.uSc.value = q.mat.uniforms.uSc.value; const m = new T.Mesh(q.m.geometry, mat); m.frustumCulled = false; m.renderOrder = 10; this.gfx.scene.add(m); return { m, u: mat.uniforms, t0: 0, rate: 1 }; }
  stones(buf) {
    let r = 11; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647; const list = [[], [], [], []]; for (let i = 0; i < 620; i++) { const a = rnd() * 6.283, d = 84 + Math.pow(rnd(), 1.6) * 420, x = Math.cos(a) * d, z = Math.sin(a) * d, h = groundAt(x, z); if (h < .2 || h > 60) continue; const near = Math.min(...PLACES.map(p => Math.hypot(p[1] - x, p[3] - z))); const s = Math.pow(rnd(), 4) * (near < 70 ? .62 : .26) + .035; list[s < .17 ? 3 : i % 3].push([x, h - s * 1.1, z, s, rnd() * 6.283, rnd()]); }
    this.st = list.map((l, k) => { const e = k < 3 ? RJ.meshes[5 + k] : RJ.meshes.find(m => m.n === 'pebble'), g0 = this.geo(e, buf), g = new T.InstancedBufferGeometry(); g.index = g0.index; for (const a in g0.attributes) g.setAttribute(a, g0.attributes[a]); const H = new Herd(l.length, [['iA', 4], ['iB', 2]]); l.forEach((q, i) => { H.a(0).set([q[0], q[1], q[2], q[3]], i * 4); H.a(1).set([q[4], q[5]], i * 2); }); H.dress(g); g.instanceCount = 0;
      const m = new T.Mesh(g, raw({ mist: true, glslVersion: T.GLSL3, uniforms: { ...this.u, uLo: { value: new T.Vector3(...e.lo) }, uHi: { value: new T.Vector3(...e.hi) } }, vertexShader: COMMON + STONEV, fragmentShader: HEAD + SURF + `in vec3 vR,vN,vW; in vec2 vA; out vec4 o; void main(){ float dist=length(vR); vec3 n=normalize(vN); Sf s=rockSurf(vW*2.2,n,dist); s.al*=.7+.6*vA.y; vec3 c=litSurf(s,n,vR,litGnd(vW,.35),vA.x); o=vec4(finish(c,vR),1.); }` })); m.frustumCulled = false; m.renderOrder = 12; m.herd = H; m.big = (e.hi[1] - e.lo[1]) * .8; this.gfx.scene.add(m); return m; });
  }
  // a blow has moved the ground: the pebbles lying there go down with it, or are gone
  shift(x, z, r, gone) { for (const m of this.st) { const A = m.herd.a(0); let hit = false; m.keep ??= A.slice(); for (let o = 0; o < A.length; o += 4) { const d = Math.hypot(A[o] - x, A[o + 2] - z); if (d > r || !A[o + 3]) continue; if (d < r * gone) A[o + 3] = 0; else A[o + 1] = groundAt(A[o], A[o + 2]) - A[o + 3] * 1.1; hit = true; } if (hit) m.herd.dirty = true; } }
  whole() { for (const m of this.st) if (m.keep) { m.herd.a(0).set(m.keep); m.herd.dirty = true; } }
  geo(e, buf) { this.gc ??= {}; if (this.gc[e.n]) return this.gc[e.n]; const g = new T.BufferGeometry(); const I = new T.InterleavedBuffer(new Uint16Array(buf, e.o, e.v * 6), 6), B = new T.InterleavedBuffer(new Uint8Array(buf, e.o, e.v * 12), 12), S = new T.InterleavedBuffer(new Int8Array(buf, e.o, e.v * 12), 12); g.setAttribute('position', new T.InterleavedBufferAttribute(I, 3, 0, true)); g.setAttribute('ao', new T.InterleavedBufferAttribute(B, 1, 6, true)); g.setAttribute('nrm', new T.InterleavedBufferAttribute(S, 2, 8, true)); g.setIndex(new T.BufferAttribute(new Uint16Array(buf, e.i, e.t * 3), 1)); return this.gc[e.n] = g; }
  // what the lake's surface needs to know: the mirror picture, the last few ripples, the last great blow
  water() {
    this.refl = new T.WebGLRenderTarget(8, 8, { type: T.HalfFloatType, format: T.RGBAFormat, minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: true, generateMipmaps: false, samples: this.gfx.q.msaa || 0 }); // the same kind of picture as the big one, or a phone has to keep a second copy of every shader
    this.lk = { uBlast: { value: new T.Vector4(0, 0, -99, 0) }, uRip: { value: Array.from({ length: 10 }, () => new T.Vector4(0, 0, -99, 0)) }, tRefl: { value: this.refl.texture }, uReflOn: { value: 0 } };
  }
  liveGround = (x, z) => groundAt(x, z);
  fv = new T.Vector3();
  update(t) {
    this.look();
    const c = this.gfx.camW, alt = c.y - Math.max(groundAt(c.x, c.z), SEA); const lo = Math.max(0, Math.min(3, Math.floor(Math.log2(Math.max(alt, 1) / 90)))); this.gk = 1;
    // big rocks behind the camera cost nothing
    { const cam = this.gfx.cam, f = this.fv.set(0, 0, -1).applyQuaternion(cam.quaternion), l = Math.hypot(f.x, f.z), th = Math.atan(Math.tan(cam.fov * Math.PI / 360) * Math.max(1, cam.aspect)), k = Math.cos(Math.min(1.55, th * 1.12)); for (const q of this.rk) { const x = q.p[1] - c.x, z = q.p[3] - c.z, d = Math.hypot(x, z), R = q.r * 1.2; q.m.renderOrder = 10 + Math.min(.9, Math.max(0, d - q.r) / 2e4); q.m.visible = l < .55 || d < R + 25 || (x * f.x + z * f.z) / l > d * k - R; } }
    for (let i = 0; i < this.lv.length; i++) { const L = this.lv[i], s2 = L.s * 2; L.o.set(Math.round(c.x / s2) * s2 - c.x, 0, Math.round(c.z / s2) * s2 - c.z); L.m.visible = i >= lo && c.y - SEA < 16000; const g = L.m.geometry = i === lo ? L.full : L.ring; this.slice(g, i === lo ? .16 : .09); } this.lo = lo; this.nm.geometry = this.lv[0].full.near; this.nm.visible = this.lv[lo].m.visible; this.wl.visible = c.y < 3000;
    // the stretch of wall right by the camera is drawn by the ordinary ground, the rest by the wall's own mesh, and neither draws the other's part
    { const { A, per } = this.wa, r = Math.hypot(c.x, c.z), a = Math.atan2(c.z, c.x), U = this.gm.uniforms.uArc.value, far = h => { const x = Math.cos(h) * r, y = Math.sin(h) * r, q = Math.max(192, Math.min(330, x)); return Math.hypot(q - x, y); }; let n = 0, from = 0, len = A; while (n < A / 2 && far(n / A * 6.2831853) < 62) n++; if (!n || c.y > 200) { n = 0; U.set(1, 0, 2); } else { const m = Math.round(a / 6.2831853 * A); from = ((m + n) % A + A) % A; len = Math.max(0, A - 2 * n); U.set(Math.cos(m / A * 6.2831853), Math.sin(m / A * 6.2831853), Math.cos(Math.min(3.14, (n + 2) / A * 6.2831853))); }
      // and only the stretch of it that's in the picture: pieces of twelve, from the first one seen to the last
      const S = this.see, Z = 12, N = A / Z, seen = k => { for (let e = 0; e < 3; e++) { const h = (k + e * Z * .5) / A * 6.2831853, x = Math.cos(h), z = Math.sin(h); for (const q of [192, 236, 283, 330]) if (S.way(Math.atan2(z * q - c.z, x * q - c.x), .10) || Math.hypot(x * q - c.x, z * q - c.z) < 70) return true; } return false; };
      const vis = this.wv ??= new Uint8Array(N); let any = 0; for (let k = 0; k < N; k++) any += vis[k] = k * Z < len && seen(from + k * Z) ? 1 : 0;
      if (!any) this.wl.visible = false; else {
        // the whole ring: start it after the longest stretch nobody can see
        let s = 0; if (!n) { let gap = 0, run = 0; for (let k = 0; k < N * 2; k++) if (vis[k % N]) run = 0; else if (++run > gap && run < N) { gap = run; s = (k + 1) % N; } } let a0 = -1, a1 = 0; for (let k = 0; k < N; k++) if (vis[(k + s) % N]) { if (a0 < 0) a0 = k; a1 = k; }
        const f = (from + (s + a0) * Z) % A, l = Math.min((a1 - a0 + 1) * Z, n ? len - a0 * Z : A), lo = r > 760 || c.y > 600, g = this.wl.geometry = lo ? this.wlo : this.whi; if (lo) { const q = Math.floor(f / 3); g.setDrawRange(q * this.wa.lo, Math.min(A * 2 / 3 - q, Math.ceil(l / 3) + 1) * this.wa.lo); } else g.setDrawRange(f * per, l * per); } }
  }
  // the stretch of a ring of ground that's in the picture
  slice(g, pad) { const S = this.see, at = g.at, D = (at.length - 1) / 2, h = S.half + pad; if (h > 3) { g.setDrawRange(0, at[D]); return; } let a = Math.floor(((S.mid - h) / 6.2831853 + 2) * D), n = Math.ceil(h * 2 / 6.2831853 * D) + 1; a %= D; if (n >= D) { a = 0; n = D; } g.setDrawRange(at[a], at[a + n] - at[a]); }
  // where the camera is looking, and which of the small things are there
  look() { const G = this.gfx, c = G.camW, S = this.see; S.set(G.cam, c, this.mirrored(), G.h); const f = S.f, l = this.seen, turn = !l || f[0] * l[0] + f[1] * l[1] + f[2] * l[2] < .996 || Math.hypot(c.x - l[3], c.y - l[4], c.z - l[5]) > 3 || Math.abs(l[6] - S.half) > .05; this.fresh = turn; if (turn) this.seen = [...f, c.x, c.y, c.z, S.half]; for (const m of this.st) { if (!turn && !m.herd.dirty) continue; const A = m.herd.a(0), n = m.geometry.instanceCount = m.herd.pick(i => { const o = i * 4, q = A[o + 3]; if (!q) return false; const d = Math.hypot(A[o] - c.x, A[o + 2] - c.z); return d < 40 + q * 520 && c.y < 260 && S.in(A[o], A[o + 1], A[o + 2], q * m.big + 3.5 + d * .10); }); m.visible = n > 0; } }
  mirrored() { const G = this.gfx, c = G.camW; return !!(c.y > .2 && c.y < 260 && Math.hypot(c.x, c.z) < 420 && G.q.reflect) && !this.noMirror && this.lakeSeen(); }
  // is any of the lake in the picture, near enough to see what's in it? If not there's nothing for the mirror to show
  lakeSeen() { const b = this.pools, S = this.see, c = this.gfx.camW; if (!b || S.all) return true; for (let i = 0; i < b.length; i += 2) { const x = b[i] - c.x, z = b[i + 1] - c.z; if (x * x + z * z + c.y * c.y < 9e4 && S.hit(x, -c.y, z, 26)) return true; } return false; }
  reflect() {                                            // a small mirrored picture of the canyon for the lake
    const G = this.gfx, c = G.camW; const on = c.y > 0.2 && c.y < 260 && Math.hypot(c.x, c.z) < 420 && G.q.reflect && this.lakeSeen(); this.lk.uReflOn.value = on ? 1 : 0; if (!on) return;
    const w = Math.round((G.W || G.w) * G.q.reflect), h = Math.round((G.H || G.h) * G.q.reflect); if (this.refl.width !== w || this.refl.height !== h) this.refl.setSize(w, h);
    const cam = G.cam, m = this.rc ??= new T.PerspectiveCamera(); m.fov = cam.fov; m.aspect = cam.aspect; m.near = cam.near; m.far = cam.far; const f = new T.Vector3(0, 0, -1).applyQuaternion(cam.quaternion), u = new T.Vector3(0, 1, 0).applyQuaternion(cam.quaternion); f.y *= -1; u.y *= -1; m.up.copy(u).negate(); m.position.set(0, 0, 0); 
    // mirrored view: flip up again so the picture is the right way round, the shader reads it upside down
    m.up.set(-u.x, -u.y, -u.z); m.lookAt(f); m.updateProjectionMatrix(); { const P = m.projectionMatrix.elements, C = cam.projectionMatrix.elements; P[8] = C[8]; P[9] = -C[9]; m.projectionMatrixInverse.copy(m.projectionMatrix).invert(); } m.updateMatrixWorld(true); const cy = c.y; const g = G.g; g.uCam.value.y = -cy; c.y = -cy; const vis = []; for (const L of this.lv) { vis.push(L.m.visible); L.m.visible = false; } const bv = G.bg.mesh.visible; G.bg.mesh.visible = false; const over = g.uCloudOver.value; g.uCloudOver.value = 0; const far = []; if (this.hideInMirror) for (const o of this.hideInMirror) { far.push(o.visible); o.visible = false; }
    this.mirror?.(-1); this.u.uMir.value = 1; this.lk.tRefl.value = this.u.tDet.value; G.r.setRenderTarget(this.refl); G.r.setClearColor(0, 0); G.r.clear(true, true, false); G.r.render(G.scene, m); this.u.uMir.value = 0; this.lk.tRefl.value = this.refl.texture; this.mirror?.(1);
    c.y = cy; g.uCam.value.y = cy; g.uCloudOver.value = over; this.lv.forEach((L, i) => L.m.visible = vis[i]); G.bg.mesh.visible = bv; if (this.hideInMirror) this.hideInMirror.forEach((o, i) => o.visible = far[i]);
  }
}
const STONEV = /* glsl */`in vec3 position; in float ao; in vec2 nrm; in vec4 iA; in vec2 iB; uniform mat4 projectionMatrix, viewMatrix; uniform vec3 uLo,uHi,uCam; out vec3 vR,vN,vW; out vec2 vA;
void main(){ float c=cos(iB.x), s=sin(iB.x); vec3 p=mix(uLo,uHi,position)*iA.w; p=vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z)+iA.xyz; vec3 n=vec3(nrm.x,1.-abs(nrm.x)-abs(nrm.y),nrm.y); if(n.y<0.) n.xz=(1.-abs(n.zx))*vec2(n.x>=0.?1.:-1.,n.z>=0.?1.:-1.); n=normalize(n); vN=vec3(c*n.x+s*n.z,n.y,-s*n.x+c*n.z); vA=vec2(ao,iB.y); vW=p; vR=p-uCam; gl_Position=projectionMatrix*viewMatrix*vec4(vR,1.); }`;
