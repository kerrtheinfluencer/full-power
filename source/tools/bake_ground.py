# Heights for the game (and for collisions), plus baked sun and sky shade on the ground, rocks included.
import numpy as np, json
from numba import njit, prange
from PIL import Image
from terrain import grid, height, farh, SEA
from rocks import sdf, PLACES, SHAPES, SUN
N, HALF, NF, HF = 640, 1200.0, 256, 14000.0
K = np.array([[SHAPES[p[0]][0], SHAPES[p[0]][1], p[1], p[2], p[3], np.cos(p[4]), np.sin(p[4]), p[5]] for p in PLACES], np.float64)
RAD = np.array([170.0*p[5] if p[0] == 'arch' else 115.0*p[5] for p in PLACES])

@njit(cache=True)
def rocksd(x, y, z, K, RAD):
    m = 60.0
    for i in range(len(K)):
        kind, s, px, py, pz, c, q, sc = K[i]
        dx = x-px; dz = z-pz; R = np.sqrt(dx*dx+dz*dz)-RAD[i]
        if R > m: continue
        if R > 6: m = min(m, R); continue
        lx = (c*dx-q*dz)/sc; lz = (q*dx+c*dz)/sc; ly = (y-py)/sc
        if ly > 100: m = min(m, (ly-95)*sc); continue
        m = min(m, sdf(lx, ly, lz, int(kind), int(s))*sc)
    return m

@njit(cache=True)
def smp(a, half, x, z):
    n = a.shape[0]; u = (x/half*0.5+0.5)*(n-1); v = (z/half*0.5+0.5)*(n-1)
    u = min(max(u, 0.0), n-1.001); v = min(max(v, 0.0), n-1.001); i = int(u); j = int(v); fu = u-i; fv = v-j
    return (a[j, i]*(1-fu)+a[j, i+1]*fu)*(1-fv)+(a[j+1, i]*(1-fu)+a[j+1, i+1]*fu)*fv

@njit(parallel=True, cache=True)
def shade(a, half, far, hf, n, L, K, RAD, dirs):
    sun = np.empty((n, n), np.float32); sky = np.empty((n, n), np.float32)
    for j in prange(n):
        z = ((j+0.5)/n*2-1)*half
        for i in range(n):
            x = ((i+0.5)/n*2-1)*half; h = max(smp(a, half, x, z), SEA)
            if x*x+z*z < 95*95 and h < 0: h = 0.0
            t = 1.5; v = 1.0; y0 = h+0.6
            for q in range(150):
                X = x+L[0]*t; Y = y0+L[1]*t; Z = z+L[2]*t
                g = Y-(smp(a, half, X, Z) if abs(X) < half and abs(Z) < half else smp(far, hf, X, Z))
                d = min(g*0.8, rocksd(X, Y, Z, K, RAD))
                v = min(v, 0.5+0.5*d/(0.03*t+0.25))
                if v <= 0: v = 0.0; break
                t += min(max(d*0.8, 0.7+0.01*t), 45.0)
                if Y > 240: break
            sun[j, i] = v*v*(3-2*v)
            acc = 0.0
            for r in range(len(dirs)):
                t = 2.0; w = 1.0
                for q in range(16):
                    X = x+dirs[r, 0]*t; Y = y0+dirs[r, 1]*t; Z = z+dirs[r, 2]*t
                    d = min((Y-smp(a, half, X, Z))*0.8 if abs(X) < half and abs(Z) < half else 50.0, rocksd(X, Y, Z, K, RAD))
                    if d < 0.1: w = min(t/140.0, 1.0)*0.5; break
                    t += max(d, 1.2)
                    if t > 140: break
                acc += w
            sky[j, i] = acc/len(dirs)
    return sun, sky

if __name__ == '__main__':
    import time; t = time.time()
    a = grid(N, HALF, False); f = grid(NF, HF, True)
    rng = np.random.default_rng(3); D = rng.normal(size=(26, 3)); D[:, 1] = np.abs(D[:, 1])+0.25; D /= np.linalg.norm(D, axis=1, keepdims=True)
    sun, sky = shade(a, HALF, f, HF, N, SUN, K, RAD, D); print('baked', round(time.time()-t, 1), 's')
    lo, hi = -190.0, 850.0
    def q(m, lo, hi): return np.clip(np.round((m-lo)/(hi-lo)*65535), 0, 65535).astype('<u2')
    # near heights keep more detail: -190..190
    nb = q(a, -190, 190); fb = q(f, lo, hi)
    def pred(m):  # difference coding so it zips small
        d = m.astype(np.int32); r = d.copy(); r[:, 1:] -= d[:, :-1]; r[1:, 0] -= d[:-1, 0]; r = r.astype(np.int16); b = r.astype('<i2').tobytes(); b = np.frombuffer(b, np.uint8); return np.concatenate([b[0::2], b[1::2]]).tobytes()
    open('assets/ground.bin', 'wb').write(pred(nb)+pred(fb))
    import zlib; print('ground.bin zipped', len(zlib.compress(open('assets/ground.bin', 'rb').read(), 9)))
    im = np.dstack([sun*255, sky*255, np.zeros_like(sun)]).astype(np.uint8); Image.fromarray(im).save('assets/shade.webp', quality=88, method=6)
    json.dump({'n': N, 'half': HALF, 'lo': -190, 'hi': 190, 'nf': NF, 'hf': HF, 'flo': lo, 'fhi': hi, 'sea': SEA, 'sun': [round(float(v), 5) for v in SUN]}, open('assets/ground.json', 'w'))
    Image.fromarray(im).save('shots/shade.png'); import os; print('shade.webp', os.path.getsize('assets/shade.webp'))
