# The head is what makes a character: one body, different heads.
import numpy as np, trimesh
from scipy.interpolate import make_interp_spline as mk
from skimage.measure import marching_cubes
import fast_simplification as fs
from numba import njit, prange
from sculpt import ss
from noise import gn, fbm, ss as nss
from gear import *

def spline(ct, n): ct = np.array(ct, float); t = np.linspace(0, len(ct)-1, n); return mk(np.arange(len(ct)), ct, k=min(3, len(ct)-1))(t)
def loc(F, path, r0, bs, L0, dark, tip, rng, sides=5, bead=.3, chunky=False):
    n = len(bs); m = len(path); q = np.linspace(0, 1, m); rad = r0*(.80+.30*np.sin(q*13+rng.uniform(0, 6)))*(1-.55*q**3) if not chunky else r0*(.72+.55*np.sin(np.clip(q*1.25, 0, 1)*np.pi)**.8)*(1-.86*ss(.72, 1.0, q)); cc = dark*(.8+.5*rng.random()); p = tube(path, rad, sides, vs=2.4, col=cc, rough=.82, det=HAIR); q5 = np.concatenate([np.repeat(q, sides+1), [0, 1]]); k = ss(.60, .98, q5)[:, None]*rng.uniform(.5, 1); p.c = p.c*(1-k)+tip*k
    along = np.clip((q5-L0)/(1-L0), 0, 1)*n; w = np.zeros((len(p.v), 160)); w[:, F.bi['head']] = q5 <= L0
    for a in range(len(p.v)):
        if q5[a] > L0: kk = min(along[a], n-1e-3); j = int(kk); w[a, F.bi[bs[j]]] = 1-max(0, kk-j-.5); 
        if q5[a] > L0 and int(min(along[a], n-1e-3))+1 < n: kk = min(along[a], n-1e-3); j = int(kk); w[a, F.bi[bs[j+1]]] = max(0, kk-j-.5)
    F.put(p, w=w)
    if rng.random() < bead: k = int(m*.72); F.put(tube(path[k:k+2], rad[k]*1.28, 7, col=lin(214, 164, 66), rough=.35, metal=.8), bones={bs[min(int((q[k]-L0)/(1-L0)*n), n-1)]: 1})
def chain(F, name, base0, d, L, n=4):
    bs = []; par = 'head'; d = np.array(d, float); d /= np.linalg.norm(d)
    for j in range(n): par = F.bones[F.bone(f'{name}_{j}', par, base0+d*L/n*j)]; bs.append(par)
    F.chains.append(dict(b=[F.bi[x] for x in bs], len=L/n, kind='hair')); return bs, d

