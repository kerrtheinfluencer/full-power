import { record } from './box.js'; import * as T from 'three'; import { Clear } from './clear.js';
import { COMMON, ATMO, SKYREAD, FXLIGHT, raw } from './glsl.js';

const VS = /* glsl */`in vec3 position; out vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }`;
const tri = new T.BufferGeometry(); tri.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
const cam0 = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);

export function pass(fs, uniforms, opt = {}) {
  const m = raw({ glslVersion: T.GLSL3, vertexShader: opt.vs || VS, fragmentShader: fs, uniforms, depthTest: false, depthWrite: false, ...opt.mat });
  const mesh = new T.Mesh(tri, m); mesh.frustumCulled = false; const sc = new T.Scene(); sc.add(mesh);
  return { m, u: uniforms, sc, mesh };
}
const rt = (w, h, o = {}) => new T.WebGLRenderTarget(w, h, { type: T.HalfFloatType, format: T.RGBAFormat, minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: false, generateMipmaps: false, ...o });

export class Gfx {
  constructor(canvas, q) {
    this.q = q;
    const r = this.r = new T.WebGLRenderer({ canvas, antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!q.keep });
    this.box = record(r.getContext(), !!q.watch);
    r.autoClear = false; r.outputColorSpace = T.LinearSRGBColorSpace; r.toneMapping = T.NoToneMapping; r.info.autoReset = false;
    this.cam = new T.PerspectiveCamera(50, 2, 0.28, 60000);
    this.camW = { x: 0, y: 5, z: 30 };                  // where the camera is in the world (double precision)
    this.scene = new T.Scene(); this.scene.matrixWorldAutoUpdate = true;
    const g = this.g = {                                 // shared by every material
      uCam: { value: new T.Vector3() }, uSun: { value: new T.Vector3(-0.78, 0.5, 0.44).normalize() }, uSea: { value: -120 }, uTime: { value: 0 },
      tSky: { value: null }, tTrans: { value: null }, tWater: { value: null }, tCloud: { value: null }, tN3: { value: null }, uCloudOver: { value: 0 }, uRes: { value: new T.Vector2() },
      uLP: { value: [0, 1, 2, 3].map(() => new T.Vector4()) }, uLC: { value: [0, 1, 2, 3].map(() => new T.Vector4()) },
      uHole: { value: [0, 1, 2, 3].map(() => new T.Vector4()) }, uHoleC: { value: [0, 1, 2, 3].map(() => new T.Vector4()) }, uHoleP: { value: [0, 1, 2, 3].map(() => new T.Vector4()) },
      uCover: { value: 0.5 }, uToon: { value: 0 }, uInkW: { value: 1.9 }, uFog: { value: 0 }, uMood: { value: new T.Vector4(0, 0, 0, 0) }, uNight: { value: new T.Vector4(0, .2, 0, 0) }, uMoonD: { value: new T.Vector3(-1, .3, 0).normalize() },
    };
    this.buildSky(); this.buildNoise(); this.buildClouds(); this.buildBackground(); this.buildPost();
  }

  run(p, target) { this.r.setRenderTarget(target); this.r.render(p.sc, cam0); }

  buildSky() {
    this.tTrans = rt(256, 64); this.tMS = rt(32, 32); this.tSky = rt(192, 108, { wrapS: T.ClampToEdgeWrapping });
    this.g.tSky.value = this.tSky.texture; this.g.tTrans.value = this.tTrans.texture;
    const pt = pass(COMMON + ATMO + /* glsl */`in vec2 vUv; out vec4 o;
      void main(){ float H=root(RT*RT-RG*RG), rho=H*vUv.y, r=root(rho*rho+RG*RG), dmin=RT-r, dmax=rho+H, d=dmin+vUv.x*(dmax-dmin); float mu=d<=0.?1.:clamp((H*H-rho*rho-d*d)/(2.*r*d),-1.,1.);
      vec3 s=vec3(0.); const int N=40; float dt=d/float(N); for(int i=0;i<N;i++){ float t=(float(i)+.5)*dt, h=root(r*r+t*t+2.*r*mu*t)-RG; vec3 a,e; float m; medium(max(h,0.),a,m,e); s+=e*dt; } o=vec4(exp(-s),1.); }`, {});
    const pm = pass(COMMON + ATMO + /* glsl */`in vec2 vUv; out vec4 o; uniform sampler2D tTrans;
      void main(){ float ms=vUv.x*2.-1., r=RG+max(vUv.y*(RT-RG),.01); vec3 sun=vec3(root(1.-ms*ms),ms,0.), p=vec3(0.,r,0.); vec3 L=vec3(0.), F=vec3(0.);
      for(int i=0;i<64;i++){ float a=(float(i%8)+.5)/8.*2.*PI, c=1.-2.*(float(i/8)+.5)/8.; vec3 d=vec3(root(1.-c*c)*cos(a),c,root(1.-c*c)*sin(a)); float tg=raySphere(p,d,RG), t1=tg>0.?tg:raySphere(p,d,RT); float dt=t1/20.; vec3 T=vec3(1.);
        for(int k=0;k<20;k++){ vec3 q=p+d*(float(k)+.5)*dt; float rr=length(q); vec3 sR,e; float sM; medium(max(rr-RG,0.),sR,sM,e); vec3 S=exp(-e*dt), sc=sR+sM; F+=T*(sc-sc*S)/max(e,1e-6); float mu=dot(q,sun)/rr; vec3 st=texture(tTrans,transUV(rr,mu)).rgb*step(0.,raySphere(q,sun,RG)*-1.); L+=T*(sc*st-sc*st*S)/max(e,1e-6)/(4.*PI); T*=S; }
        if(tg>0.){ vec3 q=p+d*tg; float mu=dot(normalize(q),sun); L+=T*texture(tTrans,transUV(RG+.01,mu)).rgb*max(mu,0.)*.25/PI; } }
      L/=64.; F/=64.; o=vec4(L/(1.-F),1.); }`, { tTrans: { value: this.tTrans.texture } });
    this.pSky = pass(COMMON + ATMO + /* glsl */`in vec2 vUv; out vec4 o; uniform sampler2D tTrans,tMS; uniform vec3 uSun; uniform float uH;
      void main(){ float r=RG+uH; float hz=-root(max(0.,1.-(RG*RG)/(r*r))), ah=asin(hz), a; float v=vUv.y; if(v>.5){ float c=(v-.5)*2.; a=ah+c*c*(PI*.5-ah); } else { float c=(.5-v)*2.; a=ah-c*c*(PI*.5+ah); }
      float u=clamp((vUv.x-.5/192.)/(191./192.),0.,1.); u=u*u*PI; float ca=cos(a), sa=sin(a); vec3 sun=vec3(root(1.-uSun.y*uSun.y),uSun.y,0.); vec3 d=vec3(ca*cos(u),sa,ca*sin(u));
      vec3 p=vec3(0.,r,0.); float t0=0.; if(r>RT-.01){ float b=r*sa, c=r*r-RT*RT, q=b*b-c; if(q<0.||b>0.){ o=vec4(0.,0.,0.,1.); return; } t0=max(-b-root(q),0.); p+=d*t0; }
      float rp=length(p); float hh=max(rp-RG,.0005); float b=dot(p,d), c=hh*(2.*RG+hh), q=b*b-c; bool gr=v<.5&&q>0.&&b<0.; float t1; if(gr) t1=c/(-b+root(q)); else { float cc=rp*rp-RT*RT; t1=-b+root(max(b*b-cc,0.)); }
      float cs=dot(d,sun), pR=3./(16.*PI)*(1.+cs*cs), g=.78, pM=3./(8.*PI)*((1.-g*g)*(1.+cs*cs))/((2.+g*g)*pw(1.+g*g-2.*g*cs,1.5)); vec3 L=vec3(0.), T=vec3(1.); const int N=36; float tp=0.;
      for(int i=0;i<N;i++){ float f=(float(i)+1.)/float(N); float tn=t1*f*f; float dt=tn-tp, t=tp+dt*.4; tp=tn; vec3 x=p+d*t; float rr=length(x), h=max(rr-RG,0.); vec3 sR,e; float sM; medium(h,sR,sM,e); vec3 S=exp(-e*dt); float mu=dot(x,sun)/rr; float bb=rr*mu; float sh=(mu<0.&&bb*bb-(rr*rr-RG*RG)>0.)?0.:1.;
        vec3 st=texture(tTrans,transUV(rr,mu)).rgb*sh; vec3 ms=texture(tMS,vec2(mu*.5+.5,h/(RT-RG))).rgb; vec3 sc=(sR*pR+sM*pM)*st+(sR+sM)*ms; L+=T*(sc-sc*S)/max(e,1e-6); T*=S; }
      o=vec4(L,dot(T,vec3(.3333))); }`, { tTrans: { value: this.tTrans.texture }, tMS: { value: this.tMS.texture }, uSun: this.g.uSun, uH: { value: 0.1 } });
    this.run(pt, this.tTrans); this.run(pm, this.tMS); this.skyH = -1;
  }

