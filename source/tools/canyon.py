# The canyon, laid out for a fight that breaks things. A lake sits in the middle, held in by a low bank. The floor round it lies lower than the
# water, with dry riverbeds and hollows waiting for the day the bank goes. Then the walls: close enough to be thrown into, stepped, with four gorges
# leading out: north under the great arch, east and west into the desert, south to a drop into the sea.
import numpy as np, json, sys, time
from numba import njit, prange
from noise import gn as _gn, fbm as _fbm, ridged as _ridged, ss, mix
# called, not pasted in: the compiler takes five minutes over it otherwise
@njit(cache=True)
def gn(x, y, z, s): return _gn(x, y, z, s)
@njit(cache=True)
def fbm(x, y, z, o, s): return _fbm(x, y, z, o, s)
@njit(cache=True)
def ridged(x, y, z, o, s): return _ridged(x, y, z, o, s)
SEA = -120.0

@njit(cache=True)
def coast(x):
    n = 170*gn(x/760.0, 3.1, 0.0, 5) + 70*gn(x/210.0, 9.7, 0.0, 6) + 22*gn(x/60.0, 1.7, 0.0, 7)
    return 640 + n - 300*np.exp(-((x+40)/120.0)**2) + 0.00006*x*x*0.3

@njit(cache=True)
def smin(a, b, k):
    h = max(k-abs(a-b), 0.0)/k
    return min(a, b)-h*h*k*0.25

# how far (x,z) is from a winding line that leaves the middle at angle a0, and how far along it
@njit(cache=True)
def along(x, z, a0, bend, s):
    c, q = np.cos(a0), np.sin(a0); t = x*c+z*q; v = -x*q+z*c
    v -= bend*(gn(t/170.0, 0.3, 0.0, s))*ss(90, 260, t)*1.6
    return t, v

@njit(cache=True)
def shore(c, s): return 72 + 9*gn(c*1.3+4, s*1.3, 0.3, 1) + 5*gn(c*3.4, s*3.4+2, 1.3, 2) + 2.2*gn(c*9, s*9, 2.3, 3)

@njit(cache=True)
def lake(x, z):
    # signed distance to the water's edge, about: the round lake and an arm that runs up to the foot of the waterfall
    r = np.sqrt(x*x+z*z)+1e-6; c = x/r; s = z/r; d = r-shore(c, s)
    fx, fz = FALL; l = np.sqrt(fx*fx+fz*fz); ux, uz = fx/l, fz/l; t = min(max(x*ux+z*uz, 40.0), l-7.0); w = 13.0+5.0*gn(t/22.0, 3.0, 0.0, 4)+9.0*ss(l-46, l-10, t)
    v = x-ux*t-uz*7.0*gn(t/48.0, 7.0, 0.0, 8); u = z-uz*t+ux*7.0*gn(t/48.0, 7.0, 0.0, 8); return smin(d, np.sqrt(v*v+u*u)-w, 16.0)

FALL = (142.0, -158.0)         # where the water comes down
GORGE = np.array([[-1.661, 47, 16, 51], [0.10, 34, 70, 52], [2.93, 36, 80, 53], [1.70, 58, 40, 54]])   # angle, half width, how much it winds, seed: north, east, west, south

