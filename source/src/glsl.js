// Shared shader pieces. Units: metres. Everything drawn is placed relative to the camera.
export const COMMON = /* glsl */`
precision highp float; precision highp int; precision highp sampler3D;
#define PI 3.14159265
float sat(float x){ return clamp(x,0.,1.); } vec3 sat3(vec3 x){ return clamp(x,0.,1.); }
float hash12(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float hash13(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
vec2 hash22(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
float vnoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash12(i),hash12(i+vec2(1,0)),f.x),mix(hash12(i+vec2(0,1)),hash12(i+vec2(1,1)),f.x),f.y); }
// some chips (iPhones among them) answer "not a number" for the power or root of a hair below zero, and one such pixel
// spreads into a black square. Nothing in these shaders is allowed to go there.
float pw(float x,float y){ return pow(max(x,0.),y); } vec2 pw(vec2 x,vec2 y){ return pow(max(x,vec2(0.)),y); } vec3 pw(vec3 x,vec3 y){ return pow(max(x,vec3(0.)),y); } float root(float x){ return sqrt(max(x,0.)); }
vec3 nz(vec3 v){ float l=dot(v,v); return l>1e-20?v*inversesqrt(l):vec3(0.,1.,0.); }
bool odd(float x){ return (floatBitsToUint(x)&0x7f800000u)==0x7f800000u; } vec3 fin(vec3 c){ return vec3(odd(c.x)?0.:c.x,odd(c.y)?0.:c.y,odd(c.z)?0.:c.z); }
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
`;

// Physically based sky (Hillaire 2020), in kilometres
export const ATMO = /* glsl */`
const float RG=6360., RT=6460.;
const vec3 BR=vec3(5.802,13.558,33.1)*1e-3; const float BM=3.0e-3, BMA=.36e-3; const vec3 BO=vec3(.650,1.881,.085)*1e-3;
void medium(float h, out vec3 sR, out float sM, out vec3 ext){ float r=exp(-h/8.), m=exp(-h/1.2), o=max(0.,1.-abs(h-25.)/15.); sR=BR*r; sM=BM*m; ext=sR+(BM+BMA)*m+BO*o; }
float raySphere(vec3 o, vec3 d, float R){ float b=dot(o,d), c=dot(o,o)-R*R, q=b*b-c; if(q<0.) return -1.; q=root(q); float t0=-b-q, t1=-b+q; return t0>0.?t0:(t1>0.?t1:-1.); }
vec2 transUV(float r, float mu){ float H=root(RT*RT-RG*RG), rho=root(max(0.,r*r-RG*RG)), disc=r*r*(mu*mu-1.)+RT*RT, d=max(0.,-r*mu+root(max(disc,0.))), dmin=RT-r, dmax=rho+H; return vec2((d-dmin)/(dmax-dmin), rho/H); }
`;

export const SKYREAD = /* glsl */`
uniform sampler2D tSky; uniform sampler2D tTrans; uniform vec3 uSun; uniform vec3 uCam; uniform float uSea; uniform float uTime; uniform vec4 uNight;
#ifndef NIGHTK
#define NIGHTK 1.
#endif

const float SKYEXP=15.0;
float horizonMu(float hkm){ float r=RG+hkm; return -root(max(0.,1.-(RG*RG)/(r*r))); }
vec2 skyUV(vec3 d, float hkm){
  float mu=clamp(d.y,-1.,1.), hz=horizonMu(hkm), a=asin(mu), ah=asin(hz); float v;
  if(a>ah){ float c=(a-ah)/(PI*.5-ah); v=.5+.5*root(c); } else { float c=(ah-a)/(PI*.5+ah); v=.5-.5*root(c); }
  vec2 s=normalize(uSun.xz), e=length(d.xz)>1e-5?normalize(d.xz):s; float u=acos(clamp(dot(s,e),-1.,1.))/PI;
  return vec2(root(u)*(191./192.)+.5/192., clamp(v,.5/108.,1.-.5/108.));
}
vec4 skyFull(vec3 d){ float h=max((uCam.y-uSea)*1e-3,.002); vec4 s=texture(tSky,skyUV(d,h)); return vec4(s.rgb*SKYEXP,s.a); }
vec3 skyL(vec3 d){ return skyFull(d).rgb; }
// light mist: near things keep their colour, far things take the sky's
vec3 aerial(vec3 c, vec3 rel){
  float dist=length(rel); vec3 d=rel/max(dist,1e-3);
  float hc=max(uCam.y-uSea,0.), hp=max(hc+rel.y,0.), H=1500.; float dh=clamp((hp-hc)/H,-60.,60.);
  float dens=exp(-hc/H)*(abs(dh)>1e-3?(1.-exp(-dh))/dh:1.);
  vec3 k=vec3(.052,.074,.112)*1e-3*1.75; vec3 T=exp(-k*dist*dens);
  vec3 hz=skyL(normalize(vec3(d.x,max(d.y,.015)+.02,d.z)));
  float g=pw(sat(dot(d,uSun)),6.); vec3 q=c*T+hz*(1.-T)*(1.+.35*g); return uNight.x>.001?mix(q,dot(q,vec3(.3,.5,.2))*vec3(.035,.085,.215)+q*vec3(.03,.05,.09),uNight.x*NIGHTK):q;
}
`;

// light from powers and blasts reaching the world
export const FXLIGHT = /* glsl */`
#define NL 4
uniform vec4 uLP[NL]; uniform vec4 uLC[NL];
vec3 fxLight(vec3 rel, vec3 n){ vec3 s=vec3(0.); for(int i=0;i<NL;i++){ if(uLC[i].a<=0.) continue; vec3 v=uLP[i].xyz-rel; float d2=dot(v,v), r=uLP[i].w; float a=uLC[i].a/(1.+d2/(r*r)); a*=a; s+=uLC[i].rgb*a*(.25+.75*sat(dot(n,v)/root(d2+1e-4))); } return s; }
`;

// the sharp shadow each fighter throws, on themselves and on whatever is under them
export const SHADOW = /* glsl */`
uniform highp sampler2DShadow tShad; uniform mat4 uShM[2]; uniform vec4 uShOn; uniform vec4 uFt[2]; uniform vec2 uFtR;
float shadowTile(vec3 rel, int k){ if(uShOn[k]<=0.) return 1.; vec4 q=uShM[k]*vec4(rel,1.); vec3 p=q.xyz*.5+.5; if(p.x<.01||p.y<.01||p.x>.99||p.y>.99||p.z>1.) return 1.; p.x=(p.x+float(k))*.5; vec2 e=vec2(.5,1.)/uShOn.w; float s=0.; s+=texture(tShad,p+vec3(e.x*.6,e.y*.6,0.)); s+=texture(tShad,p+vec3(-e.x*.6,e.y*.6,0.)); s+=texture(tShad,p+vec3(e.x*.6,-e.y*.6,0.)); s+=texture(tShad,p+vec3(-e.x*.6,-e.y*.6,0.)); return s*.25; }
// light left on the ground: the real shadow, and the dark patch right under the feet that says how high they are
vec2 under(vec3 rel){ if(dot(rel,rel)>62500.) return vec2(1.); float s=min(shadowTile(rel,0),shadowTile(rel,1)), b=1.; for(int k=0;k<2;k++){ if(uShOn[k]<=0.) continue; float r=length((rel-uFt[k].xyz)*vec3(1.,.4,1.))/max(uFtR[k],.05); b*=1.-uFt[k].w*smoothstep(1.,.35,r); } return vec2(s,b); }
`;