  buildNoise() {                                        // cloud noise, made on the graphics chip so there is nothing to download
    const n = this.q.noise || 64; const t = this.tN3 = new T.WebGL3DRenderTarget(n, n, n, { type: T.UnsignedByteType, format: T.RGBAFormat, minFilter: T.LinearFilter, magFilter: T.LinearFilter, wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping, depthBuffer: false, generateMipmaps: false });
    t.texture.wrapR = T.RepeatWrapping; t.texture.minFilter = T.LinearFilter; t.texture.magFilter = T.LinearFilter;
    const p = pass(COMMON + /* glsl */`in vec2 vUv; out vec4 o; uniform float uZ;
      vec3 h33(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx); }
      float worley(vec3 p, float f){ p*=f; vec3 i=floor(p), q=fract(p); float d=1.; for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){ vec3 c=vec3(x,y,z); vec3 r=c+h33(mod(i+c,f)+f*7.)-q; d=min(d,dot(r,r)); } return 1.-root(d); }
      float grad(vec3 i, vec3 f, float fr){ vec3 g=h33(mod(i,fr)+19.)*2.-1.; return dot(g,f); }
      float perlin(vec3 p, float f){ p*=f; vec3 i=floor(p), q=fract(p), u=q*q*q*(q*(q*6.-15.)+10.); return mix(mix(mix(grad(i,q,f),grad(i+vec3(1,0,0),q-vec3(1,0,0),f),u.x),mix(grad(i+vec3(0,1,0),q-vec3(0,1,0),f),grad(i+vec3(1,1,0),q-vec3(1,1,0),f),u.x),u.y),mix(mix(grad(i+vec3(0,0,1),q-vec3(0,0,1),f),grad(i+vec3(1,0,1),q-vec3(1,0,1),f),u.x),mix(grad(i+vec3(0,1,1),q-vec3(0,1,1),f),grad(i+vec3(1,1,1),q-vec3(1,1,1),f),u.x),u.y),u.z); }
      float rem(float x,float a,float b,float c,float d){ return c+(x-a)/(b-a)*(d-c); }
      void main(){ vec3 p=vec3(vUv,uZ); float pf=0.,a=1.; float fr=4.; for(int i=0;i<4;i++){ pf+=perlin(p,fr)*a; a*=.55; fr*=2.; } pf=sat(pf*.62+.5);
        float w1=worley(p,4.)*.625+worley(p,8.)*.25+worley(p,16.)*.125, w2=worley(p,8.)*.625+worley(p,16.)*.25+worley(p,24.)*.125, w3=worley(p,14.)*.65+worley(p,28.)*.35;
        o=vec4(sat(rem(pf,w1-1.,1.,0.,1.)*.62+w1*.38),w2,w3,pf); }`, { uZ: { value: 0 } });
    for (let i = 0; i < n; i++) { p.u.uZ.value = (i + 0.5) / n; this.r.setRenderTarget(t, i); this.r.render(p.sc, cam0); }
    this.g.tN3.value = t.texture;
  }

