// What stands between you and them while you guard, and how much of it is left. Whole, it's a clear curved pane in your own colour. Every hit it takes runs cracks out from where it landed,
// then it goes amber, then red, and bits of it fall out. When it's spent it bursts
import * as T from 'three'; import { COMMON, raw } from './glsl.js';
const VS = COMMON + /* glsl */`in vec2 position; uniform mat4 projectionMatrix, viewMatrix; uniform vec4 uAt, uSize; uniform vec4 uHow; out vec2 vU; out vec3 vR, vN;
void main(){ vU=position; float a=position.x*1.18, e=position.y*.92, r=uSize.x*(1.+uHow.z*.55); vec3 n=vec3(sin(a)*cos(e),sin(e),cos(a)*cos(e)); float c=cos(uAt.w), s=sin(uAt.w); vec3 w=vec3(n.x*c+n.z*s,n.y,n.z*c-n.x*s); vR=uAt.xyz+w*vec3(r,r*uSize.y,r); vN=w; gl_Position=projectionMatrix*viewMatrix*vec4(vR,1.); }`;
// uHow: what's left of it, how lately it was hit, how far it has burst, how much of it is up. uHit: where the last hit landed
const FS = COMMON + /* glsl */`in vec2 vU; in vec3 vR, vN; out vec4 o; uniform vec4 uHow; uniform vec2 uHit; uniform vec3 uCol; uniform vec4 uMood; uniform float uTime;
vec2 h2(vec2 p){ return vec2(hash12(p),hash12(p+37.7)); }
// the lines between shattered pieces: how far from the nearest one, and which piece this is
vec3 shat(vec2 p){ vec2 i=floor(p), f=p-i; float a=9., b=9.; vec2 id=vec2(0.); for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y), q=g+h2(i+g)*.9+.05-f; float d=dot(q,q); if(d<a){ b=a; a=d; id=i+g; } else if(d<b) b=d; } return vec3(sqrt(b)-sqrt(a),id); }
void main(){ float k=uHow.x, gone=uHow.z, up=uHow.w; vec2 p=vU*vec2(1.25,1.); float rim=max(abs(vU.x),abs(vU.y)), corner=length(max(abs(vU)-vec2(.62),0.))/.38; float e=max((rim-.62)/.38*step(corner,0.),corner); if(e>1.||up<.01) discard;
  // six-sided cells, drawn thin
  vec2 q=p*5.2; const vec2 S=vec2(1.,1.7320508); vec2 a=mod(q,S)-S*.5, b=mod(q-S*.5,S)-S*.5, g=dot(a,a)<dot(b,b)?a:b; vec2 ag=abs(g); float hx=.5-max(ag.x,dot(ag,vec2(.5,.8660254))); vec2 cell=q-g; float fw=fwidth(hx)+.001, line=1.-smoothstep(.018,.018+fw*1.5,hx);
  float d=1.-k, lh=length(p-uHit*vec2(1.25,1.)); vec3 s1=shat(p*2.3+3.1), s2=shat(p*5.1+9.4); float r1=hash12(s1.yz)*.7+lh*.35, r2=hash12(s2.yz+5.)*.6+lh*.45;
  float w1=.012+.05*d, c1=(1.-smoothstep(w1,w1+.03,s1.x))*step(r1,d*1.55), c2=(1.-smoothstep(w1*.7,w1*.7+.03,s2.x))*step(r2,d*1.35-.28), crack=max(c1,c2*.8);
  // bits that have dropped out of it
  float lost=step(hash12(s2.yz+1.7)*.55+.02,(.42-k)*.9)*step(k,.42); if(gone>0.) lost=max(lost,step(hash12(s2.yz+8.),gone*1.25)); if(lost>.5&&c2<.5) discard;
  vec3 warn=mix(vec3(2.5,.22,.10),vec3(2.5,1.25,.18),smoothstep(.12,.45,k)), c=mix(warn,uCol,smoothstep(.42,.74,k)); float beat=k<.3?.75+.35*sin(uTime*(16.+20.*(.3-k))):1.;
  float fr=pw(1.-abs(dot(normalize(vR),vN)),2.2), edge=smoothstep(.72,.97,e)*(1.-smoothstep(.97,1.,e)), wave=uHow.y*exp(-pow(abs(lh-(1.-uHow.y)*1.7)*6.,2.));
  float A=.10+.34*fr+.30*line*(.35+.65*fr)+.75*edge+wave*.9+.10*uHow.y; vec3 col=c*(A*1.25)*beat; col=mix(col,vec3(3.2,3.1,2.9)*mix(vec3(1.),c*.5+.4,.45),crack*(.55+.45*uHow.y)); A=max(A,crack*.9); A=sat(A)*up*(1.-gone); col=mix(col,col*uMood.rgb,uMood.a*.5); o=vec4(col*up*(1.-gone),A*.62); }`;
