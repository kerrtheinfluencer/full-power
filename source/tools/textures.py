# Tiling detail textures: cracked sandstone and red gravel. R,G = surface tilt, B = height.
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates
rng = np.random.default_rng(7); N = 512
def noise(beta, stretch=(1, 1), seed=0, lo=0, hi=1e9):
    r = np.random.default_rng(seed); f = np.fft.fft2(r.normal(size=(N, N))); ky = np.fft.fftfreq(N)[:, None]*N*stretch[0]; kx = np.fft.fftfreq(N)[None]*N*stretch[1]
    k = np.sqrt(kx*kx+ky*ky); k[0, 0] = 1; f *= k**(-beta/2)*(k >= lo)*(k <= hi); f[0, 0] = 0; a = np.fft.ifft2(f).real; return a/a.std()
def warp(a, amp, seed):
    dx = gaussian_filter(noise(3.2, seed=seed), 2, mode='wrap')*amp; dy = gaussian_filter(noise(3.2, seed=seed+1), 2, mode='wrap')*amp
    y, x = np.mgrid[0:N, 0:N]; return map_coordinates(a, [(y+dy) % N, (x+dx) % N], order=1, mode='grid-wrap')
def cells(n, seed, asp=1.0):
    r = np.random.default_rng(seed); p = r.random((n, 2))*N; y, x = np.mgrid[0:N, 0:N]; f1 = np.full((N, N), 1e9); f2 = f1.copy(); idx = np.zeros((N, N), int)
    for i, (px, py) in enumerate(p):
        dx = np.abs(x-px); dx = np.minimum(dx, N-dx); dy = np.abs(y-py); dy = np.minimum(dy, N-dy)*asp; d = np.hypot(dx, dy)
        m = d < f1; f2 = np.where(m, f1, np.minimum(f2, d)); idx = np.where(m, i, idx); f1 = np.where(m, d, f1)
    return f1, f2, idx, r
def finish(h, bump, name, q):
    h = (h-h.min())/(h.max()-h.min()); gx = (np.roll(h, -1, 1)-np.roll(h, 1, 1))*bump; gy = (np.roll(h, -1, 0)-np.roll(h, 1, 0))*bump
    l = np.sqrt(gx*gx+gy*gy+1); im = np.dstack([(-gx/l*0.5+0.5)*255, (-gy/l*0.5+0.5)*255, h*255]).clip(0, 255).astype(np.uint8)
    Image.fromarray(im).save(f'assets/{name}.webp', quality=q, method=6); Image.fromarray(im).save(f'shots/{name}.png')
    import os; print(name, os.path.getsize(f'assets/{name}.webp'))
# sandstone: thin beds, blocky breaks, grit
f1, f2, idx, r = cells(70, 11, 2.1); lift = r.random(70)[idx]
edge = np.clip((f2-f1)/9, 0, 1); beds = warp(np.sin(np.arange(N)[:, None]/N*2*np.pi*13+noise(3, (1, .15), 5)*0.8)*np.ones((N, N)), 9, 21)
fine = warp(np.sin(np.arange(N)[:, None]/N*2*np.pi*41+noise(2.6, (1, .12), 6)*0.9)*np.ones((N, N)), 5, 23)
h = 1.25*warp(edge**.6, 7, 31)+0.55*warp(lift, 7, 31)+0.30*beds+0.13*fine+0.42*noise(2.5, seed=8)*0.5+0.10*noise(1.3, seed=9)
crack = 1-np.clip(np.abs(warp(noise(3.0, (1, .7), 12), 6, 41))/0.07, 0, 1); h -= 0.7*crack
finish(gaussian_filter(h, 0.6, mode='wrap'), 7.5, 'rock', 86)
# dirt: fine grit, small stones and dried cracks, no big blotches
h = 0.16*noise(1.5, seed=51, lo=10)+0.10*noise(0.9, seed=52, lo=30)+0.10*noise(2.4, seed=50, lo=5)
jx = noise(2.0, seed=55)*1.5
for n, rad, k, sd in ((18, 9.5, .55, 61), (150, 5.6, .46, 62), (900, 3.3, .36, 63), (2600, 2.0, .24, 64)):
    f1, f2, idx, r = cells(n, sd, 1.2); rr = rad*(0.4+0.8*r.random(n))[idx]; keep = (r.random(n) > 0.45)[idx]; tone = (0.7+0.6*r.random(n))[idx]
    q = np.clip(1-((f1+jx*rad*0.09)/rr)**2, 0, 1); dome = np.minimum(q*2.4, 0.78+0.22*q)*keep; h = h*(1-np.clip(dome, 0, 1)*0.6)+dome*k*1.5*tone
f1, f2, idx, r = cells(46, 77, 1.0); e = warp(f2-f1, 6, 71); h -= 0.34*np.exp(-(e/1.5)**2)*(warp(noise(3, seed=72), 4, 73) > -0.2)
finish(gaussian_filter(h, 0.5, mode='wrap'), 5.0, 'gravel', 84)
# water tilt + soft noise, four in one
w = sum(noise(b, seed=s, lo=l, hi=u)*a for b, s, l, u, a in ((2.2, 80, 3, 14, .8), (1.8, 81, 12, 60, .45), (1.4, 82, 50, 160, .2)))
gx = np.roll(w, -1, 1)-np.roll(w, 1, 1); gy = np.roll(w, -1, 0)-np.roll(w, 1, 0); g = max(np.abs(gx).std(), 1e-6)*7
n1 = noise(2.6, seed=90, lo=1, hi=60); n1 = np.clip(n1/6+0.5, 0, 1)
im = np.dstack([np.clip(gx/g*0.5+0.5, 0, 1)*255, np.clip(gy/g*0.5+0.5, 0, 1)*255, n1*255]).astype(np.uint8); im = np.asarray(Image.fromarray(im).resize((256, 256), Image.LANCZOS))
Image.fromarray(im).save('assets/water.webp', quality=88, method=6); import os; print('water', os.path.getsize('assets/water.webp'))