  buildClouds() {
    this.tCloud = rt(8, 8); this.g.tCloud.value = this.tCloud.texture; const g = this.g;
    this.pCloud = pass(COMMON + ATMO + SKYREAD + CLOUDS + /* glsl */`
      in vec2 vUv; out vec4 o; uniform float uToon; uniform mat4 uInv; uniform float uSteps, uJit; uniform float uMaxD;
      float hg(float c,float g){ return (1.-g*g)/(4.*PI*pw(1.+g*g-2.*g*c,1.5)); }
      void main(){
        vec4 q=uInv*vec4(vUv*2.-1.,1.,1.); vec3 d=normalize(q.xyz); float hk=max((uCam.y-uSea)*1e-3,.002), mu=d.y, k=(1.-mu*mu)/(2.*RG);
        // altitude along the ray is hk + mu t + k t^2 (km)
        float t0,t1; float lo=CB, hi=CT;
        #define SOLVE(H,s) ((-mu + s*root(max(mu*mu-4.*k*(hk-(H)),0.)))/(2.*k))
        bool gnd=mu<0.&&mu*mu-4.*k*hk>0.; float tg=gnd?SOLVE(0.,-1.):1e9;
        if(hk<lo){ if(gnd){ o=vec4(0.,0.,0.,1.); return; } t0=SOLVE(lo,1.); t1=SOLVE(hi,1.); }
        else if(hk>hi){ if(mu*mu-4.*k*(hk-hi)<0.||mu>0.){ o=vec4(0.,0.,0.,1.); return; } t0=SOLVE(hi,-1.); t1=(mu*mu-4.*k*(hk-lo)>0.)?SOLVE(lo,-1.):SOLVE(hi,1.); }
        else { t0=0.; if(mu>0.) t1=SOLVE(hi,1.); else t1=(mu*mu-4.*k*(hk-lo)>0.)?SOLVE(lo,-1.):SOLVE(hi,1.); }
        t1=min(t1,min(t0+30.,uMaxD)); if(t0>uMaxD){ o=vec4(0.,0.,0.,1.); return; }
        float cs=dot(d,uSun), ph=mix(hg(cs,.62),hg(cs,-.12),.45)*4.*PI*.5+.55; vec3 L=vec3(0.); float T=1.; float t=t0; float seg=t1-t0; int N=int(uSteps);
        float fine=.045+t0*.004; float st=max(fine,seg/uSteps*.62); t+=st*(ign(gl_FragCoord.xy+uJit*5.588)); float wd=0., ws=0.;
        vec3 sunT=texture(tTrans,transUV(RG+2.,uSun.y)).rgb*SUNL; vec3 zen=skyL(vec3(0.,1.,0.)); float lz=dot(zen,vec3(.3333)); vec3 amT=mix(zen,vec3(lz),.35)*2.1+.04, amB=mix(zen,vec3(lz),.55)*1.25+vec3(.05,.045,.05);
        for(int i=0;i<80;i++){ if(i>=N||t>t1||T<.02) break; vec3 p=vec3(uCam.x*1e-3,hk,uCam.z*1e-3)+d*t; p.y=hk+mu*t+k*t*t; float hn; float lod=t; float dn=cloudD(p,hn,true);
          if(dn>.001){ float dt=st*1000.; float l1=cloudD(p+uSun*.06,hn,false), l2=cloudD(p+uSun*.17,hn,false), l3=cloudD(p+uSun*.42,hn,false); float od=(l1*60.+l2*130.+l3*260.)*.0125; hn=clamp((p.y-CB)/(CT-CB),0.,1.);
            float sun=max(exp(-od*1.25),exp(-od*.26)*.42)*(1.-.60*exp(-dn*7.)); if(uToon>.5) sun=mix(sun*.55,.95,smoothstep(.20,.46,sun)); vec3 c=sunT*sun*ph*mix(.50,.60,uToon)+mix(amB,amT,.3+.7*hn)*(.22+.78*hn)*.62; c+=holeGlow(p); float S=exp(-dn*dt*.022); L+=T*c*(1.-S); wd+=t*T*(1.-S); ws+=T*(1.-S); T*=S; }
          t+=st; st*=1.022; }
        float a=1.-T; if(a>.001){ float dm=wd/max(ws,1e-4); float f=exp(-dm*.034); vec3 hz=skyL(normalize(vec3(d.x,max(d.y,-.02)+.03,d.z))); if(hk>hi) hz=skyFull(d).rgb*1.05+.01; L=mix(hz*a,L,f); float e=smoothstep(uMaxD*.55,uMaxD,dm); L*=1.-e; T=1.-(1.-T)*(1.-e); }
        o=vec4(L,T); }`, { ...g, uInv: { value: new T.Matrix4() }, uSteps: { value: this.q.cloudSteps || 40 }, uJit: { value: 0 }, uMaxD: { value: 45 } });
  }

  buildBackground() {
    const g = this.g;
    this.bg = pass(COMMON + ATMO + SKYREAD + CLOUDS + OCEAN + /* glsl */`
      in vec3 vDir; out vec4 o; uniform sampler2D tCloud, tMap; uniform vec2 uRes; uniform float uCloudOver, uStar; uniform vec4 uMood; uniform vec3 uMoonD;
      float n3(vec3 p){ return texture(tN3,p).a; }
      float cirrus(vec2 p){ vec2 q=p*vec2(.021,.052)+uTime*.00012; float w=texture(tN3,vec3(q*.55,.15)).a; q+=(w-.5)*.55; float a=texture(tN3,vec3(q,.37)).a*.6+texture(tN3,vec3(q*vec2(2.2,3.9),.71)).a*.4; float m=texture(tN3,vec3(p*.0085,.52)).a; return smoothstep(.50,.86,a+(m-.5)*.75); }
      void main(){ vec3 d=normalize(vDir); float hk=max((uCam.y-uSea)*1e-3,.002); vec4 s=skyFull(d); vec3 c=s.rgb; float mu=d.y, b=(RG+hk)*mu, cc=hk*(2.*RG+hk), q=b*b-cc;
        if(mu<0.&&q>0.){ float t=cc/(-b+root(q)); vec3 rel=d*t*1000.; vec3 g=surface(rel,d,t,hk); c+=g*s.a; }
        else {
          float r=RG+hk; vec3 tr=hk<RT-RG?texture(tTrans,transUV(r,mu)).rgb:vec3(1.); float cs=dot(d,uSun);
          float disc=smoothstep(.99994,.99997,cs); c+=tr*(disc*900.+pw(sat(cs),2600.)*9.+pw(sat(cs),320.)*.55)*(1.-uNight.x); 
          float night=smoothstep(.09,.0,dot(s.rgb,vec3(.33))); if(night>0.){ vec3 p=d*210.; vec3 i=floor(p); float h=hash13(i+7.); if(h>.985){ vec3 f=fract(p)-.5; float m=smoothstep(.18,.0,length(f-(vec3(hash13(i+1.),hash13(i+2.),hash13(i+3.))-.5)*.6)); c+=m*night*vec3(.8,.9,1.)*(h-.985)*110.; } float mw=pw(sat(1.-abs(dot(d,normalize(vec3(.5,.35,-.8))))*2.6),2.); c+=night*mw*vec3(.018,.02,.03)*(.4+n3(d*1.9)*n3(d*4.1)*2.6); }
          if(hk<9.&&mu>0.){ float k=(1.-mu*mu)/(2.*RG), t=(-mu+root(mu*mu+4.*k*(9.-hk)))/(2.*k); vec2 p=vec2(uCam.x,uCam.z)*1e-3+d.xz*t; float ci=cirrus(p)*exp(-t*.013); vec3 cc=texture(tTrans,transUV(RG+9.,uSun.y)).rgb*SUNL*(.17+.30*pw(sat(cs),8.))+s.rgb*.35; c=mix(c,cc,ci*.62); }
        }
        vec4 cl=cloudAt(tCloud,gl_FragCoord.xy/uRes); 
        if(uNight.x>.001){ vec3 nc; if(mu<0.&&q>0.){ float t2=cc/(-b+root(q))*1000.; vec2 w=d.xz*t2+uCam.xz; float fa=exp(-t2/2600.); vec2 gr=(texture(tWater,w/11.+uTime*.030).xy-.5)*exp(-t2/260.)+(texture(tWater,w/47.-uTime*.013).yx-.5)*fa+(texture(tWater,w/190.+uTime*.006).xy-.5)*.7; vec3 rr=reflect(d,normalize(vec3(gr.x*.42,1.,gr.y*.42))); float gl=dot(rr,uMoonD); nc=c*vec3(.030,.060,.130); nc+=vec3(.50,.80,1.15)*(smoothstep(.950,.956,gl)*1.1+smoothstep(.885,.89,gl)*.16)*step(.01,uNight.y); }
          else { float lu=min(dot(c,vec3(.33)),2.6); nc=lu*vec3(.010,.022,.062)+vec3(.004,.012,.042)*(1.2-mu); vec3 p=d*230.; vec3 i=floor(p); float h=hash13(i+3.); if(h>.982){ float m=smoothstep(.22,.05,length(fract(p)-.5)); nc+=m*vec3(.8,.95,1.2)*(h-.980)*70.; }
            float R=uNight.y, an=acos(clamp(dot(d,uMoonD),-1.,1.)), aa=R*.006; nc+=vec3(.10,.22,.46)*exp(-max(an-R,0.)*5.5)*1.15*step(.01,R); vec3 X=normalize(cross(vec3(0.,1.,0.),uMoonD)), Y=cross(uMoonD,X); vec2 m=vec2(dot(d,X),dot(d,Y))/sin(R); float cr=n3(vec3(m*.24+.37,.41))*.62+n3(vec3(m*.62+.11,.77))*.38; vec3 mc=mix(vec3(1.05,1.55,2.05),vec3(2.0,2.5,2.9),smoothstep(.485,.50,cr)); mc=mix(mc,vec3(.62,1.0,1.55),smoothstep(.36,.35,cr)); mc*=mix(1.,.62,smoothstep(.93,.94,length(m-vec2(-.06,.07)))); nc=mix(nc,mc,smoothstep(R+aa,R-aa,an)); }
          c=mix(c,nc,uNight.x); cl.rgb*=mix(vec3(1.),vec3(.035,.065,.150),uNight.x); }
        cl=paint(cl,hk);
        c=c*cl.a+cl.rgb; c=mix(c,c*uMood.rgb+uMood.rgb*.05,uMood.a); o=vec4(c,1.); }`,
      { ...g, tMap: { value: null }, uStar: { value: 1 }, uInv: { value: new T.Matrix4() } },
      { vs: /* glsl */`in vec3 position; out vec3 vDir; uniform mat4 uInv; void main(){ vec4 q=uInv*vec4(position.xy,1.,1.); vDir=q.xyz; gl_Position=vec4(position.xy,.9999999,1.); }`, mat: { depthTest: true, depthWrite: false, depthFunc: T.LessEqualDepth } });
    this.bg.mesh.renderOrder = 50; this.scene.add(this.bg.mesh);
  }

