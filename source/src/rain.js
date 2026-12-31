// Rain: a box of falling streaks that goes along with the camera, and what they do where they land.
import * as T from 'three'; import { COMMON, raw } from './glsl.js';
export class Rain {
  constructor(G) {
    this.G = G; const N = this.N = 900, g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('s0', new T.InstancedBufferAttribute(Float32Array.from({ length: N * 4 }, Math.random), 4)); g.instanceCount = 0; this.g = g;
    const m = this.m = new T.Mesh(g, raw({ glslVersion: T.GLSL3, transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, uniforms: this.u = { ...G.g, uW: { value: new T.Vector3(1.5, 0, .5) }, uAmt: { value: 0 } },
      vertexShader: COMMON + /* glsl */`in vec3 position; in vec4 s0; uniform mat4 projectionMatrix,viewMatrix; uniform vec3 uCam,uW; uniform float uTime; out float vK; out float vD; void main(){ const vec3 B=vec3(26.,15.,26.); vec3 v=vec3(uW.x,-17.-3.*s0.w,uW.z); vec3 p=mod(s0.xyz*B+v*uTime-uCam,B)-B*.5; p.y+=2.; vec3 d=normalize(v), s=normalize(cross(d,normalize(p+1e-3))); float l=.55+.5*s0.w; vD=length(p); vec3 q=p+d*l*(position.y-.5)+s*position.x*(.004+.0009*vD); vK=position.y; gl_Position=projectionMatrix*viewMatrix*vec4(q,1.); }`,
      fragmentShader: COMMON + /* glsl */`in float vK,vD; out vec4 o; uniform float uAmt; void main(){ float a=.42*uAmt*smoothstep(0.,.3,vK)*smoothstep(1.,.8,vK)*smoothstep(1.2,3.,vD)*smoothstep(13.,8.,vD); o=vec4(vec3(.78,.88,1.)*1.5*a,a); }` })); m.frustumCulled = false; m.renderOrder = 120; m.visible = false; G.scene.add(m); this.k = 0;
  }
  set(k) { this.k = k; this.m.visible = k > 0; this.g.instanceCount = Math.round(this.N * Math.min(1, k)); this.u.uAmt.value = Math.min(1, k); }
  update(dt, fx, g) { if (!this.k) return; const c = this.G.camW, f = g.cam.ff || [0, 0, 1]; for (let i = 0; i < 3 * this.k; i++) { const a = Math.random() * 6.28, r = 2 + Math.random() * 11, x = c.x + f[0] * 7 + Math.cos(a) * r, z = c.z + f[2] * 7 + Math.sin(a) * r, y = g.sim.x.floor_at(x, z); if (g.sim.x.water_at(x, z) > 0) { if (Math.random() < .5) fx.ripple([x, 0, z], .12); } else fx.drops([x, y, z], 1, 1, 1.6, .05, y); } }
}