def human(F, rng):
    J = F.J
    hd = J['head']; s0 = F.o[F.used]; nr = F.d['n'][F.used]; tex = None; cand = []
    for p0, n0 in zip(s0, nr):
        ax = abs(p0[0]); hl = 11.66+.16*np.cos(min(ax/.62, 1)*np.pi)-.62*ss(.52, .78, np.array([ax]))[0]
        if (p0[1] > hl and p0[2] > -.1) or (p0[1] > 10.75 and p0[2] <= -.1 and ax < .80) or (p0[1] > 10.35 and p0[2] < -.62): cand.append((p0, n0))
    C = np.array([c[0] for c in cand]); NN = np.array([c[1] for c in cand]); idx = [int(np.argmax(C[:, 1]))]; dd = np.linalg.norm(C-C[idx[0]], axis=1)
    for _ in range(79): i = int(np.argmax(dd)); idx.append(i); dd = np.minimum(dd, np.linalg.norm(C-C[i], axis=1))
    groups = {}
    top = np.array([0, 11.55, -.95]); dark = lin(26, 19, 16)
    for i in idx:
        p0, n0 = C[i], NN[i]; an = np.arctan2(p0[0], p0[2]+.0); up = p0[1] > 11.35 and p0[2] > -.75; g = ('t' if up else 'b')+str(int(np.clip((an+np.pi)/(2*np.pi)*6, 0, 5))); groups.setdefault(g, []).append((p0, n0, up))
    for gi, (g, lst) in enumerate(sorted(groups.items())):
        mp = np.mean([l[0] for l in lst], 0); up = lst[0][2]; L = 3.5 if up else 2.9; n = 4; base0 = top+np.array([np.sin(mp[0]*2)*.18, 0, -.15]) if up else mp; bs = []; par = 'head'; 
        dirh = np.array([mp[0]*.18, -1.0, -.42 if up else -.12+min(mp[2], 0)*.16]); dirh /= np.linalg.norm(dirh)
        for j in range(n): par = F.bones[F.bone(f'loc{gi}_{j}', par, base0+dirh*L/n*j)]; bs.append(par)
        F.chains.append(dict(b=[F.bi[x] for x in bs], len=L/n, kind='hair'))
        for p0, n0, _ in lst:
            ln = L*rng.uniform(.80, 1.12); jt = rng.normal(size=3)*.10
            if up: ctrl = [p0-n0*.05, p0+n0*.16+(top-p0)*.18, p0*.45+top*.55+[0, .22, 0], top+jt*.7+[0, .06, -.05], top+jt*1.6+dirh*ln*.30, top+jt*2.4+dirh*ln*.66+[mp[0]*.12, 0, 0], top+jt*3+dirh*ln]
            else: o = np.array([n0[0], max(n0[1], 0)*.4, n0[2]]); ctrl = [p0-n0*.05, p0+o*.20, p0+o*.30+dirh*ln*.16, p0+o*.32+jt*.6+dirh*ln*.40, p0+o*.30+jt*1.2+dirh*ln*.70, p0+o*.26+jt*1.7+dirh*ln]
            from scipy.interpolate import make_interp_spline as mk
            ct = np.array(ctrl); tt = np.linspace(0, len(ct)-1, 11); path = mk(np.arange(len(ct)), ct, k=3)(tt); r0 = rng.uniform(.105, .138); q = tt/(len(ct)-1); rad = r0*(.85+.25*np.sin(q*17+rng.uniform(0, 6)))*(1-.45*q**4); tip = lin(110, 74, 40); cc = dark*(.8+.5*rng.random()); p = tube(path, rad, 5, vs=2.4, col=cc, rough=.82, det=HAIR); q5 = np.repeat(q, 6); q5 = np.concatenate([q5, [0, 1]]); p.c = p.c*(1-.6*ss(.62, 1.0, q5)[:, None])+tip*rng.uniform(.3, 1.0)*(.6*ss(.62, 1.0, q5))[:, None]
            s0_ = .42 if up else .06; along = np.clip((q5-s0_)/(1-s0_), 0, 1)*n; w = np.zeros((len(p.v), len(F.bones))); w[:, F.bi['head']] = q5 <= s0_
            for a in range(len(p.v)):
                if q5[a] > s0_: k = min(along[a], n-1e-3); j = int(k); fr = k-j; w[a, F.bi[bs[j]]] = 1-max(0, fr-.5); 
                if q5[a] > s0_ and int(min(along[a], n-1e-3))+1 < n: k = min(along[a], n-1e-3); j = int(k); w[a, F.bi[bs[j+1]]] = max(0, k-j-.5)
            F.put(p, w=w)
            if rng.random() < .30: k = 8; F.put(tube(path[k:k+2], rad[k]*1.25, 7, col=lin(206, 160, 70) if rng.random() < .7 else lin(225, 216, 196), rough=.35, metal=.8, det=0), bones={bs[min(int((q[k]-s0_)/(1-s0_)*n), n-1)]: 1})
    th = np.linspace(0, 2*np.pi, 17); ring = np.stack([np.cos(th)*.42, np.sin(th)*.05+.02, np.sin(th)*.36], 1); R = trimesh.transformations.rotation_matrix(1.0, [1, 0, 0])[:3, :3]; F.put(tube(ring@R.T+top+[0, .03, -.08], .085, 6, cap=False, vs=3, col=lin(31, 122, 116), rough=.9, det=WEAVE), bones={'head': 1})
    eyes(F, lin(120, 62, 22), 0.0); mouth(F)