@njit(cache=True)
def height(x, z):
    r = np.sqrt(x*x+z*z)+1e-6; th = np.arctan2(z, x); c = x/r; s = z/r
    d = lake(x, z)
    # ------------------------------------------------ the floor
    dune = 1.5*fbm(x/70.0, z/70.0, 0.5, 4, 11) + 0.55*fbm(x/21.0, z/21.0, 1.5, 3, 12)
    out = ss(24, 74, d); low = -2.3*out + dune*(0.25+0.75*ss(6, 60, d))
    # ------------------------------------------------ inside or outside the walls: q is how far into the rock
    Rw = 214 + 34*gn(c*1.5+9, s*1.5, 0.7, 61) + 15*gn(c*4.3, s*4.3+5, 2.1, 62)
    q = r-Rw; bed = 0.0; way = 0.0
    for k in range(4):
        a, w, b, sd = GORGE[k]; t, v = along(x, z, a, b, int(sd))
        if t < 60: continue
        hw = w*(0.80+0.35*gn(t/95.0, 1.7, 0.0, int(sd)+7)) + 26*ss(420, 640, t)
        g = abs(v)-hw; q = smin(q, g, 34.0); way = max(way, ss(120, 230, t)*(1-ss(hw*0.55, hw*0.95, abs(v))))
        # its riverbed, dry, winding down the middle all the way from the lake's bank
        m = v+9*gn(t/46.0, 5.0, 0.0, int(sd)+3); rw = 7.5+2.5*gn(t/60.0, 9.0, 0.0, int(sd)+4); f = (1-ss(rw*0.55, rw*1.9, abs(m)))*ss(98, 124, t)*(1-ss(470, 640, t)); bed = max(bed, f)
    # hollows that will fill
    for hx, hz, hr in HOLLOW: bed = max(bed, (1-ss(hr*0.45, hr*1.25, np.sqrt((x-hx)**2+(z-hz)**2)+3.0*gn(x/11.0, z/11.0, 0.0, 71)))*0.95)
    land = mix(low, -4.6+0.35*fbm(x/14.0, z/14.0, 0.7, 2, 19), bed*ss(12, 34, d))
    # the bank that holds the lake in
    bank = 1.75*ss(0, 13, d)*(1-ss(24, 62, d)) ; land += bank*(1-bed*0.55*ss(20, 40, d))
    if d < 26: land = max(land*ss(0, 10, d), 0.055*max(d, 0.0)+0.02)
    # ------------------------------------------------ the walls: loose rock at the foot, a cliff, a ledge, another cliff, sometimes a third
    n1 = abs(gn(x/38.0, z/38.0, 0.0, 23)); n2 = abs(gn(x/15.0, z/15.0, 0.0, 24)); n3 = gn(x/90.0, z/90.0, 0.0, 25); e = q-7.5*n1-3.2*n2+8.0*n3+1.4*fbm(x/7.0, z/7.0, 0.0, 2, 26)
    if e > -26:
        sw = ss(-0.25, 0.75, (c*-0.76+s*0.43)/0.873)   # lower on the side the sun comes from, so the floor isn't left in the dark
        P = (52+46*(1-sw)+20*gn(x/300.0, z/300.0, 7.0, 21))*(0.90+0.20*n3); P = max(P, 34.0); lg = 9.0+7.0*gn(x/60.0, z/60.0, 3.0, 27)
        tal = 8.5*ss(-24, 5, e)*(0.75+0.5*n1); a1 = ss(0.5, 6.5, e); a2 = ss(7+lg, 13+lg, e+2.5*n2); a3 = ss(20+2.3*lg, 27+2.3*lg, e+3.0*n2)
        up = 0.40*a1+0.34*a2+0.26*a3; led = 1.6*fbm(x/17.0, z/17.0, 5.0, 3, 28)*ss(4, 12, e)
        # the stream on top that feeds the waterfall has worn itself a notch
        fl = np.sqrt(FALL[0]**2+FALL[1]**2); t = (x*FALL[0]+z*FALL[1])/fl-fl; v = (-x*FALL[1]+z*FALL[0])/fl+5*gn(t/40.0, 2.0, 0.0, 29)*ss(20, 60, t); nt = (1-ss(4.5, 12.0, abs(v)))*ss(-6, 14, t)*(1-ss(150, 260, t))
        wall = tal*(1-a1*0.8)+up*P*(1-0.10*nt)+led*(1-nt); land = mix(land, max(land*0.2, 0.0)+wall, ss(-26, -2, e))
    # ------------------------------------------------ the far side of the massif falls away to open desert, with the old mesas standing in it
    o = r-(560+90*gn(c*1.7, s*1.7, 3.3, 63)+30*gn(c*6, s*6, 1.1, 64)); shelf = 10+10*ss(260, 900, r-74)*(0.6+fbm(x/420.0, z/420.0, 2.5, 3, 13))+3.2*fbm(x/150.0, z/150.0, 0.5, 4, 11)
    if o > -50:
        k = ss(-6, 5, o-6*n2)*0.45+ss(10, 22, o-9*n1)*0.55; mk = fbm(x/980.0+11.3, z/980.0+4.1, 0.0, 5, 20) + 0.10*ss(700, 2600, r); corr = np.exp(-((x+40)/260.0)**2)*ss(-80, 140, z)
        fl = 0.012*n1+0.007*n2; m = (0.62*ss(0.080, 0.090, mk+fl)+0.38*ss(0.098, 0.107, mk+fl*1.3))*(1-corr)*ss(660, 820, r); top = 58+46*gn(x/1500.0, z/1500.0, 7.0, 21)+40*ss(0.14, 0.17, mk)
        desert = shelf+m*top+(1-m)*17*ss(0.0, 0.10, mk)*(1-corr)*ss(640, 800, r)+m*3*fbm(x/60.0, z/60.0, 0.0, 4, 22); land = mix(land, desert, k) if land > desert or o > 30 else mix(land, desert, ss(-50, 60, o))
    # ------------------------------------------------ under water
    if d < 0: land = -2.6*(1-np.exp(d/17.0))-0.25*ss(0, 6, -d)-1.6*ss(16, 3, np.sqrt((x-FALL[0])**2+(z-FALL[1])**2)) if d < 0 else land
    # ------------------------------------------------ the coast
    cz = coast(x); e = z-cz
    if e > -40:
        lip = ss(-40, 0, e); land = mix(land, land*0.75+1.5, lip); ff = 15*abs(gn(x/31.0, z/90.0, 0.0, 31))+6*abs(gn(x/11.0, z/40.0, 0.0, 34)); drop = 0.30*ss(0, 7, e-ff)+0.42*ss(9, 17, e-ff*0.9)+0.28*ss(20, 30, e-ff*0.7)
        sea = SEA-5-34*ss(20, 420, e)-60*ss(300, 1600, e)+3.0*fbm(x/40.0, z/40.0, 0.0, 4, 32); foot = SEA+9*(1-ss(14, 70, e))-5; land = mix(land, max(sea, foot+6*fbm(x/16.0, z/16.0, 0.0, 3, 33)), drop)
    return land

