# Bodies: final shape, skin weights, face shapes, and painted skin (colour, surface, shade/roughness/glow)
import sys, json, numpy as np, trimesh, os
from numba import njit, prange
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter
from PIL import Image
from sculpt import *; from noise import gn, fbm, ridged, _h
Z = [(a, (1.10 if 'maxmuscle-averageweight' in a and 'universal' in a else w)) for a, w in ZION]
CFG = {'zion': dict(t=Z, k=(1.5, .95), nav=4.35, st=6.6, sx=1.0, height=1.90), 'calf': dict(t=CALF, k=(1.6, 1.45), nav=5.35, st=7.72, sx=1.22, height=2.62)}
YELL = [('mouth-open', .80), ('mouth-depression-retraction', .5), ('mouth-upward-retraction', .45), ('eyebrows-left-down', 1), ('eyebrows-right-down', 1), ('nose-left-dilatation', .7), ('nose-right-dilatation', .7), ('nose-compression', .3), ('eye-left-slit', .2), ('eye-right-slit', .2), ('neck-platysma', .6)]
GRIT = [('eyebrows-left-down', .9), ('eyebrows-right-down', .9), ('mouth-compression', .25), ('mouth-retraction', .35), ('mouth-upward-retraction', .25), ('nose-left-dilatation', .4), ('nose-right-dilatation', .4), ('eye-left-slit', .35), ('eye-right-slit', .35)]

@njit(cache=True, parallel=True)
def seg(P, A, B, w):       # smallest distance/width to a set of line pieces
    out = np.empty(len(P), np.float64)
    for i in prange(len(P)):
        m = 1e9
        for k in range(len(A)):
            ax, ay = A[k, 0], A[k, 1]; bx, by = B[k, 0]-ax, B[k, 1]-ay; px, py = P[i, 0]-ax, P[i, 1]-ay; h = min(max((px*bx+py*by)/(bx*bx+by*by+1e-12), 0.0), 1.0); d = ((px-bx*h)**2+(py-by*h)**2)**.5/w
            if d < m: m = d
        out[i] = m
    return out
def curve(pts, n=10):
    p = np.array(pts, float); t = np.arange(len(p)); q = np.linspace(0, len(p)-1, n*(len(p)-1)+1)
    from scipy.interpolate import make_interp_spline as mk
    s = mk(t, p, k=min(3, len(p)-1))(q); return s[:-1], s[1:]
FRONT = [([(0, .0), (0, .5), (0, 1.0)], .10, .075, 0), ([(0, -.1), (0, -.7)], .035, .06, 0), ([(.80, .97), (.90, .62), (.86, .2), (.78, -.2), (.52, -.78)], .105, .10, 1),
 ([(.04, .75), (.45, .72), (.86, .64)], .095, .075, 1), ([(.04, .41), (.45, .41), (.88, .36)], .10, .075, 1), ([(.04, .06), (.45, .07), (.86, .05)], .085, .075, 1),
 ([(1.62, -.12), (1.18, -.45), (.52, -.92)], .13, .11, 1), ([(1.18, .84), (1.45, .87), (1.78, .99)], .085, .075, 1), ([(1.18, .66), (1.5, .70), (1.88, .84)], .09, .075, 1), ([(1.16, .48), (1.45, .52), (1.86, .66)], .085, .075, 1), ([(1.14, .30), (1.4, .34), (1.78, .48)], .07, .075, 1),
 ([(.06, 1.0), (.6, .915), (1.2, .905), (1.85, 1.08), (2.35, 1.38)], .11, .09, 1), ([(2.42, 1.36), (2.22, 1.72), (1.75, 2.02), (1.2, 2.12)], .09, .11, 1), ([(.22, 1.94), (.9, 2.03), (1.7, 2.16), (2.2, 2.22)], .06, .08, 1), ([(.16, 2.14), (.8, 2.24), (1.5, 2.34)], .05, .10, 1), ([(0, 1.05), (0, 1.5), (0, 1.9)], .085, .075, 0), ([(1.5, .16), (1.2, .02), (.95, -.1)], .05, .08, 1)]