  buildPost() {
    const n = this.nb = 6; this.bloom = []; for (let i = 0; i < n; i++) this.bloom.push(rt(4, 4));
    this.bloomU = []; for (let i = 0; i < n - 1; i++) this.bloomU.push(rt(4, 4));
    this.pDown = pass(COMMON + /* glsl */`in vec2 vUv; out vec4 o; uniform sampler2D t; uniform vec2 px; uniform float first;
      vec3 s(vec2 d){ vec3 c=texture(t,vUv+d*px).rgb; if(first>1.5) c/=max(1.-max(c.r,max(c.g,c.b)),.012); if(first>.5){ c=min(fin(c),vec3(60.)); float l=max(c.r,max(c.g,c.b)); float k=l-1.15; k=clamp(k+.35,0.,.7); k=k*k/1.4; c*=max(k,l-1.15)/max(l,1e-4); c/=1.+l*.04; } return c; }
      void main(){ vec3 a=s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.)); vec3 b=s(vec2(-2.,0.))+s(vec2(2.,0.))+s(vec2(0.,-2.))+s(vec2(0.,2.)); o=vec4(a*.17+b*.05+s(vec2(0.))*.12,1.); }`, { t: { value: null }, px: { value: new T.Vector2() }, first: { value: 0 } });
    this.pUp = pass(COMMON + /* glsl */`in vec2 vUv; out vec4 o; uniform sampler2D t,b; uniform vec2 px; uniform float k;
      void main(){ vec3 c=texture(t,vUv).rgb*4.; c+=(texture(t,vUv+vec2(px.x,0.)).rgb+texture(t,vUv-vec2(px.x,0.)).rgb+texture(t,vUv+vec2(0.,px.y)).rgb+texture(t,vUv-vec2(0.,px.y)).rgb)*2.; c+=texture(t,vUv+px).rgb+texture(t,vUv-px).rgb+texture(t,vUv+px*vec2(1.,-1.)).rgb+texture(t,vUv+px*vec2(-1.,1.)).rgb; o=vec4(texture(b,vUv).rgb+c/16.*k,1.); }`, { t: { value: null }, b: { value: null }, px: { value: new T.Vector2() }, k: { value: 1 } });
    this.post = { uASc: { value: new T.Vector2(1, 1) }, uExp: { value: 1 }, uFlash: { value: new T.Vector4(1, 1, 1, 0) }, uShock: { value: [0, 1, 2].map(() => new T.Vector4()) }, uShockR: { value: [0, 1, 2].map(() => new T.Vector4()) }, uBlur: { value: new T.Vector4(0.5, 0.5, 0, 0) }, uInk: { value: 0 }, uInkP: { value: new T.Vector4(.5, .5, 0, 0) }, uCA: { value: 0 }, uVig: { value: 1 }, uTint: { value: new T.Vector4(1, 1, 1, 0) }, uSunS: { value: new T.Vector4() }, uSpeed: { value: new T.Vector4(0.5, 0.5, 0, 0) }, uGrain: { value: 0.5 }, uAsp: { value: 2 } };
    this.pOut = pass(COMMON + /* glsl */`in vec2 vUv; out vec4 o; uniform float uToon; uniform sampler2D t,b,tA; uniform vec2 px,uASc; uniform float uExp,uInk,uCA,uVig,uTime,uGrain,uAsp; uniform float uSharp; uniform vec4 uFlash,uShock[3],uShockR[3],uBlur,uTint,uSunS,uSpeed,uInkP;
      vec3 aces(vec3 x){ const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777), B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); vec3 v=A*x; v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.4329510)+.238081); return clamp(B*v,0.,1.); }
      vec3 tm(vec3 c){ return c/(1.+max(c.r,max(c.g,c.b))); } vec3 un(vec3 s){ return s/max(1.-max(s.r,max(s.g,s.b)),.012); }
      #ifdef CLEAR
      vec3 T_(vec2 p){ return un(texture(t,p).rgb); }
      #else
      vec3 T_(vec2 p){ return texture(t,p).rgb; }
      #endif
      vec3 fx(vec2 uv){ // edge smoothing for the lower settings
        #ifdef CLEAR
        // it comes at full size already. A touch of sharpening, less where there's contrast enough, and never past what the neighbours show
        vec3 m=texture(t,uv).rgb, a=texture(t,uv-vec2(0.,px.y)).rgb, b2=texture(t,uv-vec2(px.x,0.)).rgb, d=texture(t,uv+vec2(px.x,0.)).rgb, e=texture(t,uv+vec2(0.,px.y)).rgb; vec3 lo=min(min(a,b2),min(d,e)), hi=max(max(a,b2),max(d,e)); vec3 h1=min(lo,m)/max(4.*hi,vec3(1e-3)), h2=(1.-max(hi,m))/min(4.*lo-4.,vec3(-1e-3)); vec3 l3=max(-h1,h2); float lb=clamp(max(l3.r,max(l3.g,l3.b)),-.1875,0.)*uSharp; return un(clamp((lb*(a+b2+d+e)+m)/(4.*lb+1.),0.,.988));
        #elif defined(FXAA)
        vec3 m=texture(t,uv).rgb; vec3 W=vec3(.299,.587,.114); float lm=log2(1.+dot(m,W)); float a=log2(1.+dot(texture(t,uv+px*vec2(-1.,-1.)).rgb,W)),b2=log2(1.+dot(texture(t,uv+px*vec2(1.,-1.)).rgb,W)),c=log2(1.+dot(texture(t,uv+px*vec2(-1.,1.)).rgb,W)),d=log2(1.+dot(texture(t,uv+px*vec2(1.,1.)).rgb,W));
        float mn=min(lm,min(min(a,b2),min(c,d))),mx=max(lm,max(max(a,b2),max(c,d))); if(mx-mn<max(.03,mx*.1)) return m; vec2 dr=vec2(-((a+b2)-(c+d)),(a+c)-(b2+d)); float rd=max((a+b2+c+d)*.03,.01), rc=1./(min(abs(dr.x),abs(dr.y))+rd); dr=clamp(dr*rc,-8.,8.)*px; vec3 A=.5*(texture(t,uv+dr*(-1./6.)).rgb+texture(t,uv+dr*(1./6.)).rgb); vec3 B=A*.5+.25*(texture(t,uv-dr*.5).rgb+texture(t,uv+dr*.5).rgb); float lb=log2(1.+dot(B,W)); return lb<mn||lb>mx?A:B;
        #else
        // the picture is worked out smaller than the screen and enlarged here: a curve through sixteen neighbours, then a touch of sharpening, so ink stays ink
        vec2 p=uv/px, c=floor(p-.5)+.5, f=p-c, f2=f*f, f3=f2*f; const float S=.62; vec2 w0=-S*f3+2.*S*f2-S*f, w1=(2.-S)*f3+(S-3.)*f2+1., w2=(S-2.)*f3+(3.-2.*S)*f2+S*f, w3=S*f3-S*f2, w=w1+w2, tc=(c+w2/w)*px, t0=(c-1.)*px, t3=(c+2.)*px;
        vec3 m=tm(texture(t,tc).rgb), a=tm(texture(t,vec2(tc.x,t0.y)).rgb), b2=tm(texture(t,vec2(t0.x,tc.y)).rgb), d=tm(texture(t,vec2(t3.x,tc.y)).rgb), e=tm(texture(t,vec2(tc.x,t3.y)).rgb); float k0=w.x*w.y, k1=w.x*w0.y, k2=w0.x*w.y, k3=w3.x*w.y, k4=w.x*w3.y; vec3 s=(m*k0+a*k1+b2*k2+d*k3+e*k4)/(k0+k1+k2+k3+k4); vec3 lo=min(m,min(min(a,b2),min(d,e))), hi=max(m,max(max(a,b2),max(d,e))), av=(a+b2+d+e)*.25; s+=(m-av)*.22; vec3 g=(hi-lo)*.10; s=clamp(s,max(lo-g,0.),min(hi+g,vec3(.985))); return s/max(1.-max(s.r,max(s.g,s.b)),.012);
        #endif
      }
      void main(){ vec2 uv=vUv; for(int i=0;i<3;i++){ if(uShockR[i].y<=0.) continue; vec2 e=(uv-uShock[i].xy)*vec2(uAsp,1.); float r=length(e), w=uShockR[i].z, x=(r-uShockR[i].x)/w; if(abs(x)<1.){ float k=cos(x*1.5708); uv-=e/max(r,1e-3)/vec2(uAsp,1.)*k*k*uShockR[i].y*sin(-x*3.14159)*1.3; } }
        vec3 c; vec2 dv=uv-uBlur.xy; float bl=uBlur.z*smoothstep(uBlur.w,uBlur.w+.55,length(dv*vec2(uAsp,1.)));
        if(bl>.002){ c=vec3(0.); float j=ign(gl_FragCoord.xy+uTime*61.); for(int i=0;i<9;i++){ float f=(float(i)+j)/9.; vec2 p=uv-dv*bl*f; vec3 s=T_(p); c+=s; } c/=9.; }
        else if(uCA>.0001){ vec2 k=dv*uCA; vec3 r0=T_(uv+k), g0=T_(uv), b0=T_(uv-k); c=vec3(r0.r,g0.g,b0.b); } else c=fx(uv);
        if(odd(c.x)||odd(c.y)||odd(c.z)) { vec3 q0=T_(uv+px*vec2(2.,0.)), q1=T_(uv-px*vec2(2.,0.)), q2=T_(uv+px*vec2(0.,2.)), q3=T_(uv-px*vec2(0.,2.)); c=.25*(fin(q0)+fin(q1)+fin(q2)+fin(q3)); }
        c+=texture(b,uv).rgb*mix(.115,.072,uToon);
        // sun shafts and glow when it is in view
        if(uSunS.z>.001){ vec2 sv=(uv-uSunS.xy)*vec2(uAsp,1.); c+=vec3(1.,.78,.52)*uSunS.z*(.16*exp(-dot(sv,sv)*5.)); }
        c*=uExp; c=mix(c,c*uTint.rgb,uTint.a);
        float vg=length((vUv-.5)*vec2(1.05,1.)); c*=1.-uVig*.42*smoothstep(.35,.95,vg);
        if(uSpeed.z>.01){ vec2 e=(vUv-uSpeed.xy)*vec2(uAsp,1.); float a=atan(e.y,e.x), r=length(e); float n=hash12(vec2(floor(a*58.),floor(uTime*22.))); float ln=smoothstep(.80,1.,n)*smoothstep(uSpeed.w,uSpeed.w+.5,r)*(1.-abs(fract(a*58.)-.5)*2.); c+=ln*uSpeed.z*vec3(.85,.92,1.); }
        c=mix(c,uFlash.rgb*4.,uFlash.a);
        c=aces(c*.92); c=pw(c,vec3(1./2.2));
        // grade: cool shadows, warm lights, gentle curve
        float l=dot(c,vec3(.299,.587,.114)); c+=mix(vec3(.012,.004,.030),vec3(.020,.006,-.022),smoothstep(.15,.85,l))*(1.-abs(l-.5)*.6); c=mix(vec3(l),c,mix(1.09,1.34,uToon)); c=mix(c,c*c*(3.-2.*c),mix(.20,.12,uToon)); c=max(c,0.); if(uToon>.5) c=pw(c,vec3(.92));
        // the impact frame: for a blink the world is only paper and ink
        if(uInk>.001){ float m=smoothstep(.2,.6,texture(tA,vUv*uASc).a-1.), dl=0.; for(int i=0;i<12;i++){ float q=float(i)*.5236; dl=max(dl,texture(tA,(vUv+vec2(cos(q)/uAsp,sin(q))*.0125)*uASc).a-1.); } dl=smoothstep(.2,.6,dl); vec2 e=(vUv-uInkP.xy)*vec2(uAsp,1.); float r=length(e), a=atan(e.y,e.x)/6.2831853+.5; float N=34., id=floor(a*N), f=abs(fract(a*N)-.5)*2., h=hash12(vec2(id,uInkP.z)), h2=hash12(vec2(id+7.,uInkP.z)); float w=h*.95*smoothstep(.10+.28*h2,.95,r); float ray=smoothstep(w+.04,w-.04,f)*step(.02,w); float N2=13., id2=floor(a*N2), f2=abs(fract(a*N2)-.5)*2.; float star=smoothstep(.006,-.006,r-mix(.10+.16*hash12(vec2(id2,uInkP.z+3.)),.05,pw(f2,.6))); bool inv=uInk>1.5; vec3 paper=inv?vec3(.02,.01,.04):uInkP.w>.5?vec3(1.,.90,.72):vec3(.90,.97,1.), ink=inv?vec3(1.):vec3(.03,.01,.05); vec3 q=mix(paper,ink,max(ray,star*.0)); q=mix(q,inv?vec3(1.):vec3(1.,.22,.10),star); q=mix(q,paper,dl); q=mix(q,ink,m); c=q; }
        c+=(hash12(gl_FragCoord.xy+fract(uTime)*311.)-.5)*(.028*uGrain); o=vec4(c,1.); }`, { t: { value: null }, b: { value: null }, tA: { value: null }, uSharp: { value: .55 }, px: { value: new T.Vector2() }, uTime: this.g.uTime, uToon: this.g.uToon, ...this.post }, { mat: { defines: this.q.clear ? { CLEAR: 1 } : this.q.msaa ? {} : { FXAA: 1 } } }); if (this.q.clear) this.clear = new Clear(this, pass);
  }