# ------------------------------------------------------------------ 1. brass diving helmet, eyes of lightning
def helm(F, rng):
    J = F.J; C = np.array([0, 10.95, .16]); brass, dark, verd = lin(196, 134, 52), lin(92, 56, 26), lin(70, 134, 116); R = 1.50
    def tint(v, k=1.0): n = np.array([fbm(a*1.7, b*1.7, c*1.7, 4, 21)*2 for a, b, c in v]); d = np.clip(.10+.55*n, 0, .75)*k; g = np.clip(nn2(v)*1.2-.35, 0, .7)*k; return brass*(1-d[:, None])+dark*d[:, None], g
    def nn2(v): return np.array([fbm(a*2.6+9, b*2.6, c*2.6, 3, 33)*2 for a, b, c in v])
    def brass_part(v, f, uv=None, ro=.34, **k): c, g = tint(v); c = c*(1-g[:, None]*.8)+verd*g[:, None]*.8; p = Part(v, f, uv, c, ro+.25*g, .95-.5*g, 0, METAL); return p
    # dome, a little taller than wide, with a hole cut for the front glass
    m, n = 26, 48; th = np.linspace(.02, np.pi*.83, m); ph = np.linspace(0, 2*np.pi, n+1); v = []; 
    for t in th:
        for a in ph: d = np.array([np.sin(t)*np.sin(a), np.cos(t), np.sin(t)*np.cos(a)]); r = R*(1+.05*max(d[1], 0)); q = C+d*r*np.array([1, 1.04, 1.03]); v.append(q)
    v = np.array(v); f = quads(m, n+1, False); fc = np.array([0, 10.98, 0])[None]; keep = ~((v[f].mean(1)[:, 2] > C[2]+.4) & (np.hypot(v[f].mean(1)[:, 0], v[f].mean(1)[:, 1]-10.96) < .92)); uv = np.stack([np.tile(ph, m)*1.2, np.repeat(th, n+1)*1.2], 1); F.put(brass_part(v, f[keep], uv), bones={'head': 1})
    # riveted seams
    for ax in ('x', 'y'):
        t = np.linspace(-.35*np.pi if ax == 'x' else 0, (1.18 if ax == 'x' else 2)*np.pi, 49); pts = np.array([[0, np.cos(q), -np.sin(q)] if ax == 'x' else [np.sin(q), .62, np.cos(q)] for q in t]); pts = pts if ax == 'x' else pts*np.array([.80, 1, .80]); pts = C+pts*R*1.03; k = ~((pts[:, 2] > 1.25) & (pts[:, 1] < 11.95)) if ax == 'x' else np.ones(len(pts), bool); P = pts[k]; F.put(tube(P, .055, 5, ell=1.7, cap=False, vs=1, col=brass*.8, rough=.4, metal=.9, det=METAL), bones={'head': 1})
        for q in P[::3]: d = q-C; d /= np.linalg.norm(d); F.put(ball(q+d*.05, .052, 6, 4, col=brass*1.15, rough=.3, metal=.95), bones={'head': 1})
    # front window: thick ring, bolts, dark glass with two burning eyes
    G = np.array([0, 10.96, C[2]+1.18]); a = np.linspace(0, 2*np.pi, 41)
    prof = [(.98, -.12), (1.00, .16), (.94, .30), (.80, .33), (.72, .26), (.71, .08)]; v = np.array([[np.sin(q)*r, np.cos(q)*r, z] for r, z in prof for q in a])+G; F.put(brass_part(v, quads(6, 41, False), None, .30), bones={'head': 1})
    for q in np.linspace(0, 2*np.pi, 11)[:-1]: F.put(ball(G+[np.sin(q+.3)*.885, np.cos(q+.3)*.885, .33], .062, 7, 4, col=brass*1.2, rough=.28, metal=.95), bones={'head': 1})
    m = 9; rr = np.linspace(0, .735, m); v = np.array([[np.sin(q)*r, np.cos(q)*r, .20+.16*(1-(r/.735)**2)] for r in rr for q in a])+G; uv = np.array([[np.sin(q)*r/.735, np.cos(q)*r/.735] for r in rr for q in a]); F.put(Part(v, quads(m, 41, False), uv, lin(16, 30, 52), .05, .0, 0, 8), bones={'head': 1})
    # side ports
    for s in (-1, 1):
        d = np.array([s*.94, .10, .32]); d /= np.linalg.norm(d); X = np.cross([0, 1, 0], d); X /= np.linalg.norm(X); Y = np.cross(d, X); o = C+d*R*.97
        prof = [(.50, -.05), (.51, .14), (.44, .20), (.36, .18), (.35, .06)]; v = np.array([o+X*np.sin(q)*r+Y*np.cos(q)*r+d*z for r, z in prof for q in a[::2]]); F.put(brass_part(v, quads(5, 21, False), None, .3), bones={'head': 1}); v = np.array([o+X*np.sin(q)*r+Y*np.cos(q)*r+d*(.12+.05*(1-r/.36)) for r in (0, .2, .37) for q in a[::2]]); F.put(Part(v, quads(3, 21, False), None, lin(70, 170, 235), .1, 0, .55, 0), bones={'head': 1})
        for q in np.linspace(0, 2*np.pi, 7)[:-1]: F.put(ball(o+X*np.sin(q)*.435+Y*np.cos(q)*.435+d*.19, .045, 6, 3, col=brass*1.2, rough=.28, metal=.95), bones={'head': 1})
    # collar that rests on the shoulders
    prof = [(9.92, 1.16, .02), (9.86, 1.34, .02), (9.70, 1.38, .02), (9.62, 1.30, .02), (9.52, 1.36, .02), (9.36, 1.56, .04), (9.20, 1.86, .06), (9.12, 1.98, .06), (9.02, 1.96, .06)]; a2 = np.linspace(0, 2*np.pi, 49); v = np.array([[np.sin(q)*r*1.06, y-.10*np.cos(q)*(r > 1.5)-.16*np.sin(q)**2*(r > 1.5)*(r-1.3)*1.0, np.cos(q)*r*.90+.10] for y, r, _ in prof for q in a2]); F.put(brass_part(v, quads(len(prof), 49, False), np.stack([np.tile(a2, len(prof)), np.repeat(np.arange(len(prof))*.2, 49)], 1), .36), bones={'spine_03': .75, 'neck_01': .25})
    for q in np.linspace(0, 2*np.pi, 13)[:-1]: F.put(ball(np.array([np.sin(q)*1.84*1.06, 9.24-.10*np.cos(q)-.09*np.sin(q)**2, np.cos(q)*1.84*.90+.10]), .075, 7, 4, col=brass*1.2, rough=.28, metal=.95), bones={'spine_03': 1})
    # torn air hose out of the crown
    top = np.array([0, 12.35, -.75]); hose = lin(34, 34, 38); F.put(tube([top+[0, -.25, .22], top, top+[0, .13, -.16]], [.30, .27, .27], 10, col=brass, rough=.3, metal=.95, det=METAL), bones={'head': 1})
    # locs burst out of the broken crown and fall behind
    dark, tip = lin(34, 21, 18), lin(236, 168, 62)
    for g in range(4):
        am = (g-1.5)*.55; bs, d = chain(F, f'locT{g}', top+[np.sin(am)*.12, .34, -.20], [np.sin(am)*.75, -.66, -.72], 4.4, 5)
        for i in range(8):
            j = rng.normal(size=3)*np.array([.16, .10, .12]); L = 4.4*rng.uniform(.72, 1.10); p0 = top+np.array([np.sin(am)*.14, .04, -.10])+j*.5; u = np.array([np.sin(am)*.75, 1.0, -.55])*rng.uniform(.75, 1.15); loc(F, spline([p0-[0, .16, 0], p0+u*.42, p0+u*.86+[0, 0, -.12], p0+u*.95+j+d*L*.22, p0+u*.80+j*1.8+d*L*.52, p0+u*.65+j*2.4+d*L*.80, p0+u*.55+j*3+d*L], 15), rng.uniform(.16, .21), bs, .12, dark, tip, rng, 6, bead=.25, chunky=True)