BACK = [([(0, -.15), (0, .6), (0, 1.5), (0, 2.3)], .11, .09, 0), ([(.62, 1.95), (.74, 1.6), (.98, 1.28), (1.4, 1.12)], .09, .10, 1), ([(.22, .10), (.7, .34), (1.25, .68), (1.85, 1.02)], .09, .10, 1), ([(.50, -.1), (.56, .4), (.66, .9)], .06, .09, 1), ([(.08, .95), (.42, 1.28), (.85, 1.8), (1.4, 2.12)], .06, .09, 1), ([(1.15, 1.25), (1.7, 1.52), (2.3, 1.68)], .085, .09, 1), ([(1.0, 1.75), (1.6, 1.92), (2.2, 1.98)], .06, .09, 1), ([(.3, -.35), (1.0, -.22), (1.6, -.05)], .05, .10, 1)]

class Sculpt:              # a height added on the skin, readable at any point
    def __init__(s, name, J, scar=None): s.n, s.J, s.c, s.scar = name, J, CFG[name], scar
    def limb(s, P, a, b):  # along the limb, around it
        A, B = s.J[a], s.J[b]; ax = B-A; L = np.linalg.norm(ax); ax /= L; q = P-A; t = q@ax/L; r = q-(q@ax)[:, None]*ax; f = np.array([0, 0, 1.0]); f -= ax*(f@ax); f /= np.linalg.norm(f); g = np.cross(ax, f); return t, np.arctan2(r@g, r@f), np.linalg.norm(r, axis=1), L
    def __call__(s, P, N):
        c = s.c; k = c['st']-c['nav']; q = np.stack([np.abs(P[:, 0])/c['sx'], (P[:, 1]-c['nav'])/k*2.25], 1); d = np.zeros(len(P)); front = ss(.05, .4, N[:, 2]); back = ss(.05, .4, -N[:, 2]); tor = (1-ss(2.35, 2.75, q[:, 0]))*ss(-2.3, -1.9, q[:, 1])*(1-ss(5.0, 5.4, q[:, 1]))
        for lst, m in ((FRONT, front), (BACK, back)):
            sel = np.where(m*tor > .01)[0]
            for pts, dep, w, _ in lst:
                A, B = curve([(x, y*2.25) for x, y in pts]); e = seg(q[sel], A, B, w*1.15); d[sel] -= dep*1.15*np.exp(-e*e)*(m*tor)[sel]
        # bulge of each ab between the grooves
        for sd in 'lr':
            t, a, r, L = s.limb(P, sd+'-shoulder', sd+'-elbow'); near = (r < 1.6)*(t > -.05)*(t < 1.02)*(np.abs(P[:, 0]) > 2.0); w = near*ss(.30, .45, t)*(1-ss(.92, 1.02, t))
            for ang in (1.45, -1.5): e = np.angle(np.exp(1j*(a-ang)))/.20; d -= .075*np.exp(-e*e)*w
            v = .36+.16*np.abs(np.angle(np.exp(1j*(a-0.4))))/1.6; e = (t-v)/.05; d -= .07*np.exp(-e*e)*near*(np.abs(a) < 2.4)
            t, a, r, L = s.limb(P, sd+'-elbow', sd+'-hand'); near = (r < 1.2)*(t > .02)*(t < .97)
            for ang, dp in ((.5, .05), (2.1, .055), (-1.0, .05), (-2.4, .045)): e = np.angle(np.exp(1j*(a-ang-.5*t)))/.17; d -= dp*np.exp(-e*e)*near*ss(.04, .2, t)*(1-ss(.62, .85, t))
            # raised veins
            for j, (a0, fr, am) in enumerate(((.1, 7, .34), (1.1, 6, .30), (-.7, 8, .28))):
                wob = am*np.sin(t*fr+j*2.1)+.18*np.sin(t*fr*2.7+j); e = np.angle(np.exp(1j*(a-a0-wob)))*r/.055; d += .032*np.exp(-e*e)*near*ss(.05, .2, t)*(1-ss(.8, .97, t))
            t, a, r, L = s.limb(P, sd+'-knee', sd+'-ankle'); near = (r < 1.3)*(t > .05)*(t < 1)
            for ang in (.7, -.7, 2.4, -2.4): e = np.angle(np.exp(1j*(a-ang)))/.18; d -= .05*np.exp(-e*e)*near*ss(.05, .2, t)*(1-ss(.55, .8, t))
        if s.scar is not None: d += s.scar(P)*.020
        d += fine(P, 9 if s.n == 'zion' else 4)*(.0040 if s.n == 'zion' else .02)
        if s.n == 'calf': d -= crack(P)*.09
        return d
