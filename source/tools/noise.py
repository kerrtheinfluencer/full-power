import numpy as np
from numba import njit, prange

@njit(inline='always')
def _h(ix, iy, iz, s):
    n = (ix * 374761393 + iy * 668265263 + iz * 2147483647 % 1274126177 + s * 1103515245) & 0xffffffff
    n = ((n ^ (n >> 13)) * 1274126177) & 0xffffffff
    n = ((n ^ (n >> 16)) * 2246822519) & 0xffffffff
    return n ^ (n >> 15)

@njit(inline='always')
def _g(h, x, y, z):
    h = h & 15
    u = x if h < 8 else y
    v = y if h < 4 else (x if (h == 12 or h == 14) else z)
    return (u if (h & 1) == 0 else -u) + (v if (h & 2) == 0 else -v)

@njit(inline='always')
def gn(x, y, z, s=0):
    ix = int(np.floor(x)); iy = int(np.floor(y)); iz = int(np.floor(z))
    fx = x - ix; fy = y - iy; fz = z - iz
    u = fx*fx*fx*(fx*(fx*6-15)+10); v = fy*fy*fy*(fy*(fy*6-15)+10); w = fz*fz*fz*(fz*(fz*6-15)+10)
    def_ = 0.0
    a = _g(_h(ix,iy,iz,s),fx,fy,fz); b = _g(_h(ix+1,iy,iz,s),fx-1,fy,fz)
    c = _g(_h(ix,iy+1,iz,s),fx,fy-1,fz); d = _g(_h(ix+1,iy+1,iz,s),fx-1,fy-1,fz)
    e = _g(_h(ix,iy,iz+1,s),fx,fy,fz-1); f = _g(_h(ix+1,iy,iz+1,s),fx-1,fy,fz-1)
    g = _g(_h(ix,iy+1,iz+1,s),fx,fy-1,fz-1); h = _g(_h(ix+1,iy+1,iz+1,s),fx-1,fy-1,fz-1)
    x1 = a+u*(b-a); x2 = c+u*(d-c); x3 = e+u*(f-e); x4 = g+u*(h-g)
    y1 = x1+v*(x2-x1); y2 = x3+v*(x4-x3)
    return (y1+w*(y2-y1))*0.97

@njit(inline='always')
def fbm(x, y, z, o, s=0, gain=0.5, lac=2.03):
    a = 0.5; t = 0.0
    for i in range(o):
        t += a*gn(x, y, z, s+i*17); x *= lac; y *= lac; z *= lac; a *= gain
    return t

@njit(inline='always')
def ridged(x, y, z, o, s=0):
    a = 0.5; t = 0.0
    for i in range(o):
        n = 1.0-abs(gn(x, y, z, s+i*31)); t += a*n*n; x *= 2.07; y *= 2.07; z *= 2.07; a *= 0.5
    return t

@njit(inline='always')
def ss(a, b, x):
    t = (x-a)/(b-a)
    if t < 0: t = 0.0
    if t > 1: t = 1.0
    return t*t*(3-2*t)

@njit(inline='always')
def mix(a, b, t): return a+(b-a)*t