# ------------------------------------------------------------------ 2. lion
@njit(cache=True)
def _e(x, y, z, a, b, c): q = (x*x/a/a+y*y/b/b+z*z/c/c)**.5; g = (x*x/a**4+y*y/b**4+z*z/c**4)**.5; return q*(q-1)/(g+1e-9)
@njit(cache=True)
def _s(a, b, k): h = max(k-abs(a-b), 0.0)/k; return min(a, b)-h*h*k*.25
@njit(cache=True)
def _c(x, y, z, ax, ay, az, bx, by, bz, ra, rb): px, py, pz = x-ax, y-ay, z-az; dx, dy, dz = bx-ax, by-ay, bz-az; h = min(max((px*dx+py*dy+pz*dz)/(dx*dx+dy*dy+dz*dz), 0.0), 1.0); return ((px-dx*h)**2+(py-dy*h)**2+(pz-dz*h)**2)**.5-(ra+(rb-ra)*h)
@njit(cache=True)
def lionsd(x, y, z):
    x = abs(x); d = _e(x, y-.15, z+.05, .98, 1.06, 1.06)
    d = _s(d, _c(x, y, z, .0, .42, .74, .0, .00, 1.42, .40, .30), .22)          # broad nose bridge
    d = _s(d, _e(x-.58, y+.10, z-.66, .44, .40, .46), .24)                       # cheekbones
    d = _s(d, _e(x-.23, y+.40, z-1.26, .37, .30, .44), .14)                      # whisker pads
    d = _s(d, _e(x, y+.80, z-1.02, .42, .28, .40), .16)                          # chin
    d = _s(d, _c(x, y, z, .16, .50, 1.00, .78, .66, .62, .16, .14), .14)         # brow
    d = _s(d, _e(x, y-.02, z-1.60, .24, .15, .14), .07)                          # nose pad
    ex, ey, ez = x-.92, y-1.02, z+.02; d = _s(d, _e(ex*.92+ey*.30, ey*.95-ex*.30, ez, .36, .42, .17), .10); d = -_s(-d, _e(ex*.92+ey*.30, ey*.95-ex*.30, ez-.17, .23, .28, .15), .05)   # ears
    d = -_s(-d, _e(x-.42, y-.27, z-1.10, .22, .135, .20), .06)                   # eye hollows
    m = abs(y+.60-.10*nss(.0, .5, x)-.02)-.018; m = max(m, max(x-.60, 1.0-z)); d = -_s(-d, m, .06); s = max(abs(x)-.016, max(y+.12, max(-(y+.60), 1.3-z))); d = -_s(-d, s, .05)
    d = -_s(-d, _e(x-.13, y+.03, z-1.70, .06, .045, .08), .04)
    return d+.012*gn(x*6, y*6, z*6, 3)
@njit(parallel=True, cache=True)
def lgrid(X, Y, Z):
    o = np.empty(X.shape, np.float32)
    for i in prange(X.shape[0]):
        for j in range(X.shape[1]):
            for k in range(X.shape[2]): o[i, j, k] = lionsd(X[i, j, k], Y[i, j, k], Z[i, j, k])
    return o
