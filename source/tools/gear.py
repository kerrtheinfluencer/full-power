# Everything the fighters wear, as painted light meshes. Units: decimetres in the body's own pose.
import sys, json, numpy as np, trimesh, os, struct
from scipy.spatial import cKDTree
from skimage.measure import marching_cubes
import fast_simplification as fs
from trimesh.ray.ray_pyembree import RayMeshIntersector as RI
from sculpt import *; from noise import gn, fbm, ss as nss; from body import rig, CFG, YELL, GRIT, normals
from numba import njit, prange
lin = lambda *c: np.array([((x/255)/12.92 if x/255 <= .04045 else ((x/255+.055)/1.055)**2.4) for x in c])
ROPE, WEAVE, LEATHER, METAL, BONE, HAIR, FUR = 1, 2, 3, 4, 5, 6, 7

class Part:
    def __init__(s, v, f, uv=None, col=(.5, .5, .5), rough=.8, metal=0, emi=0, det=0, bone=None, w=None, name=''):
        s.v = np.asarray(v, float); s.f = np.asarray(f, int).reshape(-1, 3); n = len(s.v); s.uv = np.zeros((n, 2)) if uv is None else np.asarray(uv, float); c = np.asarray(col, float); s.c = np.tile(c, (n, 1)) if c.ndim == 1 else c
        s.p = np.zeros((n, 4)); s.p[:, 0] = rough; s.p[:, 1] = metal; s.p[:, 2] = emi; s.p[:, 3] = det; s.b = bone; s.w = w; s.n = None; s.name = name
def quads(a, b, close=True, flip=False):          # grid a rows x b columns -> triangles
    f = []; bb = b if close else b-1
    for i in range(a-1):
        for j in range(bb): p, q = i*b+j, i*b+(j+1) % b; r, t = p+b, q+b; f += [[p, r, q], [q, r, t]] if not flip else [[p, q, r], [q, t, r]]
    return np.array(f)
def frames(P):
    T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True)+1e-9; n = np.cross(T[0], [0, 1, .01]); 
    if np.linalg.norm(n) < .1: n = np.cross(T[0], [1, 0, 0])
    n /= np.linalg.norm(n); N = [n]
    for i in range(1, len(P)): n = N[-1]-T[i]*(N[-1]@T[i]); N.append(n/np.linalg.norm(n))
    N = np.array(N); return T, N, np.cross(T, N)
def tube(P, r, sides=6, ell=None, vs=1.0, us=1, cap=True, **k):
    P = np.asarray(P, float); r = np.broadcast_to(r, len(P)).astype(float); T, N, B = frames(P); a = np.arange(sides+1)/sides*2*np.pi; L = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]); e = 1 if ell is None else ell
    v = P[:, None]+(N[:, None]*np.cos(a)[None, :, None]+B[:, None]*np.sin(a)[None, :, None]*e)*r[:, None, None]; uv = np.stack(np.broadcast_arrays((a/(2*np.pi)*us)[None], (L*vs)[:, None]), 2); f = quads(len(P), sides+1, False, True); v = v.reshape(-1, 3); uv = uv.reshape(-1, 2)
    if cap:
        m = len(v); v = np.vstack([v, P[:1], P[-1:]]); uv = np.vstack([uv, [[0, 0]], [[0, L[-1]*vs]]]); q = (len(P)-1)*(sides+1); f = np.vstack([f, [[m, i, i+1] for i in range(sides)], [[m+1, q+i+1, q+i] for i in range(sides)]])
    return Part(v, f, uv, **k)
def join(ps, name=''):
    n = 0; F = []
    for p in ps: F.append(p.f+n); n += len(p.v)
    q = Part(np.vstack([p.v for p in ps]), np.vstack(F), np.vstack([p.uv for p in ps]), name=name); q.c = np.vstack([p.c for p in ps]); q.p = np.vstack([p.p for p in ps]); q.b = np.vstack([p.b for p in ps]) if ps[0].b is not None and np.ndim(ps[0].b) == 2 else ps[0].b; q.w = np.vstack([p.w for p in ps]) if ps[0].w is not None else None; return q
def ball(c, r, n=8, m=6, **k):
    th = np.linspace(0, np.pi, m+1); ph = np.linspace(0, 2*np.pi, n+1); v = np.array([[np.sin(t)*np.cos(a), np.cos(t), np.sin(t)*np.sin(a)] for t in th for a in ph])*r+c; return Part(v, quads(m+1, n+1, False, True), **k)

