# Ground: a dry red canyon shelf with a round lake, 120 m above the sea, cliffs to the south.
import numpy as np
from numba import njit, prange
from noise import gn, fbm, ridged, ss, mix
SEA = -120.0

@njit(cache=True)
def steps(h, size, sharp):
    k = h/size; f = np.floor(k); r = k-f
    return (f + ss(0.5-sharp, 0.5+sharp, r))*size

@njit(cache=True)
def coast(x):
    n = 170*gn(x/760.0, 3.1, 0.0, 5) + 70*gn(x/210.0, 9.7, 0.0, 6) + 22*gn(x/60.0, 1.7, 0.0, 7)
    notch = 300*np.exp(-((x+40)/120.0)**2)          # a gap facing the lake so the sea shows
    return 640 + n - notch + 0.00006*x*x*0.3

@njit(cache=True)
def height(x, z):
    r = np.sqrt(x*x+z*z); th = np.arctan2(z, x); c = np.cos(th); s = np.sin(th)
    R = 74 + 9*gn(c*1.3+4, s*1.3, 0.3, 1) + 5*gn(c*3.4, s*3.4+2, 1.3, 2) + 2.2*gn(c*9, s*9, 2.3, 3)
    d = r - R
    dune = 3.4*fbm(x/150.0, z/150.0, 0.5, 4, 11) + 1.0*fbm(x/34.0, z/34.0, 1.5, 3, 12)
    shelf = 1.0 + 9*ss(60, 330, d) + 13*ss(260, 900, d)*(0.6+fbm(x/420.0, z/420.0, 2.5, 3, 13))
    land = shelf + dune*ss(8, 90, d)
    # low rock ledges with crisp edges
    led = ss(0.02, 0.10, fbm(x/210.0+7, z/210.0, 3.5, 5, 14))*ss(40, 120, d)
    land += led*(5.5+3.0*gn(x/90.0, z/90.0, 0.0, 15))
    # gullies
    g = ridged(x/330.0+3, z/330.0-2, 0.2, 4, 16)
    land -= 7.5*ss(0.70, 0.92, g)*ss(70, 260, d)
    # mesas
    rr = r
    mk = fbm(x/980.0+11.3, z/980.0+4.1, 0.0, 5, 20) + 0.10*ss(700, 2600, rr)
    corr = np.exp(-((x+40)/210.0)**2)*ss(-80, 140, z)   # keep the south view open
    m = ss(0.075, 0.115, mk)*(1-corr)*ss(330, 520, rr)
    top = 58 + 46*gn(x/1500.0, z/1500.0, 7.0, 21) + 40*ss(0.14, 0.17, mk)
    flute = 0.012*abs(gn(x/34.0, z/34.0, 0.0, 23)) + 0.007*abs(gn(x/13.0, z/13.0, 0.0, 24))
    m1 = ss(0.080, 0.090, mk+flute); m2 = ss(0.098, 0.107, mk+flute*1.3); m = (0.62*m1+0.38*m2)*(1-corr)*ss(330, 520, rr)
    wall = m*top
    talus = 17*ss(0.0, 0.10, mk)*(1-corr)*ss(330, 520, rr)
    wall += (1-m)*talus + m*3*fbm(x/60.0, z/60.0, 0.0, 4, 22)
    land += wall
    # shore
    k = ss(0, 70, d)
    land = mix(0.075*d*(1+0.35*gn(x/18.0, z/18.0, 0.0, 9)) if d > 0 else 0.0, land, k)
    if d < 0: land = -2.7*(1-(r/R)**2) - 0.25*ss(0, 6, -d)
    # coast
    cz = coast(x)
    e = z - cz
    if e > -40:
        lip = ss(-40, 0, e)
        land = mix(land, land*0.75+1.5, lip)
        ff = 15*abs(gn(x/31.0, z/90.0, 0.0, 31))+6*abs(gn(x/11.0, z/40.0, 0.0, 34)); drop = 0.30*ss(0, 7, e-ff)+0.42*ss(9, 17, e-ff*0.9)+0.28*ss(20, 30, e-ff*0.7)
        sea = SEA - 5 - 34*ss(20, 420, e) - 60*ss(300, 1600, e) + 3.0*fbm(x/40.0, z/40.0, 0.0, 4, 32)
        # fallen rock at the foot
        foot = SEA + 9*(1-ss(14, 70, e)) - 5
        land = mix(land, max(sea, foot + 6*fbm(x/16.0, z/16.0, 0.0, 3, 33)), drop)
    return land

@njit(cache=True)
def farh(x, z):
    # wide land: hills and mountains to the north, sea to the south
    h = height(x, z)
    n = -z
    mt = ss(5000, 15000, n)*(420 + 520*fbm(x/9000.0, z/9000.0, 3.0, 5, 41))*ridged(x/7000.0, z/7000.0, 1.0, 5, 42)*1.5
    hills = ss(2600, 7000, n)*120*(0.5+fbm(x/2600.0, z/2600.0, 0.0, 5, 43))
    if h < SEA+4: return h
    fade = ss(3200, 6400, np.sqrt(x*x+z*z))
    return h*(1-fade*0.45) + max(mt, 0.0) + max(hills, 0.0)

@njit(parallel=True, cache=True)
def grid(n, half, far):
    a = np.zeros((n, n), np.float32)
    for j in prange(n):
        z = (j/(n-1)*2-1)*half
        for i in range(n):
            x = (i/(n-1)*2-1)*half
            a[j, i] = farh(x, z) if far else height(x, z)
    return a

if __name__ == '__main__':
    import time; t = time.time()
    near = grid(768, 1200.0, False); far = grid(384, 14000.0, True)
    print('near', near.min(), near.max(), 'far', far.min(), far.max(), round(time.time()-t, 1), 's')
    np.save('tmp/near.npy', near); np.save('tmp/far.npy', far)
    from PIL import Image
    def shade(a, half):
        gy, gx = np.gradient(a, 2*half/(a.shape[0]-1)); n = np.dstack([-gx, np.ones_like(a), -gy]); n /= np.linalg.norm(n, axis=2, keepdims=True)
        L = np.array([-0.75, 0.5, 0.42]); L /= np.linalg.norm(L); d = np.clip((n*L).sum(2), 0, 1)
        c = np.where((a < 0)[..., None] & (np.hypot(*np.meshgrid(np.linspace(-half, half, a.shape[0]), np.linspace(-half, half, a.shape[0]))) < 100)[..., None], [80, 120, 170], np.where((a < SEA)[..., None], [30, 80, 140], [200, 110, 70]))
        return (c*(0.25+0.75*d[..., None])).astype('uint8')
    Image.fromarray(np.hstack([shade(near, 1200.0), np.asarray(Image.fromarray(shade(far, 14000.0)).resize((768, 768)))])).save('shots/terrain.png')