def lion(F, rng):
    J = F.J; h = .034; gx = np.arange(-1.5, 1.5, h); gy = np.arange(-1.35, 1.75, h); gz = np.arange(-1.3, 2.0, h); X, Y, Zz = np.meshgrid(gx, gy, gz, indexing='ij'); a = lgrid(X, Y, Zz); v, f, _, _ = marching_cubes(a, 0); v = (v*h+[gx[0], gy[0], gz[0]]).astype(np.float32); f = f.astype(np.int32)
    for _ in range(8):
        if len(f) <= 9200: break
        v, f = fs.simplify(v, f, target_count=max(9000, len(f)//2), agg=5)
    SC = 1.34; off = np.array([0, 10.98, .12]); q = np.asarray(v, float); x, y, z = np.abs(q[:, 0]), q[:, 1], q[:, 2]
    fur, deep, cream, nose, line = lin(186, 124, 72), lin(118, 68, 40), lin(240, 220, 188), lin(52, 26, 26), lin(26, 12, 14)
    c = np.tile(fur, (len(q), 1)); 
    def lay(k, col): nonlocal c; k = np.clip(k, 0, 1)[:, None]; c = c*(1-k)+col*k
    lay(ss(.35, 1.0, y)*.45*(z > .2), deep); lay(ss(.34, .10, np.hypot((x-.24)*1.0, (y+.42)*1.15))*(z > .95), cream); lay(ss(.50, .30, np.hypot(x, (y+.82)*1.2))*(z > .6), cream); lay(ss(.045, .02, np.abs(x-.02))*(z > 1.35)*(y < -.10)*(y > -.6), line)
    lay(ss(.27, .21, np.hypot(x, (y-.0)*1.55))*(z > 1.46), nose); lay(ss(.34, .24, np.hypot((x-.42)*1.0, (y-.28)*1.5))*(z > .6), line); lay(ss(.05, .02, np.abs(y+.60-.10*ss(0, .5, x)-.02))*(x < .62)*(z > .95), line); lay(ss(.9, 1.1, y)*(z > .02)*(x > .7)*.8, deep)
    for i, (yy, zz) in enumerate(((.86, .75), (1.0, .55), (.72, .90))): lay(ss(.05, .02, np.abs(y-yy-.12*x))*(x < .30)*(x > .05)*(z > .3), deep)
    p = Part(q*SC+off, f, q[:, [0, 1]]*1.4, c, .72, 0, 0, 0); F.put(p, bones={'head': 1}); 
    if trimesh.Trimesh(p.v, p.f, process=False).volume < 0: p.f = p.f[:, ::-1]
    for s in (-1, 1):  # sharp burning eyes, heavy lids
        nm = 'eye_'+('l' if s > 0 else 'r'); e = np.array([s*.42, .265, 1.00])*SC+off; F.bone(nm, 'head', e); m, n = 8, 25; aa = np.linspace(0, 2*np.pi, n); R = np.linspace(0, 1, m); V = []; U = []
        for r in R:
            for t in aa: ux, uy = np.cos(t)*r, np.sin(t)*r; V.append(e+np.array([ux*.225*SC, (uy*.128*(1 if uy < 0 else .85)+s*ux*.040)*SC, (.105-.06*(ux*s > 0)*abs(ux)-.03*abs(ux))*SC])); U.append([ux*1.45-s*.12, uy*1.02])
        p = Part(V, quads(m, n, False, True), U, lin(255, 176, 40), .1, 0, 0, 9); F.put(p, bones={nm: 1})
        F.put(tube(np.array([[s*.16, .235, 1.17], [s*.30, .355, 1.17], [s*.48, .415, 1.09], [s*.68, .415, .90]])*SC+off, np.array([.030, .050, .055, .020])*SC, 6, col=line, rough=.8), bones={'head': 1})
        F.put(tube(np.array([[s*.13, .44, 1.17], [s*.30, .56, 1.12], [s*.54, .68, .95], [s*.80, .86, .66]])*SC+off, np.array([.055, .105, .090, .015])*SC, 6, col=lin(40, 22, 14), rough=.85, det=FUR), bones={'head': 1})
        F.put(tube(np.array([[s*.21, -.56, 1.50], [s*.215, -.68, 1.50], [s*.21, -.79, 1.46]])*SC+off, np.array([.052, .042, .008])*SC, 6, col=lin(246, 238, 220), rough=.25), bones={'head': 1})
    # the mane is his locs
    dark, tip = lin(38, 22, 14), lin(222, 142, 46); gr = {}
    for i in range(112): u = i/112; el = np.arcsin(1-2*u); az = i*2.39996; d = np.array([np.sin(az)*np.cos(el), np.sin(el), np.cos(az)*np.cos(el)]); 
    dirs = []
    for ring_, (z0, r0, cnt) in enumerate(((.46, .98, 20), (.10, 1.06, 22), (-.34, 1.00, 20), (-.74, .76, 13))):
        for i in range(cnt): dirs.append((ring_, i/cnt*2*np.pi+ring_*.33+rng.uniform(-.06, .06), z0, r0))
    for ring_, an, z0, r0 in dirs: gr.setdefault((ring_ > 1, int((an % (2*np.pi))/(2*np.pi)*7.999)), []).append((ring_, an, z0, r0))
    for gi, (g, lst) in enumerate(sorted(gr.items())):
        am = np.angle(np.mean([np.exp(1j*l[1]) for l in lst])); bk = g[0]; b0 = np.array([np.sin(am)*1.25, .12+np.cos(am)*1.20, -.15 if not bk else -.75])*SC+off; dd = np.array([np.sin(am)*.80, -.62+.42*max(np.cos(am), 0), -.45 if not bk else -.85]); L = 2.5 if not bk else 3.3; bs, d = chain(F, f'loc{gi}', b0, dd, L, 3)
        for ring_, an, z0, r0 in lst:
            o = np.array([np.sin(an), np.cos(an), 0]); p0 = np.array([np.sin(an)*r0, .12+np.cos(an)*r0*1.02, z0])*SC+off; ll = L*rng.uniform(.80, 1.12); j = rng.normal(size=3)*.12; out = o*(1.02 if ring_ < 2 else .62)+np.array([0, .16, .10-.26*ring_]); path = spline([p0-o*.22, p0+out*.42, p0+out*.98+d*ll*.06, p0+out*1.18+j+d*ll*.36, p0+out*1.10+j*1.6+d*ll*.70, p0+out*.95+j*2+d*ll], 13); loc(F, path, rng.uniform(.22, .28), bs, .12, dark, tip, rng, 6, bead=.16, chunky=True)
# ------------------------------------------------------------------ 3. a drawn face: clean planes, the features are inked by the shader
@njit(cache=True)
def _x(a, b, k): return -_s(-a, -b, k)
@njit(cache=True)
def facesd(x, y, z):
    x = abs(x); cr = _e(x, y-.33, z+.12, .87, .97, 1.08)
    f = _x(z-1.03+.38*x*x+.10*max(y, 0.0)**2, .906*(x-.80)-.423*(y+.10), .50); f = _x(f, -.861*(y+1.34)-.509*(z-.93), .24); f = _x(f, -z-.30, .3); f = _x(f, y-.55, .5); d = _s(cr, f, .34)
    d = _s(d, _c(x, y, z, .0, .19, .97, .50, .27, .80, .055, .05), .20)         # brow
    d = -_s(-d, _e(x-.41, y+.02, z-1.13, .29, .17, .17), .13)                    # the eye sits back a little
    d = _s(d, _c(x, y, z, .0, .10, .95, .0, -.37, 1.17, .030, .062), .13); d = _s(d, _e(x-.105, y+.415, z-1.03, .085, .065, .10), .07)   # nose
    d = _s(d, _e(x, y+.735, z-.985, .24, .065, .075), .09); d = _s(d, _e(x, y+.865, z-.965, .185, .075, .085), .09)                      # lips
    d = _s(d, _e(x, y+1.20, z-.88, .25, .17, .17), .20)                          # chin
    d = _s(d, _c(x, y, z, .0, -.75, -.20, .0, -1.9, -.24, .575, .62), .12)       # neck
    ex, ey, ez = x-.89, y+.03, z+.06; d = _s(d, _e(ex*.9-ez*.42, ey-ez*.25, ez*.9+ex*.42, .085, .29, .18), .05); d = -_s(-d, _e(ex-.085, ey-ez*.25-.03, ez-.03, .06, .17, .09), .04)
    return d
@njit(parallel=True, cache=True)
def fgrid(X, Y, Z):
    o = np.empty(X.shape, np.float32)
    for i in prange(X.shape[0]):
        for j in range(X.shape[1]):
            for k in range(X.shape[2]): o[i, j, k] = facesd(X[i, j, k], Y[i, j, k], Z[i, j, k])
    return o
def anime(F, rng):
    J = F.J; h = .030; SC = 1.07; off = np.array([0, 10.94, .50]); gx = np.arange(-1.2, 1.2, h); gy = np.arange(-1.95, 1.5, h); gz = np.arange(-1.4, 1.5, h); X, Y, Zz = np.meshgrid(gx, gy, gz, indexing='ij'); a = fgrid(X, Y, Zz); a[:, 0] = np.maximum(a[:, 0], .02); v, f, _, _ = marching_cubes(a, 0); v = (v*h+[gx[0], gy[0], gz[0]]).astype(np.float32); f = f.astype(np.int32)
    for _ in range(8):
        if len(f) <= 8600: break
        v, f = fs.simplify(v, f, target_count=max(8400, len(f)//2), agg=4)
    q = np.asarray(v, float); e = 2e-3; G = lambda w, r: np.stack([(np.array([facesd(*(p+d*r)) for p in w])-np.array([facesd(*(p-d*r)) for p in w])) for d in np.eye(3)], 1); n = G(q, .012); n /= np.linalg.norm(n, axis=1, keepdims=True)+1e-9; n2 = G(q, .09); n2 /= np.linalg.norm(n2, axis=1, keepdims=True)+1e-9
    x, y, z = q.T; r = q-np.array([0, .05, -.10]); r /= np.array([.95, 1.5, 1.0])**2; r /= np.linalg.norm(r, axis=1, keepdims=True); fr = ss(.25, .55, z)*ss(-1.15, -.95, y)*(1-ss(.45, .8, y)*.4); nose = np.exp(-((np.hypot(x*1.3, (y+.30)))/.20)**2)*(z > .9); k = (fr*(1-nose*.85)*.62)[:, None]; n = n*.45+n2*.55; n = n*(1-k)+r*k; n /= np.linalg.norm(n, axis=1, keepdims=True)
    skin = np.array([112, 73, 52]); p = Part(q*SC+off, f, q[:, :2], lin(*skin), .62, 0, 0, 10); p.p[:, 1] = np.clip((z+1.3)/2.6, 0, 1); w = np.zeros((len(q), 160)); kk = ss(-1.65, -1.05, y); w[:, F.bi['head']] = kk; w[:, F.bi['neck_01']] = 1-kk; F.put(p, w=w); 
    if trimesh.Trimesh(p.v, p.f, process=False).volume < 0: p.f = p.f[:, ::-1]
    p.n = n; p.aomin = np.where(z > .2, .74, .3)
    jaw = np.zeros((len(q), 3)); m = ss(-.72, -1.15, y)*ss(-.2, .5, z)*ss(-1.75, -1.30, y); jaw[:, 1] = -.15*m; jaw[:, 2] = -.03*m; p.m0 = jaw*SC; F.morphs = 1
    at = lambda *c: np.array(c, float)*SC+off
    def surf(d, c0=(0, .35, -.12)):                      # walk out from the middle of the head to its skin
        c0 = np.array(c0, float); d = np.asarray(d, float); d = d/np.linalg.norm(d); lo, hi = 0.0, 2.2
        for _ in range(26): m_ = (lo+hi)/2; lo, hi = (m_, hi) if facesd(*(c0+d*m_)) < 0 else (lo, m_)
        return c0+d*lo
    brass, leather = lin(204, 146, 58), lin(64, 38, 26)
    # goggles pushed up off his eyes
    gc = []
    for s in (-1, 1):
        d = np.array([s*.42, .47, .98]); c = surf(d); ax = np.array([s*.26, .42, .86]); ax /= np.linalg.norm(ax); X_ = np.cross([0, 1, 0], ax); X_ /= np.linalg.norm(X_); Y_ = np.cross(ax, X_); c = c+ax*.07; gc.append((c, ax, X_, Y_)); a_ = np.linspace(0, 2*np.pi, 25)
        prof = [(.335, -.13), (.345, .06), (.375, .09), (.375, .16), (.325, .19), (.285, .17), (.280, .08)]; v_ = np.array([c+X_*np.sin(t)*r_*1.06+Y_*np.cos(t)*r_*.94+ax*z_ for r_, z_ in prof for t in a_]); pt = Part(v_*SC+off, quads(len(prof), 25, False), np.stack([np.tile(a_, len(prof)), np.repeat(np.arange(len(prof))*.2, 25)], 1), brass, .3, .95, 0, METAL); F.put(pt, bones={'head': 1})
        v_ = np.array([c+X_*np.sin(t)*r_*1.06+Y_*np.cos(t)*r_*.94+ax*(.09+.045*(1-(r_/.29)**2)) for r_ in (0, .1, .2, .29) for t in a_]); uv = np.array([[np.sin(t)*r_/.29, np.cos(t)*r_/.29] for r_ in (0, .1, .2, .29) for t in a_]); F.put(Part(v_*SC+off, quads(4, 25, False), uv, lin(20, 92, 120), .05, 0, 0, 11), bones={'head': 1})
        for t in np.linspace(0, 2*np.pi, 7)[:-1]: F.put(ball((c+X_*np.sin(t+.3)*.352+Y_*np.cos(t+.3)*.352*.92+ax*.17)*SC+off, .030*SC, 6, 3, col=brass*1.25, rough=.25, metal=.95), bones={'head': 1})
    b0, b1 = gc[0][0]+gc[0][1]*.07, gc[1][0]+gc[1][1]*.07; F.put(tube(np.array([b0+[.30, 0, .03], (b0+b1)/2+[0, .02, .07], b1+[-.30, 0, .03]])*SC+off, .060*SC, 7, col=brass, rough=.3, metal=.95, det=METAL), bones={'head': 1})
    sp = []; 
    for t in np.linspace(.62, 2*np.pi-.62, 33): c = surf([np.sin(t), .42-.10*np.cos(t)-.12, np.cos(t)]); sp.append((c, c-np.array([0, c[1], -.12])))
    rows = []
    for e_, o_ in ((.105, .0), (.095, .045), (0, .055), (-.095, .045), (-.105, .0)): rows.append([c+np.array([0, e_, 0])+np.array([d[0], 0, d[2]])/np.hypot(d[0], d[2])*o_ for c, d in sp])
    F.put(Part(np.stack(rows, 1).reshape(-1, 3)*SC+off, quads(33, 5, False, True), np.stack(np.broadcast_arrays(np.linspace(0, .4, 5)[None], np.arange(33)[:, None]*.22), 2).reshape(-1, 2), leather, .7, 0, 0, LEATHER), bones={'head': 1})
    F.put(tube(np.array([[.99, -.30, .05], [1.02, -.40, .09], [1.0, -.49, .03], [.98, -.46, -.05], [.97, -.35, -.05], [.99, -.30, .03]])*SC+off, .022*SC, 6, cap=False, col=lin(232, 184, 80), rough=.25, metal=.95), bones={'head': 1})
    # scarf
    teal, gold = lin(24, 132, 126), lin(222, 170, 70); na, nb_ = 61, 13; A = np.linspace(0, 2*np.pi, na); B = np.linspace(0, 2*np.pi, nb_); v_, cc, uv = [], [], []
    for t in A:
        o = np.array([np.sin(t)*1.0, 0, np.cos(t)*1.04]); cen = np.array([0, 9.52-.36*(.5+.5*np.cos(t))**1.3-.05*np.sin(t*2+.6), .32])+o*np.array([.98, 0, .92]); u = o/np.linalg.norm(o)
        for b in B: k_ = 1+.13*np.sin(3*b+2*t+.5)+.07*np.sin(5*b-3*t); v_.append(cen+u*np.cos(b)*.27*k_+np.array([0, np.sin(b)*.36*k_, 0])-u*np.sin(b)*.10); cc.append(teal*(1+.10*np.sin(3*b+2*t+.5))); uv.append([b*.4, t*2.2])
    p2 = Part(v_, quads(na, nb_, False), uv, cc, .85, 0, 0, WEAVE); F.put(p2, bones={'spine_03': .62, 'neck_01': .38}); 
    if trimesh.Trimesh(p2.v, p2.f, process=False).volume < 0: p2.f = p2.f[:, ::-1]
    F.put(ball(np.array([-.34, 9.42, -.86]), .24, 9, 7, col=teal*.95, rough=.85, det=WEAVE), bones={'spine_03': 1})
    for i, (dx, L, wd) in enumerate(((-.46, 5.6, .40), (-.20, 4.6, .34))):
        n_ = 6; bs = []; st = np.array([dx, 9.36, -.96-.05*i]); par = 'spine_03'
        for j in range(n_): par = F.bones[F.bone(f'scarf{i}_{j}', par, st+np.array([-.05*j, -L/n_*j*.94, -L/n_*j*.34]))]; bs.append(par)
        m_ = 15; T_ = np.linspace(0, 1, m_); v_, uv, cc = [], [], []; ww = np.zeros((m_*5, 160))
        for a1, t in enumerate(T_):
            wid = wd*(.45+.65*ss(0, .30, np.array([t]))[0])
            for b1_, u in enumerate((-1, -.5, 0, .5, 1)):
                v_.append(st+np.array([-.05*t*n_+u*wid, -L*t*.94+.10*u*(t > .97), -L*t*.34+.09*np.sin(u*3.0+t*5)*min(1, t*4)])); uv.append([u*wid, t*L]); cc.append(gold if abs(t-.90) < .03 or abs(t-.80) < .012 else teal*(1+.12*np.cos(u*6))); k_ = min(t*n_, n_-1e-3); j = int(k_); fq = k_-j; ww[a1*5+b1_, F.bi[bs[j]]] = 1-max(0, fq-.5)
                if j+1 < n_: ww[a1*5+b1_, F.bi[bs[j+1]]] = max(0, fq-.5)
        F.put(Part(v_, quads(m_, 5, False, True), uv, cc, .84, 0, 0, WEAVE), w=ww); F.chains.append(dict(b=[F.bi[x] for x in bs], len=L/n_, kind='cloth'))
    # locs: swept back off the crown, chunky, sun-gold at the ends
    dark, tip = lin(34, 21, 18), lin(236, 168, 62); roots = []
    for i in range(170):
        yy = 1-2*(i+.5)/170; rr = np.sqrt(1-yy*yy); an = i*2.399963; d = np.array([rr*np.sin(an), yy, rr*np.cos(an)]); c = surf(d)
        if c[1] > .74+.10*ss(.1, .7, np.array([c[2]]))[0] and c[2] < .74: roots.append((c, d))
    gr = {}
    for c, d in roots: gr.setdefault((int(np.clip((np.arctan2(c[0], -c[2]+.9)+.95)/1.9*4.999, 0, 4)), c[2] < -.35), []).append((c, d))
    for gi, (g, lst) in enumerate(sorted(gr.items())):
        cm = np.mean([l[0] for l in lst], 0); L = (3.3 if g[1] else 3.0); dd = np.array([cm[0]*.62, -.86, -.62 if g[1] else -.50]); b0 = at(*(cm*np.array([1.05, 1.0, 1.0])+[0, .30, -.25])); bs, dv = chain(F, f'loc{gi}', b0, dd, L, 4)
        for c, d in lst:
            ll = L*rng.uniform(.80, 1.14); j = rng.normal(size=3)*np.array([.12, .08, .10]); up = d*np.array([.9, .8, .7])+np.array([0, .30, -.34]); up /= np.linalg.norm(up); p0 = at(*c); lift = rng.uniform(.55, .85); path = spline([p0-d*.10, p0+up*.34*lift, p0+up*.92*lift+np.array([0, 0, -.18]), p0+up*1.05*lift+dv*ll*.20+j*.6+[0, .06, -.12], p0+up*.95*lift+dv*ll*.48+j, p0+up*.85*lift+dv*ll*.76+j*1.5, p0+up*.8*lift+dv*ll+j*2], 14); loc(F, path, rng.uniform(.165, .215), bs, .14, dark, tip, rng, 6, bead=.22, chunky=True)
    for k_, (pts, r_) in enumerate((([(-.20, .98, .70), (-.26, 1.24, .98), (-.46, 1.06, 1.22), (-.68, .58, 1.26), (-.84, .06, 1.06), (-.88, -.44, .92)], .125), ([(-.34, 1.0, .62), (-.46, 1.22, .86), (-.70, .92, 1.06), (-.90, .40, .98), (-.99, -.12, .82), (-.98, -.60, .72)], .135), ([(.40, .98, .60), (.58, 1.18, .82), (.82, .86, .92), (.98, .36, .80), (1.02, -.14, .62)], .125))):
        P = [at(*q_) for q_ in pts]; bs, dv = chain(F, f'locF{k_}', P[2], P[-1]-P[2], np.linalg.norm(P[-1]-P[2]), 3); loc(F, spline(P, 14), r_*1.15, bs, .36, dark, tip, rng, 6, bead=0, chunky=True)
def make(F, head, rng): F.nc, F.nb, F.cc = len(F.parts), len(F.bones), len(F.chains); {'human': human, 'helm': helm, 'lion': lion, 'anime': anime}[head](F, rng)
