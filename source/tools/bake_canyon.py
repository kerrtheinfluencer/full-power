# Heights for the game (and for collisions), plus sun and sky shade on the ground. The rocks aren't in it: they can be knocked down, so they
# throw their own shadows in the game.
import numpy as np, json, time, sys, os, zlib
from numba import njit, prange
from PIL import Image
from canyon import grid, lake, SEA, FALL
N, HALF, NF, HF = 960, 1200.0, 256, 14000.0; SUN = np.array([-0.76048, 0.48749, 0.42899])
@njit(cache=True)
def smp(a, half, x, z):
    n = a.shape[0]; u = min(max((x/half*0.5+0.5)*(n-1), 0.0), n-1.001); v = min(max((z/half*0.5+0.5)*(n-1), 0.0), n-1.001); i = int(u); j = int(v); fu = u-i; fv = v-j
    return (a[j, i]*(1-fu)+a[j, i+1]*fu)*(1-fv)+(a[j+1, i]*(1-fu)+a[j+1, i+1]*fu)*fv
@njit(cache=True)
def hh(a, half, far, hf, x, z): return smp(a, half, x, z) if abs(x) < half-4 and abs(z) < half-4 else smp(far, hf, x, z)
@njit(parallel=True, cache=True)
def shade(a, half, far, hf, n, L, dirs, lk):
    sun = np.empty((n, n), np.float32); sky = np.empty((n, n), np.float32)
    for j in prange(n):
        z = ((j+0.5)/n*2-1)*half
        for i in range(n):
            x = ((i+0.5)/n*2-1)*half; h = max(smp(a, half, x, z), SEA)
            if lk[j, i] and h < 0: h = 0.0
            t = 1.5; v = 1.0; y0 = h+0.6
            for q in range(170):
                g = y0+L[1]*t-hh(a, half, far, hf, x+L[0]*t, z+L[2]*t); v = min(v, 0.5+0.5*g/(0.022*t+0.30))
                if v <= 0: v = 0.0; break
                t += min(max(g*0.7, 0.9+0.010*t), 40.0)
                if y0+L[1]*t > 190: break
            sun[j, i] = v*v*(3-2*v); acc = 0.0
            for r in range(len(dirs)):
                t = 2.0; w = 1.0
                for q in range(18):
                    g = y0+dirs[r, 1]*t-hh(a, half, far, hf, x+dirs[r, 0]*t, z+dirs[r, 2]*t)
                    if g < 0.1: w = min(t/150.0, 1.0)*0.5; break
                    t += max(g*0.8, 1.4)
                    if t > 150: break
                acc += w
            sky[j, i] = acc/len(dirs)
    return sun, sky
if __name__ == '__main__':
    t = time.time(); a = grid(N, HALF, False); f = grid(NF, HF, True); print('heights', round(time.time()-t, 1), 's', flush=True); xs = ((np.arange(N)+0.5)/N*2-1)*HALF; lk = np.zeros((N, N), np.bool_)
    for j in range(N):
        for i in range(N):
            if abs(xs[i]) < 260 and abs(xs[j]) < 260: lk[j, i] = lake(xs[i], xs[j]) < 3
    rng = np.random.default_rng(3); D = rng.normal(size=(26, 3)); D[:, 1] = np.abs(D[:, 1])+0.25; D /= np.linalg.norm(D, axis=1, keepdims=True); sun, sky = shade(a, HALF, f, HF, N, SUN, D, lk); print('shade', round(time.time()-t, 1), 's', flush=True)
    lo, hi = -190.0, 850.0; q = lambda m, lo, hi: np.clip(np.round((m-lo)/(hi-lo)*65535), 0, 65535).astype('<u2')
    def pred(m): d = m.astype(np.int32); r = d.copy(); r[:, 1:] -= d[:, :-1]; r[1:, 0] -= d[:-1, 0]; b = np.frombuffer(r.astype(np.int16).astype('<i2').tobytes(), np.uint8); return np.concatenate([b[0::2], b[1::2]]).tobytes()
    open('assets/ground.bin', 'wb').write(pred(q(a, -190, 190))+pred(q(f, lo, hi))); print('ground.bin', os.path.getsize('assets/ground.bin'), 'zipped', len(zlib.compress(open('assets/ground.bin', 'rb').read(), 9)))
    Image.fromarray(np.dstack([sun*255, sky*255, np.zeros_like(sun)]).astype(np.uint8)).save('assets/shade.webp', quality=86, method=6); json.dump({'n': N, 'half': HALF, 'lo': -190, 'hi': 190, 'nf': NF, 'hf': HF, 'flo': lo, 'fhi': hi, 'sea': SEA, 'sun': [round(float(v), 5) for v in SUN], 'fall': FALL}, open('assets/ground.json', 'w')); print('shade.webp', os.path.getsize('assets/shade.webp'), round(time.time()-t, 1), 's')
    np.save('tmp/v11/near.npy', a); Image.fromarray(np.dstack([sun*255, sky*255, np.clip(a+20, 0, 255)]).astype(np.uint8)).save('tmp/v11/shade.png')