@njit(cache=True, parallel=True)
def fine(P, s):
    o = np.empty(len(P))
    for i in prange(len(P)): x, y, z = P[i]; o[i] = gn(x*24, y*24, z*24, s)*.5+gn(x*47, y*47, z*47, s+1)*.5+gn(x*7, y*7, z*7, s+2)*.6
    return o
@njit(cache=True, parallel=True)
def nz(P, f, o, s):
    r = np.empty(len(P))
    for i in prange(len(P)): r[i] = fbm(P[i, 0]*f, P[i, 1]*f, P[i, 2]*f, o, s)*2
    return r
@njit(cache=True, parallel=True)
def _crack(P):
    r = np.empty(len(P))
    for i in prange(len(P)):
        x, y, z = P[i]; x += .55*gn(x*.9, y*.9, z*.9, 3); y += .55*gn(x*.9+7, y*.9, z*.9, 4); z += .4*gn(x*.9, y*.9+5, z*.9, 5); f = 1.02; X, Y, Zz = x*f, y*f*.82, z*f; ix, iy, iz = int(np.floor(X)), int(np.floor(Y)), int(np.floor(Zz)); a = 9.0; b = 9.0
        for p in range(-1, 2):
            for q in range(-1, 2):
                for w in range(-1, 2):
                    h = _h(ix+p, iy+q, iz+w, 7); d = ((ix+p+(h & 1023)/1023.0-X)**2+(iy+q+((h >> 10) & 1023)/1023.0-Y)**2+(iz+w+((h >> 20) & 1023)/1023.0-Zz)**2)**.5
                    if d < a: b = a; a = d
                    elif d < b: b = d
        r[i] = b-a
    return r
def crack(P): return np.exp(-(_crack(P)/.050)**2)

@njit(cache=True)
def raster(uv, f, vals, R):
    W = np.zeros((R, R, vals.shape[1]), np.float32); M = np.zeros((R, R), np.uint8)
    for t in range(len(f)):
        a, b, c = uv[f[t, 0]]*R, uv[f[t, 1]]*R, uv[f[t, 2]]*R; den = (b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1])
        if abs(den) < 1e-9: continue
        x0 = max(int(min(a[0], b[0], c[0])-1), 0); x1 = min(int(max(a[0], b[0], c[0])+2), R); y0 = max(int(min(a[1], b[1], c[1])-1), 0); y1 = min(int(max(a[1], b[1], c[1])+2), R)
        for y in range(y0, y1):
            for x in range(x0, x1):
                px, py = x+.5, y+.5; l0 = ((b[1]-c[1])*(px-c[0])+(c[0]-b[0])*(py-c[1]))/den; l1 = ((c[1]-a[1])*(px-c[0])+(a[0]-c[0])*(py-c[1]))/den; l2 = 1-l0-l1; e = -.002
                if l0 >= e and l1 >= e and l2 >= e:
                    M[y, x] = 1
                    for k in range(vals.shape[1]): W[y, x, k] = l0*vals[f[t, 0], k]+l1*vals[f[t, 1], k]+l2*vals[f[t, 2], k]
    return W, M
def bleed(im, m, n=10):
    im = im.copy(); m = m.astype(bool).copy()
    for _ in range(n):
        s = np.zeros_like(im); c = np.zeros(m.shape, np.float32)
        for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0), (1, 1), (-1, -1), (1, -1), (-1, 1)): mm = np.roll(m, (dy, dx), (0, 1)); s += np.roll(im, (dy, dx), (0, 1))*mm[..., None]; c += mm
        new = (~m) & (c > 0); im[new] = (s/np.maximum(c, 1)[..., None])[new]; m |= new
    return im

def rig(v):
    R = json.load(open(MH+'rig.game_engine.json')); _, _, f, _, g, gn = base(); H = {}; T = {}
    for b, e in R.items():
        for key, D in (('head', H), ('tail', T)):
            q = e[key]
            if q['strategy'] == 'CUBE': D[b] = v[np.unique(np.concatenate([f[i] for i in np.where(g == gn[q['cube_name']])[0]]))].mean(0)
            elif 'vertex_indices' in q: D[b] = v[q['vertex_indices']].mean(0)
            else: D[b] = v[q['vertex_index']]
    order = []; 
    def rec(p):
        for b, e in R.items():
            if e['parent'] == p: order.append(b); rec(b)
    rec(''); return order, {b: R[b]['parent'] for b in R}, H, T