class Fighter:
    def __init__(s, name):
        s.name = name; d = np.load(f'tmp/{name}_body.npy', allow_pickle=True).item(); s.d = d; s.o = d['o']; s.J = d['J']; s.order, s.parent, s.H, s.T = rig(d['v0'])
        W = json.load(open('mh/weights.game_engine.json'))['weights']; s.bones = list(s.order); s.bi = {b: i for i, b in enumerate(s.bones)}; full = np.zeros((len(s.o), len(s.bones)))
        for b, lst in W.items():
            for i, w in lst: full[i, s.bi[b]] = w
        full /= full.sum(1, keepdims=True)+1e-9; s.W = full; s.tri = d['tri']; s.mesh = trimesh.Trimesh(s.o, d['tri'], process=False); s.ri = RI(s.mesh); s.used = np.unique(d['tri']); s.kd = cKDTree(s.o[s.used]); s.parts = []; s.extra = []
    def bone(s, name, parent, head): s.bones.append(name); s.bi[name] = len(s.bones)-1; s.parent[name] = parent; s.H[name] = np.asarray(head, float); s.extra.append(name); return s.bi[name]
    def near(s, p, k=6, keep=None):               # weights borrowed from the skin underneath
        d, i = s.kd.query(p, k=k); w = 1/(d+.05)**2; w /= w.sum(1, keepdims=True); q = (s.W[s.used[i]]*w[..., None]).sum(1)
        if keep is not None: m = np.zeros(q.shape[1], bool); m[[s.bi[b] for b in keep]] = True; q = q*m; bad = q.sum(1) < .05; q[bad] = 0; q[bad, s.bi[keep[0]]] = 1
        return q/q.sum(1, keepdims=True)
    def put(s, p, bones=None, keep=None, w=None):
        n = len(p.v); full = np.zeros((n, 160))
        if w is not None: full[:, :w.shape[1]] = w
        elif bones is None: q = s.near(p.v, keep=keep); full[:, :q.shape[1]] = q
        else:
            for b, x in bones.items(): full[:, s.bi[b]] = x
        idx = np.argsort(-full, 1)[:, :4]; ww = np.take_along_axis(full, idx, 1); ww /= ww.sum(1, keepdims=True); p.b, p.w = idx, ww; s.parts.append(p); return p
    def limb(s, a, b, t, ph, off=0, ref=(0, 0, 1), far=None):   # a point on the skin of a limb: how far along, which way round
        far = far or (1.72 if isinstance(a, str) and ('knee' in a or 'elbow' in a or 'hand' in a) else 1.5 if not isinstance(a, str) else 2.6)
        A, B = s.J[a] if isinstance(a, str) else np.array(a, float), s.J[b] if isinstance(b, str) else np.array(b, float); t = np.atleast_1d(t).astype(float); ph = np.atleast_1d(ph).astype(float); ax = (B-A)/np.linalg.norm(B-A); f = np.array(ref, float); f -= ax*(f@ax); f /= np.linalg.norm(f); g = np.cross(ax, f)
        c = A+(B-A)*t[:, None]; d = f*np.cos(ph)[:, None]+g*np.sin(ph)[:, None]; loc, ir, _ = s.ri.intersects_location(c+d*far, -d, multiple_hits=False); r = np.full(len(t), np.nan); r[ir] = np.linalg.norm(loc-c[ir], axis=1); ok = np.isfinite(r) & (r < far*.97); r[~ok] = np.median(r[ok]) if ok.any() else .6; return c+d*(r+off)[:, None], d, r
    def wrap(s, a, b, t0, t1, turns, width, thick, col, det, seed=0, sides=26, rough=.9, lift=.0, metal=0, droop=.02):
        n = int(turns*sides); q = np.linspace(0, 1, n); ph = q*turns*2*np.pi+seed; t = t0+(t1-t0)*q+droop*np.sin(ph*1.0+seed); L = np.linalg.norm((s.J[b] if isinstance(b, str) else np.array(b))-(s.J[a] if isinstance(a, str) else np.array(a))); rows = []
        for e, h in ((-.5, .0), (-.42, 1.), (0, 1.12), (.42, 1.), (.5, .0)): p, d, r = s.limb(a, b, t+e*width/L, ph, 0); from scipy.ndimage import gaussian_filter1d as gf; rr = gf(r, 1.2); c = p-d*r[:, None]; rows.append(c+d*(rr+.015+lift+thick*h)[:, None])
        v = np.stack(rows, 1).reshape(-1, 3); Lc = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(rows[2], axis=0), axis=1))]); uv = np.stack(np.broadcast_arrays(np.linspace(0, 1, 5)[None]*width, Lc[:, None]), 2).reshape(-1, 2); f = quads(n, 5, False); rng = np.random.default_rng(seed); shade = np.repeat(1+.16*np.sin(q*40+seed)+rng.normal(size=n)*.04, 5)[:, None]; edge = np.tile([.45, .95, 1.05, .95, .45], n)[:, None]; return Part(v, f, uv, np.asarray(col)*shade*edge, rough, metal, 0, det)
    def ring(s, y, ph, off, zc=0.0):              # round the waist
        c = np.stack([np.zeros_like(ph), np.broadcast_to(y, ph.shape), np.full_like(ph, zc)], 1); d = np.stack([np.sin(ph), np.zeros_like(ph), np.cos(ph)], 1); loc, ir, _ = s.ri.intersects_location(c+d*5, -d, multiple_hits=False); r = np.full(len(ph), np.nan); r[ir] = np.linalg.norm(loc-c[ir], axis=1); r = np.where(np.isfinite(r), r, np.nanmedian(r)); return c+d*(r+off)[:, None], d, r

@njit(parallel=True, cache=True)
def skull(X, Y, Z):
    o = np.empty(X.shape, np.float32)
    for i in prange(X.shape[0]):
        for j in range(X.shape[1]):
            for k in range(X.shape[2]): o[i, j, k] = skd(X[i, j, k], Y[i, j, k], Z[i, j, k])
    return o
@njit(cache=True)
def sm(a, b, k): h = max(k-abs(a-b), 0.0)/k; return min(a, b)-h*h*k*.25
@njit(cache=True)
def el(x, y, z, a, b, c): q = (x*x/a/a+y*y/b/b+z*z/c/c)**.5; g = (x*x/a**4+y*y/b**4+z*z/c**4)**.5; return q*(q-1)/(g+1e-9)
@njit(cache=True)
def cap(x, y, z, ax, ay, az, bx, by, bz, ra, rb):
    px, py, pz = x-ax, y-ay, z-az; dx, dy, dz = bx-ax, by-ay, bz-az; h = min(max((px*dx+py*dy+pz*dz)/(dx*dx+dy*dy+dz*dz), 0.0), 1.0); return ((px-dx*h)**2+(py-dy*h)**2+(pz-dz*h)**2)**.5-(ra+(rb-ra)*h)
@njit(cache=True)
def skd(x, y, z):          # a bull's skull: z is out along the muzzle, y up, x mirrored
    x = abs(x)
    d = el(x, y-.28, z+.05, .92, .80, .95)                                   # brain case
    d = sm(d, el(x-.0, y-.52, z-.62, .80, .42, .50), .35)                    # brow
    d = sm(d, cap(x, y, z, .0, .20, .7, .0, -.66, 2.55, .56, .27), .28)      # long face
    d = sm(d, cap(x, y, z, .26, .02, 1.0, .20, -.76, 2.72, .27, .16), .20)   # nose sides
    d = sm(d, cap(x, y, z, .72, .30, .55, .62, -.20, 1.25, .17, .15), .16)   # cheek bar
    d = sm(d, cap(x, y, z, .80, .58, .30, 1.06, .70, .02, .28, .26), .22)    # horn root
    d = sm(d, cap(x, y, z, .28, .62, .95, .74, .46, .92, .13, .13), .12)     # brow ridge
    e = el(x-.60, y-.24, z-1.02, .30, .27, .42); d = max(d, -sm(e, 9., .1)); d = -sm(-d, e, .07)     # eye sockets
    n = cap(x, y, z, .10, -.36, 2.10, .10, -.50, 2.75, .10, .115); d = -sm(-d, n, .05)                # nose holes
    d = -sm(-d, el(x-.62, y+.35, z-1.35, .20, .22, .55), .10)                                        # hollow under the cheek
    d = max(d, -(y+.78+.12*(z-1.2)))                                                                  # flat palate
    cv = el(x, y+.55, z-.2, .62, .72, 1.0); d = -sm(-d, cv, .08)                                      # hollow inside
    s1 = 1-abs(gn(x*2.1, y*2.6+4, z*1.7, 5)); d += .035*nss(.93, 1.0, s1)+.020*gn(x*5, y*5, z*5, 6)+.012*gn(x*12, y*12, z*12, 7)
    return d

