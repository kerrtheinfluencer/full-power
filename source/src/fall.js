// how the part above the break falls. p: from the foot of the rock. f: which way (x,z), how (0 topples, 1 sinks), how fast. h: how high the break is, t: seconds since. Shared with the big rocks
export const FALL = /* glsl */`
vec3 tip(vec3 q, vec2 d, float a){ vec3 x=vec3(d.y,0.,-d.x); float c=cos(a), s=sin(a); return q*c+cross(x,q)*s+x*dot(x,q)*(1.-c); }
vec3 falling(vec3 p, vec4 f, float h, float t, bool turn){ if(turn) return f.z<.5?tip(p,f.xy,min(1.5,.95*t*t*f.w*f.w)):tip(p,f.xy,.10*t); vec3 q=p-vec3(0.,h,0.); float drop;
  if(f.z<.5){ float k=t*f.w; drop=min(11.*t*t,h+.4); q=tip(q,f.xy,min(1.5,.95*k*k)); q.xz+=f.xy*7.*(1.-exp(-1.3*t)); } else { drop=6.2*t*t; q=tip(q,f.xy,.10*t); q.xz+=f.xy*1.6*t; }
  return q+vec3(0.,h-drop,0.); }
`;