  size(w, h, ow = w, oh = h) {                          // w,h: picture size actually worked out; ow,oh: size it is shown at
    w = Math.max(64, Math.round(w)); h = Math.max(64, Math.round(h)); ow = Math.max(w, Math.round(ow)); oh = Math.max(h, Math.round(oh)); if (this.ow !== ow || this.oh !== oh) { this.ow = ow; this.oh = oh; this.clear?.size(ow, oh); this.r.setPixelRatio(1); this.r.setSize(ow, oh, false); } if (this.W === w && this.H === h) return; this.W = this.w = w; this.H = this.h = h; this.ds = 1; this.post.uASc.value.set(1, 1);
    if (this.main) { this.main.depthTexture?.dispose(); this.main.dispose(); }
    this.main = rt(w, h, { depthBuffer: true, samples: this.clear ? 0 : this.q.msaa || 0, ...this.clear && { depthTexture: new T.DepthTexture(w, h, T.UnsignedIntType), minFilter: T.NearestFilter, magFilter: T.NearestFilter } }); this.g.uRes.value.set(w, h);
    const cs = (this.q.cloudScale || 0.3) * (this.clear ? Math.min(1.5, Math.sqrt(ow / w)) : 1); this.tCloud.setSize(Math.max(32, Math.round(w * cs)), Math.max(32, Math.round(h * cs)));
    let a = w >> 1, b = h >> 1; for (let i = 0; i < this.nb; i++) { this.bloom[i].setSize(Math.max(2, a), Math.max(2, b)); if (i < this.nb - 1) this.bloomU[i].setSize(Math.max(2, a), Math.max(2, b)); a >>= 1; b >>= 1; }
    this.cam.aspect = w / h;
  }