def bake(p, ri=None, n=40, seed=0, lo=.25):       # soft shade between the pieces, into the paint
    D = np.random.default_rng(seed).normal(size=(n, 3)); D /= np.linalg.norm(D, axis=1, keepdims=True); m = trimesh.Trimesh(p.v, p.f, process=False); nn = p.n; a = np.zeros(len(p.v)); t = a.copy()
    for d in D:
        c = nn@d; k = np.where(c > .08)[0]; hit = ri.intersects_first(p.v[k]+nn[k]*.035, np.tile(d, (len(k), 1))) >= 0; a[k] += c[k]*(~hit); t[k] += c[k]
    s = a/np.maximum(t, 1e-6); return lo+(1-lo)*s

def vnorm(p, crease=None):
    fn = np.cross(p.v[p.f[:, 1]]-p.v[p.f[:, 0]], p.v[p.f[:, 2]]-p.v[p.f[:, 0]]); n = np.zeros_like(p.v)
    for c in range(3): np.add.at(n, p.f[:, c], fn)
    key = np.round(p.v, 4); _, inv = np.unique(key, axis=0, return_inverse=True); inv = inv.ravel(); g = np.zeros((inv.max()+1, 3)); np.add.at(g, inv, n); n = g[inv]; return n/(np.linalg.norm(n, axis=1, keepdims=True)+1e-9)

def link(c, ax, up, L=.34, W=.22, r=.050, col=(.1, .1, .1), emi=0, seg=10, sides=5):
    a = np.linspace(0, 2*np.pi, seg, endpoint=False); ax = np.asarray(ax, float)/np.linalg.norm(ax); up = np.asarray(up, float)-ax*(np.asarray(up)@ax); up /= np.linalg.norm(up); sd = np.cross(ax, up); P = np.asarray(c)+ax*(np.sign(np.cos(a))*np.abs(np.cos(a))**.8*L*.5)[:, None]+up*(np.sin(a)*W*.5)[:, None]; b = np.arange(sides)/sides*2*np.pi; cen = np.asarray(c); v = []
    for i in range(seg): o = P[i]-cen; o /= np.linalg.norm(o)+1e-9; v += [P[i]+(o*np.cos(q)+sd*np.sin(q))*r for q in b]
    f = []
    for i in range(seg):
        for j in range(sides): p, q = i*sides+j, i*sides+(j+1) % sides; k = ((i+1) % seg); x, y = k*sides+j, k*sides+(j+1) % sides; f += [[p, x, q], [q, x, y]]
    return Part(v, f, None, col, .42, .95, emi, METAL)