def fold(name):
    c = CFG[name]; v, vt, f, ft, g, gn = shape(c['t']); fi = np.where(g == gn['body'])[0]; body = [f[i] for i in fi]; J = joints(v, f, g, gn); o, u, fb, w = sharpen(v, body, J, *c['k']); return c, v, o, vt, f, ft, g, gn, fi, body, J, u

def scar_tree(P, N, J, seed=4):      # lightning burn: right hand -> arm -> chest -> heart, with side branches
    rng = np.random.default_rng(seed); sel = (P[:, 1] > 3) ; Q = P[sel]; tree = cKDTree(Q); NN = N[sel]; pts = []; wid = []
    def snap(p): i = tree.query(p)[1]; return Q[i], NN[i]
    def walk(p, d, w, n, dep):
        for i in range(n):
            p, nn = snap(p); d = d-nn*(d@nn); d /= np.linalg.norm(d)+1e-9; pts.append(p); wid.append(w*(1-.7*i/n))
            if dep < 3 and rng.random() < (.075 if dep == 0 else .055): a = rng.choice([-1, 1])*rng.uniform(.5, 1.1); e = d*np.cos(a)+np.cross(nn, d)*np.sin(a); walk(p+e*.03, e, w*.66, int(n*rng.uniform(.3, .6)), dep+1)
            a = rng.normal()*.26; d = d*np.cos(a)+np.cross(nn, d)*np.sin(a); p = p+d*.030
    f = np.array([0, 0, .55]); way = [J['r-hand']+[0, -.4, .7], (J['r-hand']+J['r-elbow'])/2+f*1.3, J['r-elbow']+f*1.2, (J['r-shoulder']+J['r-elbow'])/2+f*1.6, J['r-shoulder']+[.1, .1, 1.2], [-1.5, 8.0, 2.0], [-.7, 7.6, 2.0], [-.15, 7.35, 2.0]]
    for a, b in zip(way[:-1], way[1:]):
        a, b = np.array(a, float), np.array(b, float); n = int(np.linalg.norm(b-a)/.028)
        for i in range(n):
            p = a+(b-a)*(i/n)+np.array([.10*np.sin(i*.31+a[0]*9), .10*np.sin(i*.23+a[1]*5), 0])+rng.normal(size=3)*.012; p, nn = snap(p); pts.append(p); wid.append(.050)
            if rng.random() < .10: d = (b-a)/np.linalg.norm(b-a); d -= nn*(d@nn); s = rng.choice([-1, 1])*rng.uniform(.4, 1.3); e = d*np.cos(s)+np.cross(nn, d)*np.sin(s); walk(p, e, .036, int(rng.uniform(22, 70)), 1)
    for k in range(9): a = rng.uniform(0, 6.28); walk(np.array([-.1, 7.3, 1.9]), np.array([np.cos(a), np.sin(a), 0]), .040, int(rng.uniform(35, 85)), 0)
    walk(np.array([-.75, 9.1, .9]), np.array([.15, 1, .3]), .038, 70, 0)
    pts = np.array(pts); wid = np.array(wid); t2 = cKDTree(pts)
    def fn(p):
        d, i = t2.query(p, distance_upper_bound=.35); ok = np.isfinite(d); o = np.zeros(len(p)); o[ok] = np.exp(-(d[ok]/wid[i[ok]])**2); return o
    return fn