  // paint a smaller or larger part of the same canvas, from one picture to the next. Nothing is made anew, so it costs nothing to change, and Clear makes the screen's own size out of whatever it gets
  dial(s) { if (!this.clear || !this.main) return; s = Math.min(1, Math.max(.5, s)); const w = Math.max(64, Math.round(this.W * s)), h = Math.max(64, Math.round(this.H * s)); this.ds = s; if (w === this.w && h === this.h) return; this.w = w; this.h = h; const m = this.main; m.viewport.set(0, 0, w, h); m.scissor.set(0, 0, w, h); m.scissorTest = w < this.W; this.g.uRes.value.set(w, h); this.post.uASc.value.set(w / this.W, h / this.H); }

  frame(dt, hooks = {}) {
    const g = this.g, cam = this.cam, r = this.r; r.info.reset();
    cam.position.set(0, 0, 0); cam.updateProjectionMatrix(); cam.updateMatrixWorld(true); this.clear?.nudge(cam, this.w, this.h); g.uCam.value.set(this.camW.x, this.camW.y, this.camW.z);
    const inv = this.pCloud.u.uInv.value; inv.copy(cam.projectionMatrixInverse).premultiply(new T.Matrix4().extractRotation(cam.matrixWorld)); this.bg.u.uInv.value.copy(inv);
    const hk = Math.max((this.camW.y - g.uSea.value) * 1e-3, 0.002); if (Math.abs(hk - this.skyH) > hk * 0.004) { this.skyH = hk; this.pSky.u.uH.value = hk; this.run(this.pSky, this.tSky); }
    g.uCloudOver.value = hk > 1.9 ? 1 : 0; this.pCloud.u.uMaxD.value = hk < 1.4 ? 40 : Math.min(45 + hk * 4, 90); this.pCloud.u.uJit.value = this.q.jitter ? (this.n = ((this.n || 0) + 1) % 8) : 0;
    if (hk < 14) this.run(this.pCloud, this.tCloud); else { r.setRenderTarget(this.tCloud); r.setClearColor(0, 1); r.clear(true, false, false); }
    if (hooks.before) hooks.before();
    r.setRenderTarget(this.main); r.setClearColor(0, 1); r.clear(true, true, false); r.render(this.scene, cam);
    const big = this.clear?.run(hooks.who); let src = big ? big.texture : this.main.texture, sw = this.w, sh = this.h; const D = this.pDown, U = this.pUp;
    for (let i = 0; i < this.nb; i++) { D.u.t.value = src; D.u.px.value.set(1 / sw, 1 / sh); D.u.first.value = i ? 0 : big ? 2 : 1; this.run(D, this.bloom[i]); src = this.bloom[i].texture; sw = this.bloom[i].width; sh = this.bloom[i].height; }
    let up = this.bloom[this.nb - 1]; for (let i = this.nb - 2; i >= 0; i--) { U.u.t.value = up.texture; U.u.b.value = this.bloom[i].texture; U.u.px.value.set(1 / up.width, 1 / up.height); U.u.k.value = 1.05; this.run(U, this.bloomU[i]); up = this.bloomU[i]; }
    const O = this.pOut; O.u.tA.value = this.main.texture; O.u.t.value = big ? big.texture : this.main.texture; O.u.b.value = up.texture; if (big) O.u.px.value.set(1 / this.ow, 1 / this.oh); else O.u.px.value.set(1 / this.w, 1 / this.h); O.u.uAsp.value = this.w / this.h;
    const sv = g.uSun.value.clone().applyMatrix4(cam.matrixWorldInverse); if (sv.z < 0) { const p = sv.clone().applyMatrix4(cam.projectionMatrix); const m = Math.max(Math.abs(p.x), Math.abs(p.y)); O.u.uSunS.value.set(p.x * 0.5 + 0.5, p.y * 0.5 + 0.5, Math.max(0, 1 - Math.max(0, m - 0.8) * 1.6) * (1 - g.uNight.value.x), 0); } else O.u.uSunS.value.z = 0;
    this.run(O, null);
  }
}