HOLLOW = ((-128.0, 62.0, 21.0), (112.0, 92.0, 19.0), (-72.0, -138.0, 17.0))

@njit(cache=True)
def farh(x, z):
    h = height(x, z); n = -z; mt = ss(5000, 15000, n)*(420+520*fbm(x/9000.0, z/9000.0, 3.0, 5, 41))*ridged(x/7000.0, z/7000.0, 1.0, 5, 42)*1.5; hills = ss(2600, 7000, n)*120*(0.5+fbm(x/2600.0, z/2600.0, 0.0, 5, 43))
    if h < SEA+4: return h
    return h*(1-ss(3200, 6400, np.sqrt(x*x+z*z))*0.45)+max(mt, 0.0)+max(hills, 0.0)

@njit(parallel=True, cache=True)
def grid(n, half, far):
    a = np.zeros((n, n), np.float32)
    for j in prange(n):
        z = (j/(n-1)*2-1)*half
        for i in range(n): x = (i/(n-1)*2-1)*half; a[j, i] = farh(x, z) if far else height(x, z)
    return a

if __name__ == '__main__':
    t = time.time(); H = 640.0; n = 1024; a = grid(n, H, False); print('made', round(time.time()-t, 1), 's', a.min(), a.max()); np.save('tmp/v11/can.npy', a)
    from PIL import Image, ImageDraw
    gy, gx = np.gradient(a, 2*H/(n-1)); N = np.dstack([-gx, np.ones_like(a), -gy]); N /= np.linalg.norm(N, axis=2, keepdims=True); L = np.array([-0.76, 0.487, 0.43]); d = np.clip((N*L).sum(2), 0, 1)
    t = np.clip((a+6)/100, 0, 1)[..., None]; c = np.array([170, 95, 60])*(1-t)+np.array([245, 205, 160])*t; b = a < -3.4; c[b] = [190, 150, 90]; c[a < -119] = [30, 80, 140]
    xs = np.linspace(-H, H, n); X, Z = np.meshgrid(xs, xs); lk = np.array([[lake(x, z) for x in xs[::4]] for z in xs[::4]]); lk = np.kron(lk, np.ones((4, 4)))[:n, :n]; c[(lk < 0)] = [70, 130, 190]; low = (a < 0) & (lk > 0) & (np.hypot(X, Z) < 420) & (a > -119); c[low] = c[low]*0.65+np.array([90, 140, 120])*0.35
    I = Image.fromarray((c*(0.3+0.8*d[..., None])).clip(0, 255).astype('uint8')); D = ImageDraw.Draw(I)
    for R in (100, 200, 300): q = R/(2*H)*n; D.ellipse([n/2-q, n/2-q, n/2+q, n/2+q], outline=(255, 255, 255))
    I.save('tmp/v11/can.png')