def zion(head='human'):
    F = Fighter('zion'); J = F.J; rng = np.random.default_rng(5); F.head_kind = head
    # trousers
    P, Q = np.load('tmp/pants.npy', allow_pickle=True); P = np.asarray(P, float); f = np.array([[q[0], q[1], q[2]] for q in Q]+[[q[0], q[2], q[3]] for q in Q if len(q) > 3]); y = P[:, 1]; navy, faded = lin(30, 42, 66), lin(74, 92, 118); knee = np.exp(-((y+1.9)/1.0)**2)*ss(-.1, .5, P[:, 2]); n1 = np.array([fbm(a*1.3, b*1.3, c*1.3, 4, 3)*2 for a, b, c in P]); col = navy*(1+.30*n1)[:, None]; k = np.clip(knee*.75+.25*ss(.2, .7, n1), 0, 1)[:, None]; col = col*(1-k)+faded*k
    band = np.exp(-((y+4.55)/.085)**2)+np.exp(-((y+4.25)/.05)**2); gold = lin(196, 146, 62); col = col*(1-np.clip(band, 0, 1)[:, None]*.85)+gold*np.clip(band, 0, 1)[:, None]*.85; hem = ss(-5.0, -5.3, y); col *= (1-.45*hem)[:, None]
    p = Part(P, f, np.stack([np.arctan2(P[:, 0]-np.sign(P[:, 0])*1.6, P[:, 2])*2.2, y], 1), col, .88, 0, 0, WEAVE, name='pants'); w = F.near(P, 10, ['pelvis', 'thigh_l', 'thigh_r', 'calf_l', 'calf_r', 'spine_01']); M = adj(len(P), [list(map(int, q)) for q in Q]); 
    for _ in range(10): w = .5*w+.5*(M@w)
    F.put(p, w=w)
    # rope belt, three turns and a sash
    for i, (yy, off) in enumerate(((3.92, .10), (3.70, .13), (3.48, .12))):
        ph = np.linspace(0, 2*np.pi, 49); c, d, r = F.ring(yy+.05*np.sin(ph+i*1.7)-.10*np.cos(ph), ph, off); F.put(tube(c, .125, 7, vs=2.2, us=1, cap=False, col=lin(176, 142, 94)*(.92+.08*i), rough=.95, det=ROPE, name='rope'), keep=['pelvis', 'spine_01'])
    c, d, r = F.ring(3.7, np.array([.85]), .28); kn = c[0]
    for q in ((0, 0, 0, .20), (.10, -.12, .06, .15), (-.10, -.10, .05, .14)): F.put(ball(kn+np.array(q[:3]), q[3], 9, 7, col=lin(176, 142, 94), rough=.95, det=ROPE), bones={'pelvis': 1})
    sash = lin(31, 122, 116); trim = lin(214, 164, 66)
    ph = np.linspace(0, 2*np.pi, 57); rows = []
    for e, o in ((.30, .035), (.20, .10), (.0, .12), (-.20, .11), (-.32, .04)): rows.append(F.ring(3.98+e-.10*np.cos(ph)+.03*np.sin(ph*5+e*9), ph, o)[0])
    v = np.stack(rows, 1).reshape(-1, 3); F.put(Part(v, quads(57, 5, False, True), np.stack(np.broadcast_arrays(np.linspace(0, .7, 5)[None], (ph*1.8)[:, None]), 2).reshape(-1, 2), sash*(1+.18*np.sin(np.repeat(ph, 5)*9+np.tile(np.arange(5), 57)))[:, None], .86, 0, 0, WEAVE), keep=['pelvis', 'spine_01'])
    F.chains = []
    for i, (dx, L, wd) in enumerate(((.02, 6.6, .46), (.26, 5.3, .38))):
        n = 6; bs = []; st = kn+np.array([dx, -.12, .10+.05*i]); par = 'pelvis'
        for j in range(n): par = F.bones[F.bone(f'sash{i}_{j}', par, st+np.array([.06*i, -L/n*j, .0]))]; bs.append(par)
        m = 15; T = np.linspace(0, 1, m); v = []; uv = []; cc = []; ww = np.zeros((m*5, len(F.bones)))
        for a, t in enumerate(T):
            wid = wd*(.55+.45*ss(0, .25, np.array([t]))[0])*(1.0 if t < .97 else .9)
            for b, u in enumerate((-1, -.5, 0, .5, 1)):
                v.append(st+np.array([.06*i+u*wid, -L*t, .07*np.sin(u*3.0+t*5)*min(1, t*4)+.03])); uv.append([u*wid, t*L]); g = trim if abs(t-.93) < .025 or abs(t-.87) < .012 else sash*(1+.12*np.cos(u*6)); cc.append(g); k = min(t*n, n-1e-3); q = int(k); fr = k-q; ww[a*5+b, F.bi[bs[q]]] = 1-max(0, fr-.5); 
                if q+1 < n: ww[a*5+b, F.bi[bs[q+1]]] = max(0, fr-.5)
        F.put(Part(v, quads(m, 5, False, True), uv, cc, .84, 0, 0, WEAVE, name='sash'), w=ww); F.chains.append(dict(b=[F.bi[x] for x in bs], len=L/n, kind='cloth'))
    # arms: cloth on both, brass relic on the left
    cloth = lin(206, 196, 176)
    F.put(F.wrap('r-elbow', 'r-hand', .70, 1.02, 3.2, .34, .030, cloth, WEAVE, 1), keep=['lowerarm_r', 'hand_r']); F.put(F.wrap('l-elbow', 'l-hand', .80, 1.03, 2.4, .34, .030, cloth, WEAVE, 2), keep=['lowerarm_l', 'hand_l'])
    for sd in 'lr':     # palm strap
        a, b = J[sd+'-hand'], (J[sd+'-finger-2-1']+J[sd+'-finger-5-1'])/2; F.put(F.wrap(a, b, .45, .86, 1.6, .30, .028, cloth*.95, WEAVE, 5, 20, droop=.03), keep=['hand_'+sd])
    t = np.linspace(.16, .80, 12); ph = np.linspace(-np.pi, np.pi, 33); TT, PP = np.meshgrid(t, ph, indexing='ij'); q, d, r = F.limb('l-elbow', 'l-hand', TT.ravel(), PP.ravel(), 0); from scipy.ndimage import gaussian_filter as gf; r = gf(r.reshape(TT.shape), (1.4, 1.6), mode=('nearest', 'wrap')).ravel(); cen, dr = q-d*F.limb('l-elbow', 'l-hand', TT.ravel(), PP.ravel(), 0)[2][:, None], d
    prof = .085+.05*(np.exp(-((TT-.16)/.03)**2)+np.exp(-((TT-.80)/.03)**2)+.55*np.exp(-((TT-.48)/.025)**2)); wave = .022*np.sin(PP*8+np.sin(TT*30)*.8)*np.exp(-((TT-.32)/.09)**2)+.022*np.sin(PP*8+1.5)*np.exp(-((TT-.64)/.09)**2); v = cen+dr*(r+(prof+wave).ravel())[:, None]
    brass, verd = lin(188, 140, 58), lin(64, 120, 102); nn = np.array([fbm(a*2, b*2, c*2, 3, 9)*2 for a, b, c in v]); groove = np.clip(-wave.ravel()/.022, 0, 1); k = np.clip(.75*groove+.5*ss(.1, .6, nn), 0, .85)[:, None]; F.put(Part(v, quads(12, 33, False, True), np.stack([PP.ravel()*.8, TT.ravel()*3], 1), brass*(1-k)+verd*.55*k, .34+.3*k[:, 0], .95-.5*k[:, 0], 0, METAL), keep=['lowerarm_l'])
    # ankles
    for sd in 'lr': F.put(F.wrap(sd+'-knee', sd+'-ankle', .66, 1.0, 5.0, .36, .032, cloth*.9, WEAVE, 7), keep=['calf_'+sd, 'foot_'+sd])
    for sd in 'lr': F.put(F.wrap(sd+'-knee', sd+'-ankle', .63, .68, 2.2, .14, .07, lin(176, 142, 94), ROPE, 8, lift=.05), keep=['calf_'+sd])
    # cord and star shard
    pts = []
    for a in np.linspace(-1, 1, 25):                  # hangs on the chest from under the collar
        x_ = a*.80; y_ = 7.72+1.45*abs(a)**1.5; l, ir, _ = F.ri.intersects_location([[x_, y_, 4.0]], [[0, 0, -1]], multiple_hits=False); pts.append((l[0] if len(l) else np.array([x_, y_, 1.0]))+[0, 0, .05])
    pts = np.array(pts); 
    for _ in range(3): pts[1:-1] = (pts[:-2]+2*pts[1:-1]+pts[2:])/4; pts[:, 2] += .012
    F.put(tube(pts, .035, 5, vs=4, col=lin(60, 42, 30), rough=.9, det=ROPE), bones={'spine_03': 1}); g = np.array(pts[12])+[0, -.02, .06]; F.bone('shard', 'spine_03', g)
    v = np.array([[0, .14, 0], [.10, .0, .05], [0, .0, .09], [-.10, .0, .05], [0, 0, -.05], [.03, -.44, .02], [-.03, -.30, .03]]); f = [[0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 1], [1, 5, 2], [2, 5, 6], [2, 6, 3], [3, 6, 4], [4, 6, 5], [4, 5, 1]]; sh = Part(v[np.array(f)[:, [0, 2, 1]].ravel()]+g, np.arange(30).reshape(-1, 3), None, lin(170, 235, 255), .1, .0, 1.0, 0); F.put(sh, bones={'shard': 1})
    import heads; heads.make(F, head, rng); return F


def eyes(F, iris, glow):
    v, vt, f, ft, g, gn_ = base()
    for sd in 'lr':
        q = np.where(g == gn_[f'helper-{sd}-eye'])[0]; i = np.unique(np.concatenate([f[a] for a in q])); c = (F.o[i].min(0)+F.o[i].max(0))/2; r = np.ptp(F.o[i][:, 1])/2*.99; b = F.bone('eye_'+sd, 'head', c); p = ball(c, r, 14, 9, col=(.62, .58, .54), rough=.12, det=9); d = (p.v-c)/r; p.uv = np.stack([d[:, 0], d[:, 1]], 1)*np.where(d[:, 2] > 0, 1, 9)[:, None]; p.c = np.tile(iris, (len(p.v), 1)); p.p[:, 2] = glow; F.put(p, bones={'eye_'+sd: 1})