// ---------------------------------------------------------------- clouds: a shell of cumulus between CB and CT (km above the sea)
export const CLOUDS = /* glsl */`
uniform sampler3D tN3; uniform float uCover; uniform vec4 uHole[4], uHoleC[4], uHoleP[4];
const float CB=1.35, CT=2.75; const float SUNL=13.0;
float rem(float x,float a,float b,float c,float d){ return c+clamp((x-a)/(b-a),0.,1.)*(d-c); }
float cover2(vec2 p){ float a=texture(tN3,vec3(p*.043+vec2(.13,.41),.21)).a, b=texture(tN3,vec3(p*.13+vec2(uTime*.0004,0.),.63)).a; return a*.62+b*.38; }
float cloudD(vec3 p, out float hn, bool detail){
  hn=(p.y-CB)/(CT-CB); if(hn<=0.||hn>=1.) return 0.; float lift=0., cut=1.;
  for(int i=0;i<4;i++){ if(uHole[i].z<=0.) continue; vec2 e=p.xz-uHole[i].xy; float r=length(e), R=uHole[i].z, w=uHole[i].w; cut*=smoothstep(R*.80,R*1.06,r+(texture(tN3,vec3(e*.9,p.y*.5)).g-.5)*R*.22); float x=(r-R)/w; lift+=uHoleP[i].x*exp(-x*x*1.4)*step(-1.2,x); if(uHoleP[i].y!=0.){ float a=uHoleP[i].y*exp(-r/(R*2.2)); float c=cos(a), s=sin(a); p.xz=uHole[i].xy+mat2(c,-s,s,c)*e; } }
  hn=clamp(hn-lift*.5,0.,1.);
  float cv=cover2(p.xz); cv=rem(cv,.80-uCover*.72,1.02-uCover*.55,0.,1.)*cut; if(cv<=.01) return 0.;
  float top=.30+.70*cv; float pr=smoothstep(0.,.10,hn)*(1.-smoothstep(top*.55,top,hn));
  vec4 n=texture(tN3,vec3(p.x,p.y*1.15,p.z)*.42+vec3(uTime*.0006,0.,0.)); float d=rem(n.r*pr,1.-cv*.88,1.,0.,1.);
  if(d<=0.) return 0.; if(detail){ vec4 m=texture(tN3,p*1.85+vec3(0.,-uTime*.0010,0.)); float e=mix(1.-m.g,m.g,sat(hn*5.)); d=rem(d,e*.40,1.,0.,1.); vec4 q=texture(tN3,p*5.3); d=rem(d,q.b*.24,1.,0.,1.); }
  return d*cv*1.6; }
vec3 holeGlow(vec3 p){ vec3 s=vec3(0.); for(int i=0;i<4;i++){ if(uHoleC[i].a<=0.) continue; vec3 c=vec3(uHole[i].x,uHoleP[i].z,uHole[i].y); float r=length((p-c)*vec3(1.,1.2,1.)); float g=uHoleC[i].a*exp(-r/uHoleP[i].w); s+=uHoleC[i].rgb*g; } return s; }
`;