export class Shields {
  constructor(G) { this.G = G; const N = 20, M = 14, p = [], ix = []; for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) p.push(i / N * 2 - 1, j / M * 2 - 1); for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i, b = a + N + 1; ix.push(a, a + 1, b, b, a + 1, b + 1); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(p), 2)); g.setIndex(ix); g.boundingSphere = new T.Sphere(new T.Vector3(), 1e5);
    this.s = [0, 1, 2, 3].map(() => { const u = { ...G.g, uAt: { value: new T.Vector4() }, uSize: { value: new T.Vector4() }, uHow: { value: new T.Vector4(1, 0, 0, 0) }, uHit: { value: new T.Vector2() }, uCol: { value: new T.Vector3(1, 1, 1) } }, m = new T.Mesh(g, raw({ glslVersion: T.GLSL3, uniforms: u, vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, blendEquation: T.AddEquation, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor })); m.frustumCulled = false; m.renderOrder = 106; m.visible = false; G.scene.add(m); return { m, u, up: 0, k: 1, hit: 0, gone: 0, was: false }; }); }
  // on: guarding now. k: what's left, 0 to 1. p: where they stand, yaw: which way they face, h: how tall, c: their colour
  set(i, on, k, p, yaw, h, c, dt) { const s = this.s[i]; if (!s) return; const broke = s.was && !on && k < .09; if (broke && !s.gone) s.gone = .001; if (on) s.gone = 0; s.was = on; if (s.gone) { s.gone += dt * 2.4; if (s.gone >= 1) { s.gone = 0; s.up = 0; } } else s.up += ((on ? 1 : 0) - s.up) * (1 - Math.exp(-dt * (on ? 26 : 14))); s.k += (k - s.k) * (1 - Math.exp(-dt * 18)); s.hit = Math.max(0, s.hit - dt * 3.2);
    const v = s.m.visible = !!p && (s.up > .02 || s.gone > 0); if (!v) return; const w = this.G.camW, u = s.u; u.uAt.value.set(p[0] - w.x, p[1] + h * .52 - w.y, p[2] - w.z, yaw); u.uSize.value.set(h * .56 + .28, 1.0, 0, 0); u.uHow.value.set(s.gone ? 0 : s.k, s.hit, s.gone, s.gone ? 1 : s.up); const m = Math.max(...c, .01); u.uCol.value.set(.25 + 1.5 * c[0] / m, .25 + 1.5 * c[1] / m, .25 + 1.5 * c[2] / m); }
  // something landed on it, from the way d
  hit(i, d, yaw) { const s = this.s[i]; if (!s) return; s.hit = 1; const a = d ? Math.atan2(-d[0], -d[2]) - yaw : 0; s.u.uHit.value.set(Math.max(-.7, Math.min(.7, Math.sin(a) * .7)), .05 + (Math.random() - .5) * .7); }
  burst(i) { const s = this.s[i]; if (s && !s.gone) { s.gone = .001; s.was = false; } }
  clear() { for (const s of this.s) { s.up = s.gone = s.hit = 0; s.k = 1; s.was = false; s.m.visible = false; } }
}