def mouth(F):
    v, vt, f, ft, g, gn_ = base()
    for nm, col, ro in (('helper-upper-teeth', lin(228, 220, 204), .25), ('helper-lower-teeth', lin(222, 214, 198), .25), ('helper-tongue', lin(120, 48, 46), .4)):
        q = [f[a] for a in np.where(g == gn_[nm])[0]]; u, inv = np.unique(np.concatenate([np.array(a) for a in q]), return_inverse=True); t = []; k = 0
        for a in q: z = inv[k:k+len(a)]; k += len(a); t += [[z[0], z[j], z[j+1]] for j in range(1, len(a)-1)]
        p = Part(F.o[u], t, None, col*.8, ro, 0, 0, 0); p.src = u; F.put(p, bones={'head': 1})

def calf():
    F = Fighter('calf'); J = F.J; rng = np.random.default_rng(9); iron, hot = lin(58, 54, 54), np.array([1.0, .20, .03])
    # skull helm
    hd = J['head-2']*.5+J['head']*.5; h = .045; gx = np.arange(-1.7, 1.7, h); gy = np.arange(-1.3, 1.6, h); gz = np.arange(-1.4, 3.3, h); X, Y, Zz = np.meshgrid(gx, gy, gz, indexing='ij'); a = skull(X, Y, Zz); a[0] = a[-1] = 1; a[:, 0] = a[:, -1] = 1; a[:, :, 0] = a[:, :, -1] = 1; v, f, _, _ = marching_cubes(a, 0); v = v*h+[gx[0], gy[0], gz[0]]; m = trimesh.Trimesh(v, f, process=False); lab = trimesh.graph.connected_component_labels(m.face_adjacency, node_count=len(f)); f = f[lab == np.bincount(lab).argmax()]; u, inv = np.unique(f, return_inverse=True); v = v[u].astype(np.float32); f = inv.reshape(-1, 3).astype(np.int32)
    for _ in range(8):
        if len(f) <= 7600: break
        v, f = fs.simplify(v, f, target_count=max(7400, len(f)//2), agg=6)
    SC = 1.50; off = np.array([0, hd[1]+.10, hd[2]-.05]); sk = np.asarray(v, float); y, z = sk[:, 1], sk[:, 2]; nn = np.array([fbm(q[0]*2, q[1]*2, q[2]*2, 4, 9)*2 for q in sk]); bone_, old = lin(214, 198, 166), lin(120, 88, 58); k = np.clip(.35+.55*nn+.35*ss(.4, -.7, y), 0, 1)[:, None]; col = bone_*(1-k)+old*k; soot = ss(.55, .15, np.sqrt(((np.abs(sk[:, 0])-.60)/1.0)**2+((y-.24)/.9)**2+((z-1.02)/1.1)**2)); col *= (1-.80*soot)[:, None]
    p = Part(sk*SC+off, np.asarray(f)[:, ::-1] if False else f, sk[:, [0, 2]]*1.2, col, .62, 0, 0, BONE, name='skull'); F.put(p, bones={'head': 1}); tr = trimesh.Trimesh(p.v, p.f, process=False)
    if tr.volume < 0: p.f = p.f[:, ::-1]
    # upper teeth
    for s in (-1, 1):
        for i in range(6): t = i/5; c = np.array([s*(.34-.05*t), -.80-.16*t*1.0, 1.15+1.05*t]); F.put(tube(np.array([c+[0, .14, 0], c+[0, -.02, .0], c+[0, -.17, .02]])*SC+off, np.array([.085, .080, .045])*SC, 5, col=lin(222, 206, 170), rough=.35, det=0), bones={'head': 1})
    # jaw, on its own hinge
    F.bone('jaw', 'head', np.array([0, -.35, .15])*SC+off)
    for s in (-1, 1): F.put(tube(np.array([[s*.72, -.10, .15], [s*.70, -.62, .30], [s*.52, -1.02, .85], [s*.28, -1.10, 1.65], [s*.10, -1.04, 2.42]])*SC+off, np.array([.13, .20, .19, .16, .12])*SC, 8, ell=.62, col=bone_*.80, rough=.6, det=BONE, vs=1), bones={'jaw': 1})
    F.put(ball(np.array([0, -1.04, 2.40])*SC+off, .17*SC, 9, 6, col=bone_*.80, rough=.6, det=BONE), bones={'jaw': 1})
    for s in (-1, 1):
        for i in range(5): t = i/4; c = np.array([s*(.30-.17*t), -.93+.02*t, 1.45+.78*t]); F.put(tube(np.array([c, c+[0, .10, 0], c+[0, .20, -.01]])*SC+off, np.array([.07, .062, .03])*SC, 5, col=lin(222, 206, 170), rough=.35), bones={'jaw': 1})
    # horns
    for s in (-1, 1):
        t = np.linspace(0, 1, 26); P = np.stack([s*(.86+1.95*np.sin(t*1.75)*1.0-.15*t), .62+.10*np.sin(t*3)+1.75*t**2.1, -.02+.95*np.sin(t*2.2)*.9], 1); r = .30*(1-t)**.72+.018; r = r*(1+.055*np.sin(t*58)*(1-t)); q = tube(P*SC+off, r*SC, 11, vs=1.1, col=(1, 1, 1), rough=.42, det=BONE); tt = np.concatenate([np.repeat(t, 12), [0, 1]]); base_, tip = lin(62, 48, 40), lin(196, 176, 140); mm = ss(.05, .55, tt)*(1-ss(.72, 1.0, tt)*.85); q.c = base_*(1-mm[:, None])+tip*mm[:, None]; F.put(q, bones={'head': 1})
        if s > 0: F.put(tube(np.array([P[7]-[.02, 0, 0], P[9]])*SC+off, r[8]*1.22*SC, 12, col=lin(150, 104, 40), rough=.35, metal=.9, det=METAL), bones={'head': 1})
    for s in (-1, 1): F.put(ball(np.array([s*.56, .235, .93])*SC+off, .135*SC, 9, 6, col=(1.0, .33, .05), rough=.3, emi=1.0), bones={'head': 1})
    F.put(ball(np.array([0, -.15, .55])*SC+off, .55*SC, 10, 7, col=(.02, .008, .005), rough=1, emi=.10), bones={'head': 1})
    # iron collar with a broken staple
    c = []; 
    for a in np.linspace(0, 2*np.pi, 33): d = np.array([np.sin(a), 0, np.cos(a)]); o = J['neck']+np.array([0, .05+.22*-np.cos(a), .02]); l, ir, _ = F.ri.intersects_location([o+d*3], [-d], multiple_hits=False); c.append((l[0] if len(l) else o+d)+d*.10)
    c = np.array(c); c = np.array([(c[i-1 if i else -2]+c[i]*2+c[(i+1) % 33 if i < 32 else 1])/4 for i in range(33)]); F.put(tube(c, .17, 8, ell=1.55, cap=False, vs=1.0, us=1, col=iron, rough=.42, metal=.92, det=METAL), bones={'neck_01': .5, 'spine_03': .5})
    fr = c[0]+[0, -.05, .16]
    for i in range(4): F.put(link(fr+np.array([0, -.10-.27*i, .10+.05*i]), [0, -1, .12], [1, 0, 0] if i % 2 else [0, .1, 1], .40, .27, .062, iron), bones={'spine_03': 1})
    # mane: black quills from the skull down the back and over the shoulders
    q = F.o[F.used]; nq = F.d['n'][F.used]; sel = ((q[:, 2] < .35) & (q[:, 1] > 7.6) & (np.abs(q[:, 0]) < 3.0-.55*np.abs(q[:, 1]-9.4)) & (q[:, 1] < 11.1)) ; C = q[sel]; N = nq[sel]; idx = [0]; dd = np.linalg.norm(C-C[0], axis=1)
    for _ in range(185): i = int(np.argmax(dd)); idx.append(i); dd = np.minimum(dd, np.linalg.norm(C-C[i], axis=1))
    for i in idx:
        p0, n0 = C[i], N[i]; L = rng.uniform(.9, 1.5)*(1.25-.10*abs(p0[0]))*(1.15 if abs(p0[0]) < .8 else 1); d = n0*.75+np.array([0, -.55, -.35])+rng.normal(size=3)*.16; d /= np.linalg.norm(d); e = np.array([0, -.75, -.05]); P = [p0-n0*.08, p0+d*L*.36, p0+d*L*.72+e*L*.10, p0+d*L*.98+e*L*.34]; b = tube(P, np.array([.17, .145, .085, .012])*rng.uniform(.8, 1.25), 5, ell=.55, cap=False, vs=1.4, col=lin(24, 20, 21)*(rng.uniform(.6, 1.5)), rough=.72, det=FUR); tt = np.repeat([0, .36, .72, 1], 6); b.c = b.c*(1-.0)+np.array([.10, .012, .002])*(ss(.6, 1, tt)*rng.uniform(0, 1))[:, None]; b.p[:, 2] = ss(.72, 1, tt)*.10*rng.uniform(0, 1); w = F.near(np.tile(p0, (len(b.v), 1)), 4); F.put(b, w=w)
    # belt and buckle
    yb = 4.75; ph = np.linspace(0, 2*np.pi, 49)
    rows = [F.ring(yb+e-.16*np.cos(ph), ph, o)[0] for e, o in ((.42, .05), (.40, .17), (.30, .19), (-.30, .19), (-.40, .17), (-.42, .05))]; F.put(Part(np.stack(rows, 1).reshape(-1, 3), quads(49, 6, False, True), np.stack(np.broadcast_arrays(np.linspace(0, .9, 6)[None], (ph*2.2)[:, None]), 2).reshape(-1, 2), lin(62, 38, 26), .72, .0, 0, LEATHER), keep=['pelvis', 'spine_01'])
    for a in np.linspace(.5, 2*np.pi-.5, 15): c, d, r = F.ring(yb-.16*np.cos(a), np.array([a]), .20); F.put(ball(c[0], .085, 7, 4, col=iron*1.3, rough=.35, metal=.95, det=0), keep=['pelvis', 'spine_01'])
    c, d, r = F.ring(yb-.17, np.array([0.0]), .16); c = c[0]; prof = [(0, .16), (.18, .17), (.24, .10), (.42, .11), (.48, .17), (.62, .16), (.66, .02), (.66, -.06)]; a = np.linspace(0, 2*np.pi, 29); v = np.array([[np.cos(q)*r_, np.sin(q)*r_, z_] for r_, z_ in prof for q in a])+c; F.put(Part(v, quads(8, 29, False), None, iron*1.15, .38, .95, 0, METAL), bones={'pelvis': 1}); F.put(ball(c+[0, 0, .10], .17, 10, 6, col=hot, rough=.4, emi=.9), bones={'pelvis': 1})
    # hide kilt in ragged panels, each panel swings
    F.chains = []; panels = [(-.42, .42, 5.2, lin(112, 22, 16), 1), (.38, 1.25, 4.1, lin(58, 40, 30), 0), (1.18, 2.05, 4.4, lin(50, 34, 27), 0), (1.98, 2.75, 4.6, lin(60, 42, 31), 0), (2.68, 3.60, 5.0, lin(48, 33, 26), 0), (3.53, 4.30, 4.6, lin(60, 42, 31), 0), (4.23, 5.10, 4.4, lin(50, 34, 27), 0), (5.03, 5.90, 4.1, lin(58, 40, 30), 0)]
    for pi, (a0, a1, L, colr, red) in enumerate(panels):
        am = (a0+a1)/2; c0, dm, r = F.ring(4.42, np.array([am]), .12+.07*red); c0 = c0[0]; dm = dm[0]; n = 4; bs = []; par = 'pelvis'
        for j in range(n): par = F.bones[F.bone(f'kilt{pi}_{j}', par, c0+np.array([0, -L/n*j, 0])+dm*.10*j)]; bs.append(par)
        F.chains.append(dict(b=[F.bi[x] for x in bs], len=L/n, kind='hide', out=[round(float(q), 3) for q in dm]))
        ua = np.linspace(a0, a1, 9); m = 12; T = np.linspace(0, 1, m); top, _, _ = F.ring(np.full(9, 4.42), ua, .12+.07*red); v = []; cc = []; uv = []; ww = np.zeros((m*9, 160)); rg = np.array([rng.uniform(-.55, .25) for _ in range(9)]); lv = [F.ring(np.full(9, max(4.42-L*t, -.2)), ua, 0)[2] for t in T]; base_r = np.maximum.accumulate(np.array(lv), 0); r0 = base_r[0]
        def reach(yy, uk):
            best = 0.0
            for sgn, lg in ((1, 'l'), (-1, 'r')):
                q, dq, rq = F.limb(lg+'-upper-leg', lg+'-knee', np.full(24, np.clip((2.98+1.3-yy)/6.2, .02, .95)), np.linspace(0, 6.28, 24)); best = max(best, (q[:, 0]*np.sin(uk)+q[:, 2]*np.cos(uk)).max())
            return best
        rc = np.array([[max(reach(4.42-L*t, ua[k]), 0) for k in range(9)] for t in T]); tr = np.sqrt((top[:, 0])**2+(top[:, 2])**2); flare = np.maximum.accumulate(np.maximum(rc+.10+.07*red-tr[None], 0), 0)
        for ti, t in enumerate(T):
            for k in range(9): d = np.array([np.sin(ua[k]), 0, np.cos(ua[k])]); le = L+(rg[k] if t > .6 else rg[k]*t/.6*1.0)*1.0; fold = .10*np.sin(k*2.4+pi+t*1.5)*min(1, t*2.5); v.append(top[k]+np.array([0, -le*t, 0])+d*(.10*t+fold+flare[ti, k])); g = 1+.28*np.sin(k*2.4+pi+t*1.5)+.25*gn(k*.8, t*5, pi*3.0, 2); cc.append(colr*g*(1-.5*ss(.8, 1, np.array([t]))[0])*(1-.45*ss(.10, 0, np.array([t]))[0])); uv.append([k*.28, t*L]); kk = min(t*n, n-1e-3); j = int(kk); ww[ti*9+k, F.bi[bs[j]]] = 1-max(0, kk-j-.5); 
        for ti, t in enumerate(T):
            for k in range(9): kk = min(t*n, n-1e-3); j = int(kk); 
            for k in range(9):
                if j+1 < n: ww[ti*9+k, F.bi[bs[j+1]]] = max(0, kk-j-.5)
        F.put(Part(v, quads(m, 9, False, True), uv, cc, .86, 0, 0, WEAVE if red else LEATHER, name='kilt'), w=ww)
    # shins: leather and iron, hooves
    for sd, s in (('l', 1), ('r', -1)):
        F.put(F.wrap(sd+'-knee', sd+'-ankle', .30, .98, 6.5, .46, .045, lin(70, 50, 38), LEATHER, 3, 24), keep=['calf_'+sd]); t = np.linspace(.22, .84, 9); ph = np.linspace(-1.15, 1.15, 11); TT, PP = np.meshgrid(t, ph, indexing='ij'); q, d, r = F.limb(sd+'-knee', sd+'-ankle', TT.ravel(), PP.ravel(), 0); from scipy.ndimage import gaussian_filter as gf; r2 = gf(r.reshape(TT.shape), 1.3).ravel(); edge = np.maximum(np.abs(PP)/1.15, np.abs(TT-.53)/.31).ravel(); v = q+d*((r2-r)+.20-.13*ss(.90, 1, edge)+.10*np.exp(-(PP.ravel()/.12)**2))[:, None]; nn = np.array([fbm(*(x*2.2), 3, 4)*2 for x in v]); F.put(Part(v, quads(9, 11, False, True), np.stack([PP.ravel(), TT.ravel()*3], 1), iron*(1+.4*nn)[:, None]+lin(120, 60, 30)*np.clip(nn-.2, 0, 1)[:, None], .45+.2*np.clip(nn, 0, 1), .92, 0, METAL), keep=['calf_'+sd])
        an = J[sd+'-ankle']; toe = J[sd+'-foot-1']; fw = toe-an; fw[1] = 0; fw /= np.linalg.norm(fw); si = np.cross([0, 1, 0], fw); yf = F.o[F.used][:, 1].min(); H = an[1]+.25-yf; m = 9; ns = 28; a = np.linspace(0, 2*np.pi, ns+1); v = []; cc = []
        for t in np.linspace(0, 1, m):
            cen = an+fw*(.10+.62*t)+[0, .25-H*t, 0]; ra = .66+.42*t-.05*np.sin(t*9)*(t < .7); rb = .60+.34*t
            for q in a: cl = np.exp(-(np.angle(np.exp(1j*q))/.10)**2)*ss(.25, .5, np.array([t]))[0]*.42; v.append(cen+fw*np.cos(q)*ra*(1-cl)+si*np.sin(q)*rb); g = ss(.18, .42, np.array([t]))[0]; cc.append(lin(30, 24, 24)*(1-g)+(lin(74, 60, 50)*(1+.25*np.sin(t*38)))*g)
        p = Part(v, quads(m, ns+1, False), None, cc, .5, 0, 0, BONE); k = len(p.v); F.put(p, bones={'foot_'+sd: 1})
        for _ in range(34): q = rng.uniform(0, 6.28); st = an+fw*(.10+np.cos(q)*.62)+si*np.sin(q)*.58+[0, .32, 0]; d = fw*np.cos(q)*.45+si*np.sin(q)*.45+[0, -1, 0]; F.put(tube([st, st+d*.35, st+d*.72+[0, -.05, 0]], [.13, .11, .012], 4, ell=.5, cap=False, col=lin(28, 23, 23)*rng.uniform(.7, 1.6), rough=.8, det=FUR), bones={'foot_'+sd: .5, 'calf_'+sd: .5})
    # chains round the forearms
    for sd in 'lr':
        turns = 4.3; n = 40; q = np.linspace(0, 1, n); ph = q*turns*2*np.pi; t = .14+.80*q; p, d, r = F.limb(sd+'-elbow', sd+'-hand', t, ph, .11); T = np.gradient(p, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True); L = np.linalg.norm(np.diff(p, axis=0), axis=1).mean(); lk = []
        for i in range(n): B = np.cross(T[i], d[i]); up = d[i]*.55+B*.83 if i % 2 else B*.55-d[i]*.83; e = ss(.35, 1.0, np.array([q[i]]))[0]; g = link(p[i], T[i], up, L*1.42, .33, .066, iron*(1-e)+np.array([.30, .05, .02])*e, .10+.62*e, 8, 4); lk.append(g)
        F.put(join(lk), keep=['lowerarm_'+sd, 'hand_'+sd]); F.bone('chain_'+sd, 'lowerarm_'+sd, p[-1]+d[-1]*.05)
    return F

def finish(F, hide, out_name=None):
    out_name = out_name or F.name
    # drop the skin that is covered
    o = F.o; c = o[F.d['tri']].mean(1); keep = ~hide(c, F); tri = F.d['tri'][keep]; tuv = F.d['tuv'][keep]; key = tri.astype(np.int64)*100000+tuv; u, inv = np.unique(key, return_inverse=True); vi = (u//100000).astype(int); ti = (u % 100000).astype(int); bt = inv.reshape(-1, 3); H = CFG[F.name]['height']; lo = o[F.used][:, 1].min(); K = H/(o[F.used][:, 1].max()-lo)
    for p in F.parts: p.n = vnorm(p) if p.n is None else p.n
    allv = [o[F.used]]; allf = [np.searchsorted(F.used, tri)]; n = len(F.used)
    for p in F.parts:
        if p.p[:, 3].max() == 9: continue
        allv.append(p.v); allf.append(p.f+n); n += len(p.v)
    ri = RI(trimesh.Trimesh(np.vstack(allv), np.vstack(allf), process=False))
    for p in F.parts: a = bake(p, ri, 32, lo=.12) if p.p[:, 2].max() < .8 else np.ones(len(p.v)); p.ao = np.maximum(a, getattr(p, 'aomin', 0))
    split = getattr(F, 'nc', None); allp = F.parts; F.parts = allp[:split]; g = join(F.parts); g.n = np.vstack([p.n for p in F.parts]); ao = np.concatenate([p.ao for p in F.parts])
    nv = len(vi)
    W4 = np.argsort(-F.W[vi], 1)[:, :4]; w4 = np.take_along_axis(F.W[vi], W4, 1); w4 /= w4.sum(1, keepdims=True); nb = F.d['n'][vi]; uv = F.d['vt'][ti].copy(); uv[:, 1] = 1-uv[:, 1]
    T = lambda v: (np.asarray(v)-[0, lo, 0])*K
    bones = [dict(n=b, p=F.bi[F.parent[b]] if F.parent[b] else -1, h=[round(float(x), 4) for x in T(F.H[b])]) for b in F.bones]
    out = bytearray(); hd = dict(name=F.name, bones=bones, chains=[dict(b=c['b'], len=round(c['len']*K, 4), kind=c['kind'], **({'out': c['out']} if 'out' in c else {})) for c in F.chains], height=H)
    def add(a, al=4):
        while len(out) % al: out.append(0)
        s = len(out); out.extend(a.tobytes()); return s
    from rocks import oct8
    def geo(v, n, f, b, w, extra):
        v = T(v); a, z = v.min(0), v.max(0); wq = np.round(w*255).astype(int); wq[:, 0] += 255-wq.sum(1); q = dict(v=len(v), t=len(f), lo=a.round(5).tolist(), hi=z.round(5).tolist()); q['pos'] = add(np.pad(np.round((v-a)/(z-a)*65535).astype('<u2'), ((0, 0), (0, 1)))); q['nrm'] = add(np.pad(oct8(n), ((0, 0), (0, 2)))); q['bi'] = add(b.astype(np.uint8)); q['bw'] = add(wq.astype(np.uint8))
        for k, x in extra.items(): q[k] = add(x)
        q['idx'] = add(f.astype('<u2')); return q
    uvq = np.round(np.clip(uv, 0, 1)*65535).astype('<u2'); ex = {'uv': uvq}
    hd['body'] = geo(o[vi], nb, bt, W4, w4, {k: (np.pad(x, ((0, 0), (0, 0))) if k == 'uv' else x) for k, x in ex.items()})
    def gear(ps, m0=None):
        g = join(ps); g.n = np.vstack([p.n for p in ps]); ao = np.concatenate([p.ao for p in ps]); cs = np.clip(g.c, 0, 1)**(1/2.2); col = np.hstack([np.round(cs*255), np.round(ao*255)[:, None]]).astype(np.uint8); prm = np.round(np.hstack([np.clip(g.p[:, :3], 0, 1)*255, g.p[:, 3:4]])).astype(np.uint8); ex = {'uv': np.round(np.clip(g.uv, -15.9, 15.9)*2048).astype('<i2'), 'col': col, 'prm': prm}; ms = None
        if m0: q = np.vstack([getattr(p, 'm0', np.zeros((len(p.v), 3))) for p in ps])*K; ms = float(np.abs(q).max()); ex['m0'] = np.pad(np.round(q/ms*127).astype(np.int8), ((0, 0), (0, 1)))
        r = geo(g.v, g.n, g.f, g.b, g.w, ex); 
        if ms: r['ms'] = ms
        return r
    import zlib
    if split is None or out_name.endswith('_anime'):
        nm = 'zion' if split else out_name; hd['gear'] = gear(F.parts)
        if split: hd['bones'] = bones[:F.nb]; hd['chains'] = hd['chains'][:F.cc]
        json.dump(hd, open(f'assets/{nm}.json', 'w'), separators=(',', ':')); open(f'assets/{nm}.bin', 'wb').write(out); print(nm, 'body', hd['body']['v'], hd['body']['t'], 'gear', hd['gear']['v'], hd['gear']['t'], 'bones', len(hd['bones']), 'bytes', len(out), 'zipped', len(zlib.compress(bytes(out), 9)))
    if split:
        k = out_name.split('_')[1]; out.clear(); h2 = dict(name=k, bones=bones[F.nb:], chains=[dict(b=c['b'], len=round(c['len']*K, 4), kind=c['kind']) for c in F.chains[F.cc:]]); h2['gear'] = gear(allp[split:], getattr(F, 'morphs', None)); json.dump(h2, open(f'assets/head_{k}.json', 'w'), separators=(',', ':')); open(f'assets/head_{k}.bin', 'wb').write(out); print('head', k, h2['gear']['v'], h2['gear']['t'], 'bones', len(h2['bones']), 'bytes', len(out), 'zipped', len(zlib.compress(bytes(out), 9)))

def hz(c, F): return (c[:, 1] < 3.55) & (c[:, 1] > -4.6) & (np.abs(c[:, 0]) < 3.6)
def hc(c, F): J = F.J; return ((c[:, 1] > J['neck'][1]+.75)) | (c[:, 1] < J['l-ankle'][1]+.12) | ((c[:, 1] < 4.6) & (c[:, 1] > 3.3) & (np.abs(c[:, 0]) < 2.4))
def hh(c, F): return hz(c, F) | (c[:, 1] > F.J['neck'][1]+.62) | ((c[:, 1] > 9.30) & (c[:, 2] > .98))
if __name__ == '__main__':
    for n in sys.argv[1:] or ('zion', 'calf'):
        if n == 'calf': finish(calf(), hc)
        elif n.startswith('zion'): k = n.split('_')[1] if '_' in n else 'anime'; finish(zion(k), hh, 'zion_'+k)