// ---------------------------------------------------------------- the sea and everything beyond the detailed ground
// the sun never moves, so what the air takes out of its light on the way down is one colour, worked out here
const SUNAIR = (() => { const mu = .5 / Math.hypot(.78, .5, .44), r = 6360.05, R = 6460, d = -r * mu + Math.sqrt(r * r * (mu * mu - 1) + R * R), s = [0, 0, 0], N = 200, dt = d / N; for (let i = 0; i < N; i++) { const t = (i + .5) * dt, h = Math.max(0, Math.sqrt(r * r + t * t + 2 * r * mu * t) - 6360), a = Math.exp(-h / 8), m = Math.exp(-h / 1.2), o = Math.max(0, 1 - Math.abs(h - 25) / 15); [5.802, 13.558, 33.1].forEach((b, k) => s[k] += (b * 1e-3 * a + (3e-3 + .36e-3) * m + [.650, 1.881, .085][k] * 1e-3 * o) * dt); } return s.map(x => Math.exp(-x).toFixed(5)); })();
export const OCEAN = /* glsl */`
const vec3 SUNAIR=vec3(${SUNAIR.join(',')});
#ifndef TOON_U
#define TOON_U
uniform float uToon;
#endif
uniform sampler2D tWater;
vec3 wtx(vec2 p){ return texture(tWater,p).xyz; }
#ifndef DET_U
#define DET_U
uniform sampler2D tDet;
#endif
// drawn sea: flat colour that steps from turquoise to navy, two drifting nets of foam close by, broken lines of light further out
vec3 seaToon(vec3 rel, vec3 d, float dist, float depth, float foamIn){
  vec2 w=rel.xz+uCam.xz; float t=uTime; const mat2 RO=mat2(.80,.60,-.60,.80); float f1=exp(-dist/75.), f2=exp(-dist/520.), f3=exp(-dist/3800.); vec2 wp=(wtx(w/29.+t*vec2(.012,.007)).xy-.5);
  vec4 b=texture(tN3,vec3(RO*w*.0074+wp*.06-t*vec2(.0012,.0019),t*.013+.4)), c=texture(tN3,vec3(w*vec2(.0011,.0019)+t*.0004,.2)); vec2 g=(wtx(w/9.5+t*vec2(.045,.02)).xy-.5)*.30*f1+(wtx(w.yx/31.+t*vec2(-.020,.026)).yx-.5)*.34*f2+(wtx(w/143.+t*vec2(.008,-.010)).xy-.5)*.30*f3; vec3 n=normalize(vec3(g.x,1.,g.y)); float nv=max(dot(n,-d),.02);
  // the swell the fighters ride on, lit from one side
  float sw=.45*cos(w.x*.16+t*1.1+sin(w.y*.05))*.16*.78-.35*cos(w.y*.21-t*1.4)*.21*.44; float h=(b.a-.5)*1.2*f2+(c.a-.5)*.9-sw*5.*exp(-dist/260.); float aw=fwidth(h)*.8+.004;
  float k=1.-exp(-depth*.050); vec3 body=mix(mix(vec3(.022,.335,.365),vec3(.010,.190,.385),smoothstep(.12,.55,k)),vec3(.008,.095,.275),smoothstep(.50,1.,k)); body*=1.+.34*smoothstep(.10-aw,.10+aw,h)-.24*smoothstep(-.07+aw,-.07-aw,h);
  float F=.02+.98*pw(1.-nv,4.6); vec3 r=reflect(d,n); r.y=abs(r.y)+.06; vec3 col=mix(body*2.45,skyL(normalize(r))*1.02,sat(F*.80));
  vec3 hv=normalize(uSun-d); float gl=dot(n,hv); col=mix(col,vec3(2.9,2.75,2.35),smoothstep(.9950,.9962,gl)*(.35+.65*f3));
  float e1=texture(tDet,w/14.+wp*.42+t*vec2(.0065,.0035)).r, e2=texture(tDet,RO*w/9.-wp*.36-t*vec2(.0050,.0075)).r, q1=fwidth(e1)*.8+.012, q2=fwidth(e2)*.8+.012; float th=.020+.20*sat(1.-e2*3.2)+.10*smoothstep(.02,.22,h); float net=smoothstep(th+q1,th-q1,e1)*f1, thin=smoothstep(.03+q2,.03-q2,e2)*f1*.35; float w2=fwidth(b.g)*.9+.006, far=smoothstep(.31+w2,.31-w2,b.g)*smoothstep(-.02,.06,h)*(1.-f1)*f2; float edge=smoothstep(.50,.56,foamIn+(.5-e1)*.35);
  col=mix(col,vec3(1.25,2.05,2.2),max(max(net*.72,thin),far*.5)); return mix(col,vec3(2.35,2.5,2.55),edge*.92); }
vec3 seaReal(vec3 rel, vec3 d, float dist, float depth, float foamIn){
  vec2 w=rel.xz+uCam.xz; vec2 s1=wtx(w/9.5+vec2(uTime*.045,uTime*.02)).xy-.5, s2=wtx(w/31.+vec2(-uTime*.020,uTime*.026)).yx-.5, s3=wtx(w/143.+vec2(uTime*.008,-uTime*.010)).xy-.5, s4=wtx(w/910.+uTime*.0012).xy-.5;
  float f1=exp(-dist/90.), f2=exp(-dist/420.), f3=exp(-dist/2600.), f4=exp(-dist/16000.); vec2 g=s1*.55*f1+s2*.60*f2+s3*.50*f3+s4*.30*f4;
  vec3 n=normalize(vec3(g.x,1.,g.y)); float rough=mix(.035,.24,1.-exp(-dist/900.)); vec3 v=-d; float nv=max(dot(n,v),.02);
  float F=.02+.98*pw(1.-nv,5.)*exp(-rough*2.1); vec3 r=reflect(d,n); r.y=abs(r.y)+rough*.18; r=normalize(r); vec3 refl=skyL(r);
  vec3 sunC=SUNAIR*SUNL; vec3 h=normalize(v+uSun); float nh=max(dot(n,h),0.), a=max(rough*rough*1.6,.0006), D=a/(PI*pw(nh*nh*(a-1.)+1.,2.)); float glint=D*.25*(.02+.98*pw(1.-max(dot(v,h),0.),5.));
  vec3 sky=skyL(vec3(0.,1.,0.)); vec3 lit=sunC*uSun.y*.32+sky*.9; vec3 deep=vec3(.0045,.030,.060), mid=vec3(.012,.135,.165), sh=vec3(.10,.40,.36); float k=1.-exp(-depth*.085), k2=1.-exp(-depth*.020); vec3 body=mix(mix(sh,mid,k),deep,k2)*lit; body+=vec3(.0,.05,.05)*sat(s2.x*2.+s3.y)*f2*lit*.25;
  vec3 c=mix(body,refl,F)+sunC*glint*.55; float fm=foamIn; float cap=smoothstep(.40,.62,s3.x+s2.y*.6+s4.x*.5)*f3*.35; fm=sat(fm+cap*smoothstep(.45,.75,wtx(w/6.).z)); c=mix(c,lit*vec3(.66,.70,.72),fm); return c; }
vec4 cloudAt(sampler2D t, vec2 cu){ vec2 cp=1.05/vec2(textureSize(t,0)), cx=vec2(cp.x*1.75,0.), cy=vec2(0.,cp.y*1.75); return .20*texture(t,cu)+.125*(texture(t,cu+cp)+texture(t,cu-cp)+texture(t,cu+vec2(cp.x,-cp.y))+texture(t,cu+vec2(-cp.x,cp.y)))+.075*(texture(t,cu+cx)+texture(t,cu-cx)+texture(t,cu+cy)+texture(t,cu-cy)); }
// painted clouds: the soft picture is small, but its edge can be cut clean at full size, and its light falls into a few flat tones
vec4 paint(vec4 cl, float hk){ float a=1.-cl.a, in_=max(smoothstep(.9,1.25,hk)*(1.-smoothstep(2.75,2.95,hk)),step(.01,uNight.x)); if(uToon<.5||a<=.004||in_>=1.) return cl; vec3 k=cl.rgb/max(a,.004); float w=fwidth(a)*.8+.045, A=smoothstep(.36-w,.36+w,a), l=max(dot(k,vec3(.30,.50,.20)),1e-3), mx=max(k.r,max(k.g,k.b)), hue=smoothstep(.25,.55,(mx-min(k.r,min(k.g,k.b)))/max(mx,1e-3));
  float s1=smoothstep(.74,.92,l), s2=smoothstep(1.35,1.60,l), s3=smoothstep(2.30,2.60,l); vec3 t=mix(vec3(.40,.50,.78),vec3(.66,.78,1.08),s1); t=mix(t,vec3(1.38,1.44,1.58),s2); t=mix(t,vec3(2.85,2.72,2.52),s3); t=mix(t,k,max(hue,.10)); return mix(vec4(t*A,1.-A),cl,in_); }
// from high up the drawing gives way to the real thing
vec3 seaShade(vec3 rel, vec3 d, float dist, float depth, float foamIn){ float k=uToon>.5?smoothstep(3500.,8000.,dist):1.; vec3 a=vec3(0.), b=vec3(0.); if(k<1.) a=seaToon(rel,d,dist,depth,foamIn); if(k>0.) b=seaReal(rel,d,dist,depth,foamIn); return mix(a,b,k); }
`;