def paint(name, R=2048):
    c, v0, o, vt, f, ft, g, gn, fi, body, J, u = fold(name); tri = []; tuv = []
    for i in fi:
        q, r = f[i], ft[i]
        for k in range(1, len(q)-1): tri.append([q[0], q[k], q[k+1]]); tuv.append([r[0], r[k], r[k+1]])
    tri = np.array(tri); tuv = np.array(tuv); n = normals(o, body); m = trimesh.Trimesh(o, tri, process=False)
    # soft shade per vertex
    rng = np.random.default_rng(0); D = rng.normal(size=(72, 3)); D /= np.linalg.norm(D, axis=1, keepdims=True); uu = np.unique(tri); acc = np.zeros(len(o)); tot = np.zeros(len(o)); from trimesh.ray.ray_pyembree import RayMeshIntersector as RI
    ri = RI(m)
    for d in D:
        cs = n[uu]@d; k = cs > .05; org = o[uu][k]+n[uu][k]*.03; hit = ri.intersects_first(org, np.tile(d, (k.sum(), 1))) >= 0; dist = np.zeros(k.sum()); acc[uu[k]] += cs[k]*(~hit); tot[uu[k]] += cs[k]
    ao = np.ones(len(o)); ao[uu] = acc[uu]/tot[uu]
    corner = tri.ravel(); uvc = vt[tuv.ravel()].copy(); uvc[:, 1] = 1-uvc[:, 1]; vals = np.hstack([o[corner], n[corner], ao[corner][:, None]]).astype(np.float32); W, M = raster(uvc, np.arange(len(corner)).reshape(-1, 3), vals, R)
    k = M > 0; P = W[k][:, :3].astype(float); N = W[k][:, 3:6].astype(float); N /= np.linalg.norm(N, axis=1, keepdims=True); A = W[k][:, 6].astype(float)
    sc = scar_tree(P[::2], N[::2], J) if name == 'zion' else None; S = Sculpt(name, J, sc)
    t = np.cross(N, np.where(np.abs(N[:, 1:2]) < .9, [[0, 1, 0]], [[1, 0, 0]])); t /= np.linalg.norm(t, axis=1, keepdims=True); b = np.cross(N, t); e = .022
    h0 = S(P, N); hx = S(P+t*e, N); hy = S(P+b*e, N); bump = 1.0; N2 = N-(t*((hx-h0)/e)[:, None]+b*((hy-h0)/e)[:, None])*bump; N2 /= np.linalg.norm(N2, axis=1, keepdims=True)
    cav = np.clip(1+h0*2.6, .35, 1.12); x, y, z = P.T; ax = np.abs(x); mott = nz(P, 1.1, 4, 5); mid = nz(P, 4.2, 3, 8)
    if name == 'zion':
        col = np.array([.128, .056, .030])*np.ones((len(P), 1)); col *= (1+.20*mott+.10*mid)[:, None]
        face = ss(9.4, 9.9, y)*(ax < 1.0); warm = np.exp(-((ax-.45)/.22)**2-((y-10.62)/.22)**2)*ss(.7, 1.1, z); col *= 1+warm[:, None]*np.array([.30, .10, .05])
        lips = ss(.032, .0, np.abs(ax/.31)**2.2*.09+np.abs(y-(10.145+.0*ax))-(.092*(1-(ax/.31)**2)))*(z > 1.15)*(ax < .33); col = col*(1-lips[:, None])+np.array([.165, .060, .045])*lips[:, None]
        hx1, hx2 = J['l-hand'], J['r-hand']; dh = np.minimum(np.linalg.norm(P-hx1, axis=1), np.linalg.norm(P-hx2, axis=1)); hand = dh < 2.2; palm = np.zeros(len(P))
        for sd in 'lr':
            a, bb, cc = J[sd+'-finger-2-1'], J[sd+'-finger-5-1'], J[sd+'-hand']; pn = np.cross(a-cc, bb-cc); pn /= np.linalg.norm(pn); pn = pn if (pn@[(-1 if sd == 'l' else 1), -.3, 0]) > 0 else -pn; palm += (np.linalg.norm(P-cc, axis=1) < 2.4)*ss(.05, .55, N@pn)
        col = col*(1-palm[:, None]*.75)+np.array([.30, .165, .115])*palm[:, None]*.75
        col *= np.clip(cav, .3, 1.1)[:, None]**1.25
        # hair: brows, short beard, scalp
        by = 11.075+.055*np.sin(np.clip((ax-.10)/.5, 0, 1)*2.6)-.05*ss(.42, .60, ax); brow = np.exp(-((y-by)/(.040*(1-.55*ss(.35, .60, ax))))**2)*ss(.09, .14, ax)*(1-ss(.54, .62, ax))*(z > .8)
        jaw = ss(.52, .30, y-9.62-.62*ss(.35, .75, ax)*1.0-.0)*(y > 9.3)*ss(-.35, -.05, z-.0)*(ax < .80); chin = ss(.42, .20, np.hypot(ax*.95, (y-9.92)*1.05))*(z > .9); mus = np.exp(-((y-10.315-.0*ax+.10*ss(.12, .36, ax))/.052)**2)*(ax < .37)*(z > 1.1); side = np.exp(-((ax-.74)/.13)**2)*ss(9.85, 10.1, y)*(1-ss(10.9, 11.05, y))*ss(-.2, .1, z)*(z < 1.0)
        beard = np.clip(jaw*.85+chin*.95+mus*.85+side*.8, 0, 1)*(1-lips); hl = 11.62+.16*np.cos(np.clip(ax/.62, 0, 1)*np.pi)-.62*ss(.52, .78, ax); scalp = ss(-.05, .05, np.where(z > -.1, y-hl, y-10.35-.0)); scalp = np.where(z < -.1, ss(10.2, 10.35, y), scalp)*(y > 10.1); ear = (ax > .74)*(y > 10.35)*(y < 11.06)*(z > -.35)*(z < .45); scalp *= 1-ear*ss(.76, .80, ax)
        strand = .5+.5*nz(np.stack([x*15, y*3.2, z*15], 1), 1.0, 2, 33); hr = np.clip(np.maximum(brow*1.25, np.maximum(beard*(.55+.6*strand), scalp*.97)), 0, 1); col = col*(1-hr[:, None]*.93)+np.array([.010, .007, .006])*hr[:, None]*.93
        ro = .54+.05*mid-.05*warm-.12*lips+.20*hr; glow = np.clip(sc(P)*1.15, 0, 1)*(1-hr); col = col*(1-glow[:, None]*.35)+np.array([.36, .20, .15])*glow[:, None]*.35
        nail = np.zeros(len(P))
        for sd in 'lr':
            for q in range(1, 6): tip = J[f'{sd}-finger-{q}-4']; pr = J[f'{sd}-finger-{q}-3']; dd = tip-pr; dd /= np.linalg.norm(dd); nail += (np.linalg.norm(P-(tip-dd*.10), axis=1) < .13)*(palm < .05)
        col = col*(1-np.clip(nail, 0, 1)[:, None]*.5)+np.array([.34, .20, .15])*np.clip(nail, 0, 1)[:, None]*.5; ro -= .15*np.clip(nail, 0, 1)
    else:
        ck = crack(P); wide = np.exp(-(_crack(P)/.16)**2); col = np.array([.020, .017, .018])*np.ones((len(P), 1)); col *= (1+.45*mott+.22*mid)[:, None]; ash = ss(.1, .8, mott+.6*mid); col = col*(1-.32*ash[:, None])+np.array([.075, .066, .064])*.32*ash[:, None]; col += wide[:, None]*np.array([.055, .010, .002]); col *= np.clip(cav, .3, 1.15)[:, None]
        arms = np.zeros(len(P))
        for sd in 'lr': t_, a_, r_, L_ = S.limb(P, sd+'-elbow', sd+'-hand'); arms = np.maximum(arms, ss(-.5, .7, t_)*(np.abs(P[:, 0]) > 3)*(r_ < 2.2))
        chest = np.exp(-((x/1.5)**2+((y-8.3)/1.1)**2))*(z > 0); spine = np.exp(-(x/1.1)**2)*(z < 0)*ss(5, 7, y); area = np.clip(.20+.95*arms+.85*chest+.7*spine+.35*ss(-1, 1, nz(P, .45, 2, 77)*2), 0, 1); glow = np.clip(ck*1.2, 0, 1)*area; ro = .62+.14*mid-.2*glow
    out = np.zeros((R, R, 3), np.float32); out[k] = np.clip(col, 0, 1)**(1/2.2); C = out
    out = np.zeros((R, R, 3), np.float32); out[k] = N2*.5+.5; NM = out
    out = np.zeros((R, R, 3), np.float32); out[k] = np.stack([np.clip(A**1.0*np.clip(.35+.65*cav, 0, 1), 0, 1), np.clip(ro, .05, 1), glow], 1); X = out
    ims = []
    for im, res, q, nm in ((C, 1024, 88, 'c'), (NM, 1024, 90, 'n'), (X, 1024 if name == 'zion' else 1024, 84, 'x')):
        im = bleed(im, k); im = im.reshape(R//2, 2, R//2, 2, 3).mean((1, 3)); im = Image.fromarray((im*255).round().clip(0, 255).astype(np.uint8)); im = im if res == 1024 else im.resize((res, res), Image.LANCZOS); p = f'assets/{name}_{nm}.webp'; im.save(p, quality=q, method=6); im.save(f'shots/{name}_{nm}.png'); ims.append(os.path.getsize(p))
    print(name, 'textures', ims); return dict(o=o, n=n, tri=tri, tuv=tuv, vt=vt, J=J, v0=v0, cfg=c)

if __name__ == '__main__':
    for n in sys.argv[1:] or ('zion', 'calf'):
        d = paint(n); np.save(f'tmp/{n}_body.npy', d, allow_pickle=True)
