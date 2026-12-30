# Creatures grown from scratch on the same skeleton: smooth flesh blended round every bone, then armour, fins, tails and crystals.
import sys, json, zlib, numpy as np, trimesh
from numba import njit, prange
from scipy.ndimage import gaussian_filter, map_coordinates
from skimage.measure import marching_cubes
import fast_simplification as fs
from trimesh.ray.ray_pyembree import RayMeshIntersector as RI
from gear import Part, quads, frames, tube, join, ball, bake, vnorm, lin, Fighter, ROPE, WEAVE, LEATHER, METAL, BONE, HAIR, FUR
from noise import gn, fbm
from sculpt import ss
from scipy.interpolate import make_interp_spline as mk
A = lambda *v: np.array(v, float)
def spline(ct, n): ct = np.array(ct, float); t = np.linspace(0, len(ct)-1, n); return mk(np.arange(len(ct)), ct, k=min(3, len(ct)-1))(t)
def mix(a, b, t): return np.asarray(a, float)*(1-t)+np.asarray(b, float)*t
def unit(v): v = np.asarray(v, float); return v/(np.linalg.norm(v)+1e-9)

@njit(parallel=True, cache=True)
def stamp(D, x0, y0, z0, h, Q):
    nx, ny, nz = D.shape
    for q in range(len(Q)):
        ax, ay, az, bx, by, bz, ra, rb, k, op, sx, sz = Q[q]; m = max(ra, rb)+.55; dx, dy, dz = bx-ax, by-ay, bz-az; L = dx*dx+dy*dy+dz*dz+1e-9
        i0 = max(0, int((min(ax, bx)-m*sx-x0)/h)); i1 = min(nx, int((max(ax, bx)+m*sx-x0)/h)+2); j0 = max(0, int((min(ay, by)-m-y0)/h)); j1 = min(ny, int((max(ay, by)+m-y0)/h)+2); k0 = max(0, int((min(az, bz)-m*sz-z0)/h)); k1 = min(nz, int((max(az, bz)+m*sz-z0)/h)+2)
        for i in prange(i0, i1):
            for j in range(j0, j1):
                for l in range(k0, k1):
                    px, py, pz = x0+i*h-ax, y0+j*h-ay, z0+l*h-az; t = min(max((px*dx+py*dy+pz*dz)/L, 0.0), 1.0); ex, ey, ez = (px-dx*t)/sx, py-dy*t, (pz-dz*t)/sz; d = (ex*ex+ey*ey+ez*ez)**.5-(ra+(rb-ra)*t); d *= min(1.0, min(sx, sz)); o = D[i, j, l]
                    if op > 0: g = max(k-abs(o-d), 0.0)/k; D[i, j, l] = min(o, d)-g*g*k*.25
                    else: d = -d; g = max(k-abs(o-d), 0.0)/k; D[i, j, l] = max(o, d)+g*g*k*.25
@njit(parallel=True, cache=True)
def primdist(V, Q):
    o = np.empty((len(V), len(Q)), np.float32)
    for a in prange(len(V)):
        for q in range(len(Q)): ax, ay, az, bx, by, bz, ra, rb, k, op, sx, sz = Q[q]; px, py, pz = V[a, 0]-ax, V[a, 1]-ay, V[a, 2]-az; dx, dy, dz = bx-ax, by-ay, bz-az; t = min(max((px*dx+py*dy+pz*dz)/(dx*dx+dy*dy+dz*dz+1e-9), 0.0), 1.0); ex, ey, ez = (px-dx*t)/sx, py-dy*t, (pz-dz*t)/sz; o[a, q] = (ex*ex+ey*ey+ez*ez)**.5-(ra+(rb-ra)*t)
    return o

class Alien:
    def __init__(s, name, height, scale):
        f = Fighter('zion'); s.name, s.height = name, height; s.bones = list(f.order); s.parent = dict(f.parent); s.H = {}; s.bi = {b: i for i, b in enumerate(s.bones)}; s.parts = []; s.chains = []; s.moves = []; s.Q = []; s.qb = []
        def sc(b):
            for k, v in scale.items():
                if b.startswith(k): return np.asarray(v, float)*np.ones(3)
            return np.ones(3)
        for b in s.bones: p = s.parent[b]; s.H[b] = f.H[b].copy() if not p else s.H[p]+(f.H[b]-f.H[p])*sc(b)
    def __getitem__(s, b): return s.H[b]
    def bone(s, name, parent, head): s.bones.append(name); s.bi[name] = len(s.bones)-1; s.parent[name] = parent; s.H[name] = np.asarray(head, float); return s.bi[name]
    def put(s, p, bones=None, w=None):
        full = np.zeros((len(p.v), 200))
        if w is not None: full[:, :w.shape[1]] = w
        else:
            for b, x in bones.items(): full[:, s.bi[b]] = x
        i = np.argsort(-full, 1)[:, :4]; q = np.take_along_axis(full, i, 1); p.b, p.w = i, q/q.sum(1, keepdims=True); s.parts.append(p); return p
    # one lump of flesh between two points, and its twin on the other side
    def c(s, bone, a, b, ra, rb=None, k=.35, op=1, sx=1, sz=1, both=True):
        a, b = np.asarray(a, float), np.asarray(b, float); rb = ra if rb is None else rb; s.Q.append([*a, *b, ra, rb, k, op, sx, sz]); s.qb.append(bone)
        if both and (abs(a[0]) > 1e-6 or abs(b[0]) > 1e-6): f = A(-1, 1, 1); s.Q.append([*(a*f), *(b*f), ra, rb, k, op, sx, sz]); s.qb.append(bone[:-2]+'_r' if bone.endswith('_l') else bone)
    def grow(s, h, tris, lo, hi, sig=1.4, tau=.16):
        Q = np.array(s.Q, float); n = [int((hi[i]-lo[i])/h)+1 for i in range(3)]; D = np.full(n, 9.0, np.float64); stamp(D, *lo, h, Q); v, f, _, _ = marching_cubes(D, 0); v = (v*h+lo).astype(np.float32); f = f.astype(np.int32); m = trimesh.Trimesh(v, f, process=False); lab = trimesh.graph.connected_component_labels(m.face_adjacency, node_count=len(f)); f = f[lab == np.bincount(lab).argmax()]; u, inv = np.unique(f, return_inverse=True); v = v[u]; f = inv.reshape(-1, 3).astype(np.int32)
        for _ in range(9):
            if len(f) <= tris*1.03: break
            v, f = fs.simplify(v, f, target_count=max(tris, int(len(f)*.5)), agg=4)
        v = np.asarray(v, float); G = gaussian_filter(np.clip(D, -.6, .6), sig); g = np.stack(np.gradient(G), 0); ix = ((v-lo)/h).T; nrm = np.stack([map_coordinates(g[i], ix, order=1) for i in range(3)], 1); nrm /= np.linalg.norm(nrm, axis=1, keepdims=True)+1e-9
        pos = Q[:, 9] > 0; d = primdist(v, Q[pos]); names = [b for b, p in zip(s.qb, pos) if p]; w = np.zeros((len(v), 200)); e = np.exp(-np.maximum(d-d.min(1, keepdims=True), 0)/tau)
        for j, b in enumerate(names): w[:, s.bi[b]] = np.maximum(w[:, s.bi[b]], e[:, j])
        w = w**1.4; w[w < w.max(1, keepdims=True)*.02] = 0
        if trimesh.Trimesh(v, f, process=False).volume < 0: f = f[:, ::-1]
        s.near = lambda x: (lambda d: (lambda e: e)(d))(primdist(np.asarray(x, float), Q[pos])); s.names = names; return v, f, nrm, w
    def skin(s, v, f, n, w, col, det, rough=.6):   # third coordinate rides in the metal channel so the shader knows where on the body it is
        p = Part(v, f, v[:, :2], col, rough, 0, 0, det); p.p[:, 1] = np.clip((v[:, 2]+8)/16, 0, 1); s.put(p, w=w); p.n = n; p.aomin = .30; s.ri = RI(trimesh.Trimesh(v, f, process=False)); s.v, s.w = v, w; from scipy.spatial import cKDTree; s.kd = cKDTree(v); return p
    def on(s, o, d, off=0):                        # shoot at the skin: where and which way it faces
        l, ir, _ = s.ri.intersects_location([np.asarray(o, float)], [unit(d)], multiple_hits=False); return l[0]-unit(d)*off if len(l) else np.asarray(o, float)
    def swell(s, root, c0, k):                     # make a whole branch bigger or smaller after it is built
        D = [s.bi[root]]; [D.append(s.bi[b]) for b in s.bones if s.parent[b] and s.bi[s.parent[b]] in D]; D = np.array(D); c0 = np.asarray(c0, float)
        for p in s.parts: w = (np.isin(p.b, D)*p.w).sum(1)[:, None]; p.v = p.v+(p.v-c0)*(k-1)*w
        for b in s.bones:
            if s.bi[b] in D[1:]: s.H[b] = c0+(s.H[b]-c0)*k
        for c in s.chains:
            if c['b'][0] in D: c['len'] *= k
    def nearw(s, x): d, i = s.kd.query(np.asarray(x, float), k=5); w = 1/(d+.05)**2; w /= w.sum(1, keepdims=True); return (s.w[i]*w[..., None]).sum(1)
    def strip(s, name, par, st, d, L, wid, n=5, m=14, kind='cloth', col=lambda t, u: (.5, .5, .5), emi=lambda t, u: 0, det=0, wave=.08, side=A(1, 0, 0), out=None, thick=0, rough=.8):   # a hanging or trailing ribbon on its own string of bones
        st = np.asarray(st, float); d = unit(d); bs = []; q = par
        for j in range(n): q = s.bones[s.bone(f'{name}_{j}', q, st+d*L/n*j)]; bs.append(q)
        side = unit(side-d*(side@d)); nor = np.cross(d, side); T_ = np.linspace(0, 1, m); v, uv, cc, ee = [], [], [], []; W = np.zeros((m*5, 200))
        for a, t in enumerate(T_):
            for b, u in enumerate((-1, -.5, 0, .5, 1)):
                v.append(st+d*L*t+side*u*wid(t)+nor*wave*np.sin(u*3+t*6)*min(1, t*4)); uv.append([u*wid(t), t*L]); cc.append(col(t, u)); ee.append(emi(t, u)); k = min(t*n, n-1e-3); j = int(k); fq = k-j; W[a*5+b, s.bi[bs[j]]] = 1-max(0, fq-.5)
                if j+1 < n: W[a*5+b, s.bi[bs[j+1]]] = max(0, fq-.5)
        p = Part(v, quads(m, 5, False, True), uv, cc, rough, 0, 0, det); p.p[:, 2] = ee; s.put(p, w=W); s.chains.append(dict(b=[s.bi[x] for x in bs], len=L/n, kind=kind, **({'out': [round(float(x), 3) for x in out]} if out is not None else {}))); return p
    def tail(s, name, par, pts, rad, n=7, m=26, sides=9, col=None, det=0, kind='tail', emi=None, ell=None, rough=.6):   # a round thing that swings
        P = spline(pts, m); L = np.linalg.norm(np.diff(P, axis=0), axis=1).sum(); bs = []; q = par; K_ = spline(pts, n+1)
        for j in range(n): q = s.bones[s.bone(f'{name}_{j}', q, K_[j])]; bs.append(q)
        t = np.linspace(0, 1, m); r = np.array([rad(x) for x in t]); p = tube(P, r, sides, ell=ell, vs=1, col=(1, 1, 1), rough=rough, det=det); tt = np.concatenate([np.repeat(t, sides+1), [0, 1]]); p.c = np.array([col(x) for x in tt]); 
        if emi: p.p[:, 2] = [emi(x) for x in tt]
        if det >= 13: p.uv = p.v[:, :2].copy(); p.p[:, 1] = np.clip((p.v[:, 2]+8)/16, 0, 1)
        W = np.zeros((len(p.v), 200)); k = np.minimum(tt*n, n-1e-3); j = k.astype(int); fq = k-j; ix = np.array([s.bi[b] for b in bs]); W[np.arange(len(tt)), ix[j]] = 1-np.maximum(0, fq-.5); up = j+1 < n; W[np.where(up)[0], ix[j[up]+1]] = np.maximum(0, fq[up]-.5); s.put(p, w=W); s.chains.append(dict(b=[s.bi[x] for x in bs], len=L/n, kind=kind)); return P, bs
    def shard(s, c, up, L, r, col, sides=6, emi=0, det=15, fw=None, tip=.62, rough=.2):                      # a cut crystal: flat faces, one point at each end
        up = unit(up); x = np.cross(up, fw if fw is not None else [0.3, .1, 1]); x = unit(x); z = np.cross(x, up); a = np.arange(sides)/sides*2*np.pi+.3; rg = lambda y, q: [np.asarray(c, float)+up*y+(x*np.cos(t)+z*np.sin(t))*q for t in a]; R0, R1 = rg(-L*.18, r*.74), rg(L*tip, r); T0, T1 = np.asarray(c, float)-up*L*.42, np.asarray(c, float)+up*L; v = []
        for i in range(sides): j = (i+1) % sides; v += [R0[i], R0[j], R1[j], R0[i], R1[j], R1[i], R1[i], R1[j], T1, R0[j], R0[i], T0]
        v = np.array(v); f = np.arange(len(v)).reshape(-1, 3); fn = np.cross(v[f[:, 1]]-v[f[:, 0]], v[f[:, 2]]-v[f[:, 0]]); bad = ((v[f].mean(1)-np.asarray(c, float))*fn).sum(1) < 0; f[bad] = f[bad][:, ::-1]; h = ((v-np.asarray(c, float))@up/L).clip(0, 1)[:, None]; p = Part(v, f, np.stack([v@x, v@up], 1), np.asarray(col)*(.55+.75*h), rough, 0, emi, det); return p
def save(F, tint=None):
    v = np.vstack([p.v for p in F.parts]); lo = F.v[:, 1].min(); K = F.height/(F.top-lo); T = lambda x: (np.asarray(x)-[0, lo, 0])*K
    for p in F.parts: p.n = vnorm(p) if p.n is None else p.n
    n = 0; av, af = [], []
    for p in F.parts:
        if getattr(p, 'noao', 0): continue
        av.append(p.v); af.append(p.f+n); n += len(p.v)
    ri = RI(trimesh.Trimesh(np.vstack(av), np.vstack(af), process=False))
    for p in F.parts: p.ao = np.ones(len(p.v)) if p.p[:, 2].max() > .8 or getattr(p, 'noao', 0) else np.maximum(bake(p, ri, 30, lo=.12), getattr(p, 'aomin', 0))
    g = join(F.parts); g.n = np.vstack([p.n for p in F.parts]); ao = np.concatenate([p.ao for p in F.parts]); from rocks import oct8; out = bytearray()
    def add(a):
        while len(out) % 4: out.append(0)
        s = len(out); out.extend(a.tobytes()); return s
    q = T(g.v); a, z = q.min(0), q.max(0); wq = np.round(g.w*255).astype(int); wq[:, 0] += 255-wq.sum(1); cs = np.clip(g.c, 0, 1)**(1/2.2); assert len(q) < 65536, len(q)
    e = dict(v=len(q), t=len(g.f), lo=a.round(5).tolist(), hi=z.round(5).tolist(), pos=add(np.pad(np.round((q-a)/(z-a)*65535).astype('<u2'), ((0, 0), (0, 1)))), nrm=add(np.pad(oct8(g.n), ((0, 0), (0, 2)))), bi=add(g.b.astype(np.uint8)), bw=add(wq.astype(np.uint8)), uv=add(np.round(np.clip(g.uv, -15.9, 15.9)*2048).astype('<i2')), col=add(np.hstack([np.round(cs*255), np.round(ao*255)[:, None]]).astype(np.uint8)), prm=add(np.round(np.hstack([np.clip(g.p[:, :3], 0, 1)*255, g.p[:, 3:4]])).astype(np.uint8)), idx=add(g.f.astype('<u2')))
    hd = dict(name=F.name, height=F.height, bones=[dict(n=b, p=F.bi[F.parent[b]] if F.parent[b] else -1, h=[round(float(x), 4) for x in T(F.H[b])]) for b in F.bones], chains=[dict(b=c['b'], len=round(c['len']*K, 4), kind=c['kind'], **({'out': c['out']} if 'out' in c else {})) for c in F.chains], moves=F.moves, gear=e, K=round(K, 5))
    json.dump(hd, open(f'assets/{F.name}.json', 'w'), separators=(',', ':')); open(f'assets/{F.name}.bin', 'wb').write(out); print(F.name, 'verts', len(q), 'tris', len(g.f), 'bones', len(F.bones), 'bytes', len(out), 'zipped', len(zlib.compress(bytes(out), 9)))

# the flesh every one of them shares: parameters bend it into very different animals
def flesh(F, o):
    H = F.H; g = lambda k, d: o.get(k, d); L = '_l'; c = F.c; sh, el, wr = H['upperarm_l'], H['lowerarm_l'], H['hand_l']; hp, kn, an, bl = H['thigh_l'], H['calf_l'], H['foot_l'], H['ball_l']; pv, s1, s2, s3, nk, hd = [H[b] for b in ('pelvis', 'spine_01', 'spine_02', 'spine_03', 'neck_01', 'head')]; T = g('torso', 1); M = g('mus', 1); W = g('waist', 1); ar, lg = g('arm', 1), g('leg', 1)
    hw = g('hip', W); c('pelvis', pv+A(.05, .15, .08), hp+A(-.12, .20, .02), .88*hw, .92*hw, .5); c('spine_01', A(.36*W, s1[1]-.4, .12), A(.44*W, s1[1]+.8, .14), .74*W, .74*W, .5); c('spine_02', A(.46*W, s2[1]+.3, .14), A(.62*T, s2[1]+1.4, .12), .76*W, .90*T, .5)
    c('spine_03', A(.66*T, s3[1]+.9, .12), A(.92*T, nk[1]-1.45, .08), .98*T, 1.04*T, .6); c('spine_03', A(1.05*T, s3[1]+1.1, -.25), A(1.62*T, nk[1]-1.5, -.15), .52*T*M, .60*T*M, .4)
    if g('pecs', 1): c('spine_03', A(.50*T, nk[1]-1.62, .98*T), A(1.30*T, nk[1]-1.38, .78*T), .46*T*M, .42*T*M, .28)
    for i, y in enumerate((s1[1]+.35, s1[1]+.95, s1[1]+1.55)): 
        if g('abs', 1): c('spine_01' if i < 1 else 'spine_02', A(.31*W, y, .86*W), A(.36*W, y+.08, .86*W), .30*M, .30*M, .14)
    c('spine_03', nk+A(.10, .15, -.25), sh+A(-.55, .42, -.12), .50*M, .46*M, .5); c('neck_01', nk+A(0, -.35, .0), hd+A(0, -.15, -.15), g('neck', .52), g('neck', .52)*.86, .45)
    c('thigh_l', hp+A(.10, -.05, 0), kn, .98*lg, .56*lg, .4); c('thigh_l', mix(hp, kn, .18)+A(.24, 0, .40), mix(hp, kn, .74)+A(.06, 0, .30), .54*lg*M, .40*lg*M, .3); c('thigh_l', mix(hp, kn, .12)+A(.0, 0, -.42), mix(hp, kn, .70)+A(0, 0, -.26), .52*lg*M, .36*lg*M, .3)
    c('calf_l', kn, an, .50*lg, .30*lg, .35); c('calf_l', mix(kn, an, .10)+A(.05, 0, -.26), mix(kn, an, .46)+A(.02, 0, -.28), .42*lg*M, .28*lg*M, .3); c('calf_l', kn+A(0, .05, .30), kn+A(0, -.35, .26), .30*lg, .22*lg, .2)
    c('foot_l', an+A(0, -.10, -.12), bl+A(0, .12, -.1), .36*lg, .30*lg, .3)
    for dx, l in ((-.42, 1.25), (.06, 1.5), (.52, 1.15)): c('ball_l', bl+A(dx*.35, .06, -.15), bl+A(dx, -.02, l*.62), .24*lg, .17*lg, .16); c('ball_l', bl+A(dx, -.02, l*.62), bl+A(dx*1.15, -.12, l*1.15), .16*lg, .03, .08)
    c('clavicle_l', sh+A(-.7, .15, 0), sh+A(-.05, .05, 0), .52*M, .60*M, .4); c('upperarm_l', sh+A(.08, .02, 0), mix(sh, el, .28), .68*ar*M, .50*ar*M, .35); c('upperarm_l', sh, el, .48*ar, .38*ar, .35); fw = unit(np.cross(el-sh, [0, 0, 1])); fr = A(0, 0, 1); c('upperarm_l', mix(sh, el, .35)+fr*.20, mix(sh, el, .75)+fr*.18, .36*ar*M, .28*ar*M, .25); c('upperarm_l', mix(sh, el, .25)-fr*.24, mix(sh, el, .72)-fr*.20, .36*ar*M, .28*ar*M, .25)
    c('lowerarm_l', el, wr, .40*ar, .26*ar, .3); c('lowerarm_l', mix(el, wr, .08)+A(.10, .10, -.05), mix(el, wr, .46)+A(.05, .05, 0), .40*ar*M, .28*ar*M, .25); ix, md, pk, th = [H[f'{k}_01_l'] for k in ('index', 'middle', 'pinky', 'thumb')]; hs = g('hand', 1)
    c('hand_l', wr, mix(ix, pk, .5), .28*hs, .30*hs, .22); c('hand_l', mix(wr, ix, .35), ix, .20*hs, .21*hs, .15); c('hand_l', mix(wr, pk, .35), pk, .20*hs, .20*hs, .15); c('hand_l', wr, th, .20*hs, .20*hs, .15)
    for k, r in (('index', .20), ('middle', .21), ('ring', .20), ('pinky', .18), ('thumb', .21)):
        if k in g('skip', ()): continue
        a, b, d = [H[f'{k}_0{j}_l'] for j in (1, 2, 3)]; r *= hs*.86; e = d+(d-b)*g('claw', 1.6); c(f'{k}_01_l', a, b, r, r*.88, .05); c(f'{k}_02_l', b, d, r*.88, r*.74, .05); c(f'{k}_03_l', d, e, r*.72, .03, .05)

def vorathul():
    F = Alien('vorathul', 2.42, {'calf': (1, 1.14, 1), 'foot': (1, 1.16, 1), 'ball': (1, 1, 1.15), 'head': (1, 1.30, 1), 'upperarm': (1.10, 1, 1), 'lowerarm': 1.14, 'hand': 1.20, 'index': (1.95, 1.7, 1.7), 'middle': 1.75, 'ring': 1.7, 'pinky': (1.9, 1.7, 1.7), 'thumb': 1.6}); H = F.H; rng = np.random.default_rng(4); nk, hd, s3 = H['neck_01'], H['head'], H['spine_03']
    flesh(F, dict(torso=.98, waist=.80, mus=.92, arm=.92, leg=.90, neck=.46, hand=1.12, claw=2.6, skip=('ring',), pecs=1)); core = A(0, nk[1]-2.15, .80)
    c = F.c; c('spine_03', core+A(0, 0, .75), core+A(0, 0, .25), .92, .80, .16, -1)                                      # the hole he carries
    for y, r in ((.98, .20), (-.98, .20)): c('spine_03', core+A(0, y, .25), core+A(.95, y*.62, .18), .22, .24, .2)
    c('head', hd+A(0, .62, .22), hd+A(0, 1.30, -.80), .70, .56, .4); c('head', hd+A(0, .42, .62), hd+A(0, -.34, .86), .46, .16, .35); c('head', hd+A(.12, .10, .60), hd+A(.44, .55, .20), .26, .34, .3)          # a long blank face
    c('head', hd+A(0, .92, .86), hd+A(.62, 1.12, .34), .14, .13, .14); c('head', hd+A(0, 1.35, .10), hd+A(0, 3.2, -1.9), .30, .03, .3); c('head', hd+A(.42, 1.20, -.10), hd+A(1.30, 2.55, -1.65), .27, .03, .25); c('head', hd+A(.58, .65, -.25), hd+A(1.65, 1.35, -1.75), .24, .03, .22)
    c('head', hd+A(.33, .66, 1.12), hd+A(.62, .84, .82), .13, .10, .06, -1)
    sh, el, wr = H['upperarm_l'], H['lowerarm_l'], H['hand_l']; kn, an = H['calf_l'], H['foot_l']
    c('clavicle_l', sh+A(-.35, .35, -.05), sh+A(.75, 1.95, -.35), .52, .05, .3); c('clavicle_l', sh+A(.10, .25, -.10), sh+A(1.75, 1.05, -.55), .42, .04, .3)                                     # horned shoulders
    c('lowerarm_l', el+A(0, 0, -.1), el+A(.55, .85, -1.25), .30, .03, .25); c('lowerarm_l', mix(el, wr, .35)+A(.15, .1, 0), mix(el, wr, .25)+A(1.05, .45, -.55), .24, .03, .2); c('calf_l', kn+A(0, .1, .25), kn+A(.05, 1.15, .75), .26, .03, .2); c('foot_l', an+A(0, .05, -.25), an+A(0, 1.0, -1.35), .26, .03, .22)
    for i in range(5): y = mix(H['spine_01'], nk, i/4.6); c('spine_02' if i < 2 else 'spine_03', y+A(0, 0, -.75), y+A(0, .35, -1.55+.1*abs(i-2)), .24, .03, .18)
    v, f, n, w = F.grow(.052, 18500, (-9.5, -10.2, -3.6), (9.5, 16.6, 5.4)); F.top = hd[1]+2.4; y = v[:, 1]; k = np.clip(1-np.abs(v[:, 0])/6.5, 0, 1); col = lin(25, 21, 52)*np.ones((len(v), 3)); ext = np.clip(np.maximum(ss(4.6, 7.4, np.abs(v[:, 0])), ss(-3.0, -8.0, y)), 0, 1)[:, None]; col = col*(1-ext)+lin(66, 24, 98)*ext; hh = ss(hd[1]+1.4, hd[1]+3.0, y)[:, None]; col = col*(1-hh)+lin(104, 40, 146)*hh; face = (ss(.55, .85, v[:, 2])*ss(hd[1]-.5, hd[1]+.1, y)*ss(hd[1]+1.05, hd[1]+.85, y))[:, None]; col = col*(1-face)+lin(196, 188, 222)*face; tip = ss(.30, .10, np.min([np.linalg.norm(v-(H[f'{q_}_03_{z_}']+(H[f'{q_}_03_{z_}']-H[f'{q_}_02_{z_}'])*2.4), axis=1) for q_ in ('index', 'middle', 'pinky', 'thumb') for z_ in 'lr'], 0)-.25)[:, None]; col = col*(1-tip)+lin(196, 188, 222)*tip; F.skin(v, f, n, w, col, 13)
    # the thing in his chest
    m, a_ = 12, np.linspace(0, 2*np.pi, 49); R = np.linspace(0, 1, m); V = np.array([core+A(np.sin(q)*r*.98, np.cos(q)*r*.98, .02+.34*r*r) for r in R for q in a_]); p = Part(V, quads(m, 49, False), np.array([[np.sin(q)*r, np.cos(q)*r] for r in R for q in a_]), (.02, .01, .04), .9, 0, 0, 12); p.noao = 1; F.put(p, bones={'spine_03': 1})
    F.put(tube([core+A(np.sin(q)*1.0, np.cos(q)*1.0, .50) for q in np.linspace(0, 2*np.pi, 41)], .11, 6, cap=False, col=lin(206, 196, 232), rough=.4), bones={'spine_03': 1})
    for s in (-1, 1):                                                                                                       # hollow eyes with a point of fire
        def eye(cx, cy, cz, rx, ry, tl, dz, colr, em):
            cen = hd+A(s*cx, cy, cz+dz); q = np.linspace(0, 2*np.pi, 21); V = [cen+A(0, 0, .05)]+[cen+A(s*(np.cos(t)*rx), np.sin(t)*ry*(1 if np.cos(t) < .2 else .75)+np.cos(t)*rx*tl, -.17*abs(np.cos(t))*rx/.3-.12*(np.cos(t) > 0)*np.cos(t)*rx/.3) for t in q]; p = Part(V, [[0, i+1, i+2] for i in range(20)], None, colr, .5, 0, em, 0); p.noao = 1; F.put(p, bones={'head': 1})
        eye(.335, .70, 1.000, .37, .165, .42, 0, (.006, .003, .012), 0); eye(.345, .705, 1.045, .185, .060, .42, 0, lin(232, 130, 255), 1.0); eye(.30, 1.03, 1.00, .15, .070, .55, 0, (.006, .003, .012), 0); eye(.305, 1.032, 1.03, .070, .028, .55, 0, lin(232, 130, 255), 1.0)
    # crown of broken moon that never touches him
    for i in range(7):
        t = (i-3)*.44; cen = hd+A(np.sin(t)*2.75, 1.15+np.cos(t)*2.75, -1.25); b = F.bones[F.bone(f'halo_{i}', 'spine_03', cen)]; F.put(F.shard(cen, A(np.sin(t), np.cos(t), 0), .95-.10*abs(i-3), .24, lin(190, 160, 235), 5, .0), bones={b: 1}); F.moves.append(dict(b=F.bi[b], t='bob', a=.055, s=1.3, p=i*.9, r=.18))
    # cape of torn night
    dark, vio = lin(30, 22, 58), lin(196, 70, 230)
    for i, x in enumerate((-1.55, -.80, 0, .80, 1.55)): st = A(x, nk[1]-.55-.10*abs(x), -.62-.05*(2-abs(i-2))); F.strip(f'cape{i}', 'spine_03', st, A(x*.18, -1, -.24), 11.2-1.1*abs(i-2)+rng.uniform(-.5, .5), lambda t: .56+.42*ss(0, .4, np.array([t]))[0]-.80*ss(.62, 1, np.array([t]))[0], 6, 17, 'cloth', lambda t, u: mix(dark, vio, max(0, t-.55)/.45*.85+(.25 if abs(u) > .9 else 0)), lambda t, u: max(0, t-.86)*.9, 0, .10)
    F.tail('tail', 'pelvis', [H['pelvis']+A(0, .2, -.55), H['pelvis']+A(0, -1.2, -2.3), H['pelvis']+A(0, -4.0, -4.4), H['pelvis']+A(0, -6.4, -7.0), H['pelvis']+A(0, -6.6, -10.2), H['pelvis']+A(0, -4.8, -12.6)], lambda t: .56*(1-t)**.8+.10, 8, 30, 9, lambda t: mix(lin(25, 21, 52), lin(104, 40, 146), t), 13); return F
def fang(F, root, tip, r, bone='head', bend=(0, 0, 0), col=(232, 246, 236), root_col=(150, 40, 84), sides=5):
    root, tip = np.asarray(root, float), np.asarray(tip, float); t = np.linspace(0, 1, 5); P = [mix(root, tip, x)+np.asarray(bend, float)*np.sin(x*np.pi) for x in t]; p = tube(P, r*(1-t)**.75+.006, sides, col=(1, 1, 1), rough=.2); tt = np.concatenate([np.repeat(t, sides+1), [0, 1]]); p.c = np.array([mix(lin(*root_col), lin(*col), ss(.0, .34, np.array([x]))[0]) for x in tt]); p.noao = 1; F.put(p, bones={bone: 1}); return p

def nyxara():
    F = Alien('nyxara', 2.16, {'spine_02': 1.02, 'calf': (1, 1.10, 1), 'foot': (1, 1.12, 1), 'neck': (1, 1, 1), 'head': (1, 1.10, 1.7), 'clavicle': (1.06, 1, 1), 'upperarm': (.86, 1, 1), 'lowerarm': 1.04, 'hand': 1.06, 'index': 1.22, 'middle': 1.25, 'ring': 1.22, 'pinky': 1.2, 'thumb': 1.15}); H = F.H; rng = np.random.default_rng(8); nk, hd, pv = H['neck_01'], H['head'], H['pelvis']; c = F.c; hinge = hd+A(0, .02, .16); F.bone('jaw', 'head', hinge)
    flesh(F, dict(torso=.82, waist=.62, hip=.90, mus=.72, arm=.76, leg=.90, neck=.46, hand=.86, claw=2.9, pecs=0, abs=0)); c('spine_03', A(.40, nk[1]-2.0, .62), A(.66, nk[1]-1.75, .52), .44, .40, .35); c('spine_03', A(0, nk[1]-3.2, .50), A(0, nk[1]-.9, .55), .28, .28, .5)
    for k, y in enumerate((1.15, 1.75, 2.35, 2.95)): c('spine_03' if k < 3 else 'spine_02', A(.12, nk[1]-y, .98-.05*k), A(.80-.06*k, nk[1]-y+.34, .52), .11, .05, .10)
    # the head of something that hunts in the dark: a long flat skull, a heavy brow and a mouth that runs back past the eyes
    c('head', hd+A(0, .74, -.55), hd+A(0, .70, .45), .60, .50, .35, 1, 1.12, 1); c('head', hd+A(0, .52, .35), hd+A(0, .36, 1.34), .44, .27, .3, 1, 1.36, 1); c('head', hd+A(.34, .42, .20), hd+A(.40, .30, .92), .27, .19, .2); c('head', hd+A(.13, .74, 1.10), hd+A(.72, 1.13, .22), .15, .13, .10); c('head', hd+A(.72, 1.13, .22), hd+A(.95, 1.42, -.60), .13, .02, .08); c('head', hd+A(0, .92, .60), hd+A(0, 1.16, -.6), .20, .16, .25)
    c('head', hd+A(.52, .80, .66), hd+A(.60, .60, .80), .13, .13, .10, -1); c('head', hd+A(0, -.02, .10), hd+A(0, -.03, 1.95), .03, .30, .07, -1, 2.9, 1)
    c('jaw', hd+A(0, -.42, .10), hd+A(0, -.62, 1.28), .22, .20, .10, 1, 1.75, 1); c('jaw', hd+A(.44, -.10, .12), hd+A(.42, -.44, .98), .17, .14, .10); c('jaw', hd+A(.42, -.44, .98), hd+A(0, -.52, 1.46), .14, .16, .12); c('jaw', hd+A(0, -.60, 1.30), hd+A(0, -1.12, 1.50), .13, .02, .10); c('jaw', hd+A(.40, -.34, .55), hd+A(.72, -.78, .10), .11, .015, .10)
    sh, el, wr, kn, an, bl = [H[k+'_l'] for k in ('upperarm', 'lowerarm', 'hand', 'calf', 'foot', 'ball')]; c('lowerarm_l', mix(el, wr, .20), mix(el, wr, .10)+A(.45, 1.05, -1.75), .26, .02, .22, 1, .6, 1); c('lowerarm_l', mix(el, wr, .50), mix(el, wr, .42)+A(.40, .75, -1.15), .20, .02, .18, 1, .6, 1); c('calf_l', mix(kn, an, .30)+A(0, 0, -.1), mix(kn, an, .05)+A(.35, .4, -2.0), .30, .02, .25, 1, .55, 1); c('foot_l', an+A(0, 0, -.2), an+A(.1, .75, -1.5), .22, .02, .2); c('ball_l', bl+A(0, .05, .3), bl+A(.05, -.10, 1.7), .24, .03, .2, 1, 1.4, 1); c('clavicle_l', sh+A(-.15, .30, -.1), sh+A(.42, 1.25, -.55), .30, .02, .22); c('clavicle_l', sh+A(-.60, .30, -.2), sh+A(-.48, 1.05, -.85), .24, .02, .20)
    for k in range(7): b = ('spine_03', 'spine_03', 'spine_03', 'spine_02', 'spine_02', 'spine_01', 'pelvis')[k]; y = nk[1]-.35-.82*k; L_ = (1.15, 1.45, 1.35, 1.1, .9, .75, .6)[k]; c(b, A(0, y, -.55), A(0, y+.55*L_, -.75-L_), .24, .02, .22, 1, .6, 1)
    v, f, n, w = F.grow(.047, 19000, (-9.4, -10.4, -5.2), (9.4, 14.6, 4.8)); F.top = hd[1]+1.9; y = v[:, 1]; ink, deep, mid, pale, coral = lin(4, 9, 28), lin(7, 20, 58), lin(10, 72, 116), lin(58, 140, 156), lin(255, 48, 108); front = ss(.05, .75, n[:, 2]); up = ss(-.3, .8, n[:, 1])[:, None]; col = mix(ink, deep, .75)*np.ones((len(v), 3)); col = col*(1-.40*up)+mid*.40*up; t = (ss(4.2, 8.4, np.abs(v[:, 0]))+ss(-4.0, -9.0, y)).clip(0, 1)[:, None]; col = col*(1-t)+ink*t
    belly = (front*ss(1.0, .5, np.abs(v[:, 0]))*ss(pv[1]-.2, pv[1]+.8, y)*ss(hd[1]-.4, hd[1]-1.2, y))[:, None]; col = col*(1-belly*.75)+pale*.40*belly*.75; hz = v-hd; muz = (ss(.25, 1.1, hz[:, 2])*ss(-1.3, -.9, hz[:, 1])*ss(1.25, .5, hz[:, 1]))[:, None]; col = col*(1-.55*muz)+mid*.75*.55*muz
    gum = ((np.abs(hz[:, 0]) < 1.0)*ss(.06, .26, hz[:, 2])*ss(.30, .16, np.abs(hz[:, 1]+.03+.0*hz[:, 2])-.16*hz[:, 2].clip(0, 2)+.0)*(np.abs(n[:, 1]) > .55))[:, None]; col = col*(1-gum)+lin(86, 8, 34)*gum; F.skin(v, f, n, w, col, 14)
    # teeth: long needles that do not fit in the mouth
    c0 = hd+A(0, 0, .30)
    for a in np.linspace(-1.38, 1.38, 17):
        d = A(np.sin(a), 0, np.cos(a)); q = F.on(c0+A(0, .27, 0)+d*3, -d, .07); k = abs(a)/1.38; L_ = (.60 if int(round((a+1.38)/.1725)) % 3 == 1 else .34)*(1-.45*k)*rng.uniform(.85, 1.15); r0 = A(q[0], hd[1]+.27+.10*k*0, q[2]); fang(F, r0, r0+A(d[0]*.05, -L_-.06, d[2]*.10-.02), .052, 'head', d*.05)
    for a in np.linspace(-1.25, 1.25, 14):
        d = A(np.sin(a), 0, np.cos(a)); q = F.on(c0+A(0, -.44, 0)+d*3, -d, .08); k = abs(a)/1.25; L_ = (.52 if int(round((a+1.25)/.1923)) % 2 else .30)*(1-.35*k)*rng.uniform(.85, 1.15); r0 = A(q[0], hd[1]-.42+.14*k, q[2]); fang(F, r0, r0+A(d[0]*.10, L_, d[2]*.12), .050, 'jaw', d*.07)
    for s in (-1, 1):
        fang(F, hd+A(s*.27, -.44, 1.32), hd+A(s*.37, .66, 1.56), .085, 'jaw', (s*.06, 0, .26), sides=6); fang(F, hd+A(s*.20, .30, 1.40), hd+A(s*.25, -.60, 1.52), .072, 'head', (s*.03, 0, .12), sides=6)
        # eyes: burning slits under the brow, and a smaller pair behind
        def eye(cx, cy, cz, rx, ry, tl, dz, colr, em, turn=.95):
            cen = hd+A(s*cx, cy, cz); X = unit(A(s*np.cos(turn), np.tan(tl), -np.sin(turn))); N_ = unit(A(s*np.sin(turn), .18, np.cos(turn))); Y = unit(np.cross(N_, X))*s; cen = cen+N_*dz; q = np.linspace(0, 2*np.pi, 21); V = [cen+N_*.03]+[cen+X*np.cos(t)*rx+Y*np.sin(t)*ry*(.50 if np.sin(t) > 0 else 1)*(1-.35*np.cos(t)) for t in q]; F_ = [[0, i+1, i+2] for i in range(20)]; F_ = F_ if s > 0 else [[x[0], x[2], x[1]] for x in F_]; nn = np.cross(np.array(V[2])-V[0], np.array(V[1])-V[0]); F_ = F_ if nn@N_ < 0 else [[x[0], x[2], x[1]] for x in F_]; p = Part(V, F_, None, colr, .4, 0, em, 0); p.noao = 1; F.put(p, bones={'head': 1})
        eye(.50, .75, .80, .40, .235, .50, .050, (.002, .003, .008), 0); eye(.50, .74, .80, .325, .165, .50, .085, lin(255, 16, 50), .85); eye(.485, .735, .81, .036, .135, .50, .118, (.002, .003, .008), 0); eye(.70, .92, .36, .165, .085, .60, .045, lin(255, 16, 50), .85, 1.25); eye(.74, 1.02, .08, .12, .062, .60, .045, lin(255, 16, 50), .85, 1.35)
        # gills that glow like cuts
        for k in range(3): a0 = F.on(A(s*1.55, nk[1]-2.15-.40*k, .20), A(-s, 0, 0), .0); a1 = F.on(A(s*1.55, nk[1]-1.80-.40*k, .72), A(-s, 0, -.25), .0); P = [mix(a0, a1, q)+A(s*.02, 0, .01) for q in np.linspace(0, 1, 5)]; F.put(tube(P, [.010, .055, .070, .050, .008], 5, col=lin(255, 60, 118), rough=.6, emi=1.0), bones={'spine_03': 1})
        # a frill of spines on each side of the head, skin stretched between them
        base = hd+A(s*.62, .62, -.18); fan = [(1.18, 1.75), (.78, 2.25), (.36, 2.30), (-.06, 1.95), (-.46, 1.45)]; tips = []; roots = []
        for k, (an_, L_) in enumerate(fan): d = unit(A(s*np.cos(an_)*.92, np.sin(an_), -.62)); r0 = base+A(-s*.02, .34*np.sin(an_), -.10*k*.5); tp = r0+d*L_; tips.append(tp); roots.append(r0); F.put(tube([mix(r0, tp, q)+A(0, 0, -.22)*np.sin(q*2.2)*.8 for q in np.linspace(0, 1, 6)], np.linspace(.075, .010, 6), 5, col=lin(16, 70, 120), rough=.4), bones={'head': 1})
        V, U, C_, F_ = [], [], [], []
        for k in range(4):
            for e in range(5):
                for g in range(6): q = g/5; u = e/4; a_, b_ = [mix(roots[k+z], tips[k+z], q*.93)+A(0, 0, -.22)*np.sin(q*.93*2.2)*.8 for z in (0, 1)]; sag = 1-.34*np.sin(u*np.pi)*q; m_ = mix(roots[k], roots[k+1], u); V.append(m_+(mix(a_, b_, u)-m_)*sag); U.append([k+u, q*2]); C_.append(mix(mix(ink, mid, .5), coral, ss(.45, 1.0, np.array([q]))[0]))
            o = k*30; F_ += [[o+e*6+g, o+e*6+g+1, o+(e+1)*6+g+1] for e in range(4) for g in range(5)]+[[o+e*6+g, o+(e+1)*6+g+1, o+(e+1)*6+g] for e in range(4) for g in range(5)]
        F.put(Part(V, F_, U, C_, .5, 0, 0, 0), bones={'head': 1})
    p = ball(hd+A(0, -.06, .52), .20, 10, 7, col=lin(255, 40, 96), rough=.4, emi=1.0) if 'emi' in ball.__code__.co_varnames else ball(hd+A(0, -.06, .52), .20, 10, 7, col=lin(255, 40, 96), rough=.4); p.p[:, 2] = 1.0; p.v[:, 0] = hd[0]+(p.v[:, 0]-hd[0])*2.0; p.noao = 1; F.put(p, bones={'head': 1})
    F.tail('lure', 'head', [hd+A(0, 1.04, .62), hd+A(0, 1.72, .72), hd+A(0, 2.25, 1.22), hd+A(0, 2.30, 1.95), hd+A(0, 1.98, 2.42)], lambda t: .060*(1-t)+.030+.150*np.exp(-((t-.955)/.040)**2), 5, 26, 7, lambda t: mix(lin(14, 60, 110), lin(120, 255, 245), ss(.80, .92, np.array([t]))[0]), 0, 'tail', lambda t: .76*ss(.84, .92, np.array([t]))[0])
    # the wings: sheets that ripple from root to tip, torn into points along the back edge
    for s, sd in ((1, 'l'), (-1, 'r')):
        N = 6; span = 14.4; bs = []; q = 'spine_03'; lead = lambda t: A(s*(.55+span*t), nk[1]-.30+2.5*np.sin(t*2.3)-2.2*t*t, -.80-2.6*t**1.4); root = [lead(j/N) for j in range(N+1)]
        for j in range(N): q = F.bones[F.bone(f'wing_{sd}_{j}', q, root[j])]; bs.append(q); F.moves.append(dict(b=F.bi[q], t='flap', a=.085+.030*j, s=1.55, p=-j*.62, k=s, r=round(.05 if j else .10, 3)))
        m, k_ = 31, 11; V, U, C_, E_ = [], [], [], []; W = np.zeros((m*k_, 200))
        for a in range(m):
            t = a/(m-1); ch = (9.4*(1-t)**1.10*(1+.55*t)+.06)*(.70+.30*abs(np.cos(np.pi*t*5))**1.6); sw = -1.0*t
            for b in range(k_):
                u = b/(k_-1); pos = lead(t)+A(s*sw*u*1.2, -ch*u*(1-.10*np.sin(u*3.1)), -.55*np.sin(u*np.pi)*(1-t)+.22*np.sin(t*9+u*4)*u); V.append(pos); U.append([t*6, u*ch]); ed = ss(.72, 1.0, np.array([u]))[0]; tp_ = ss(.60, 1.0, np.array([t]))[0]; bone_ = abs(np.cos(np.pi*t*5))**6; base = mix(ink*1.4, mix(deep, mid, .35), .55*(1-u)+.45*bone_); C_.append(mix(base, coral, np.clip(.62*ed*ed+.55*tp_*tp_, 0, 1))); E_.append(.0); kk = min(t*N, N-1e-3); j = int(kk); fr = kk-j; W[a*k_+b, F.bi[bs[j]]] = 1-max(0, fr-.5)
                if j+1 < N: W[a*k_+b, F.bi[bs[j+1]]] = max(0, fr-.5)
        p = Part(V, quads(m, k_, False, s < 0), U, C_, .5, 0, 0, 16); F.put(p, w=W); L_ = np.array([lead(t) for t in np.linspace(0, .985, 16)]); r_ = .20*(1-np.linspace(0, 1, 16)*.9); ed = tube(L_, r_, 6, col=mix(deep, mid, .5), rough=.5); WW = np.zeros((len(ed.v), 200)); tt = np.concatenate([np.repeat(np.linspace(0, .985, 16), 7), [0, .985]])
        for a, t in enumerate(tt): kk = min(t*N, N-1e-3); j = int(kk); fr = kk-j; WW[a, F.bi[bs[j]]] = 1-max(0, fr-.5); WW[a, F.bi[bs[min(j+1, N-1)]]] += max(0, fr-.5)
        F.put(ed, w=WW)
        for t, L_ in ((.18, .9), (.38, 1.2), (.58, 1.5)): r0 = lead(t); kk = int(t*N); g = fang(F, r0+A(0, -.05, 0), r0+A(s*.35, L_, .55), .13, bs[kk], (0, 0, .25), (150, 220, 230), (14, 60, 110), 6)
    # hair of light
    for i in range(8):
        a = (i-3.5)*.33; r0 = hd+A(np.sin(a)*.62, 1.02-.09*abs(i-3.5), -.72-.25*np.cos(a)); d = A(np.sin(a)*.80, -.30-.08*abs(i-3.5), -1.0); L = 6.0-.35*abs(i-3.5)+rng.uniform(-.5, .5); F.tail(f'veil{i}', 'head', [r0, r0+d*L*.22+[0, .35, 0], r0+d*L*.50+[0, -.2, 0], r0+d*L*.75+[0, -1.2, .1], r0+d*L+[0, -2.4, .3]], lambda t: .15*(1-t)**.7+.028, 5, 18, 5, lambda t: mix(mix(ink, deep, .8), coral, ss(.55, 1.0, np.array([t]))[0]), 0, 'tail', lambda t: .55*ss(.88, 1.0, np.array([t]))[0])
    hp = H['thigh_l']; rag = lambda t, a: a*(1-t)**.62*(.80+.20*np.sin(t*31))+.05
    for s, sd in ((1, 'l'), (-1, 'r')):
        F.strip(f'fin_{sd}', 'pelvis', A(s*(hp[0]+.52), pv[1]+.62, .05), A(s*.26, -1, -.10), 6.4, lambda t: rag(t, 1.02), 5, 18, 'cloth', lambda t, u: mix(mix(ink, deep, .9), coral, ss(.45, 1.0, np.array([t+.22*abs(u)]))[0]), side=A(0, 0, 1), rough=.5)
        F.strip(f'tag_{sd}', 'pelvis', A(s*.42, pv[1]+.40, -.86), A(s*.10, -1, -.30), 7.6, lambda t: rag(t, .62), 5, 18, 'cloth', lambda t, u: mix(mix(ink, deep, .9), coral, ss(.50, 1.0, np.array([t+.18*abs(u)]))[0]), side=A(1, 0, 0), rough=.5)
    F.strip('apron', 'pelvis', A(0, pv[1]+.30, .92), A(0, -1, .10), 4.8, lambda t: rag(t, .50), 4, 16, 'cloth', lambda t, u: mix(mix(ink, deep, .9), coral, ss(.40, 1.0, np.array([t+.2*abs(u)]))[0]), side=A(1, 0, 0), rough=.5)
    F.tail('tail', 'pelvis', [pv+A(0, .2, -.55), pv+A(0, -.9, -2.2), pv+A(0, -2.8, -4.6), pv+A(0, -3.8, -8.0), pv+A(0, -3.0, -11.8), pv+A(0, -1.2, -14.8)], lambda t: .40*(1-t)**1.2+.05+.0*t, 9, 34, 7, lambda t: mix(mix(ink, deep, .8), coral, ss(.75, 1.0, np.array([t]))[0]), 0, 'tail', lambda t: .7*ss(.95, 1.0, np.array([t]))[0]); F.swell('head', hd, 1.26); return F

def zarkaan():
    F = Alien('zarkaan', 2.85, {'spine_01': (1, .92, 1), 'spine_02': (1, .95, 1), 'clavicle': (1.3, 1, 1), 'upperarm': (1.42, 1, 1), 'lowerarm': 1.10, 'hand': 1.08, 'index': 1.35, 'middle': 1.3, 'ring': 1.3, 'pinky': 1.3, 'thumb': 1.3, 'neck': (1, 1.02, 1), 'head': (1, .62, 1.5), 'thigh': (1.45, 1, 1), 'calf': (1.1, .90, 1), 'foot': (1.05, .88, 1), 'ball': 1.1}); H = F.H; rng = np.random.default_rng(21); nk, hd, pv, s3 = H['neck_01'], H['head'], H['pelvis'], H['spine_03']; c = F.c
    flesh(F, dict(torso=1.42, waist=1.28, hip=1.22, mus=1.38, arm=1.42, leg=1.30, neck=.95, hand=1.62, claw=1.0, pecs=1, abs=1)); sh, el, wr, kn, an, bl = [H[k+'_l'] for k in ('upperarm', 'lowerarm', 'hand', 'calf', 'foot', 'ball')]
    c('head', hd+A(0, .35, .20), hd+A(0, .75, -.10), .80, .70, .35); c('head', hd+A(.22, .05, .62), hd+A(.30, -.42, .80), .40, .34, .22); c('head', hd+A(.0, .62, .82), hd+A(.62, .86, .42), .20, .22, .14); c('head', hd+A(0, -.45, .85), hd+A(0, -.60, .80), .34, .30, .2); c('head', hd+A(.10, .36, 1.12), hd+A(.62, .56, .80), .15, .12, .07, -1)
    # a second pair of arms under the first
    lo = A(2.05, s3[1]+.55, .05); D1, D2 = unit(el-sh), unit(wr-el); L1, L2 = np.linalg.norm(el-sh)*.88, np.linalg.norm(wr-el)*.90; ends = {}
    for s_, sd in ((1, 'l'), (-1, 'r')): f_ = A(s_, 1, 1); a0 = lo*f_; a1 = a0+unit(D1*A(.85, 1.1, 1))*L1*f_; a2 = a1+unit(D2*A(.8, 1.0, 1.05))*L2*f_; F.bone(f'low_upper_{sd}', 'spine_03', a0); F.bone(f'low_fore_{sd}', f'low_upper_{sd}', a1); F.bone(f'low_hand_{sd}', f'low_fore_{sd}', a2); ends[sd] = (a0, a1, a2)
    a0, a1, a2 = ends['l']; fd = unit(a2-a1); sx_ = unit(np.cross(fd, [0, 1, 0])); up_ = np.cross(sx_, fd); c('spine_03', a0+A(-.8, .1, -.1), a0, .70, .66, .5); c('low_upper_l', a0, mix(a0, a1, .35), .74, .60, .35); c('low_upper_l', a0, a1, .56, .44, .3); c('low_upper_l', mix(a0, a1, .4)+A(0, 0, .2), mix(a0, a1, .75)+A(0, 0, .16), .42, .34, .25); c('low_fore_l', a1, a2, .50, .36, .3); c('low_fore_l', mix(a1, a2, .1), mix(a1, a2, .5), .54, .40, .25)
    for i in range(4): o = (i-1.5)*.33; k0 = a2+fd*.78+up_*o; c('low_hand_l', k0-fd*.45, k0, .25, .27, .12); c('low_hand_l', k0, k0-sx_*.42+fd*.02, .25, .22, .06); c('low_hand_l', k0-sx_*.42, k0-sx_*.42-fd*.42, .21, .17, .05)
    c('low_hand_l', a2+fd*.30-sx_*.10, a2+fd*.66-sx_*.22, .40, .40, .10); c('low_hand_l', a2, a2+fd*.55, .42, .46, .2); c('low_hand_l', a2+fd*.25+up_*.55, a2+fd*.70+up_*.62-sx_*.45, .24, .20, .1)
    v, f, n, w = F.grow(.070, 18500, (-10.4, -9.2, -3.4), (10.4, 13.6, 5.6)); F.top = hd[1]+1.7; nn = np.array([fbm(*(q*.55), 3, 5)*2 for q in v]); col = lin(34, 44, 54)*(1+.45*nn)[:, None]; col = col*(1-(ss(.5, .9, nn)*.5)[:, None])+lin(60, 78, 84)*(ss(.5, .9, nn)*.5)[:, None]; F.skin(v, f, n, w, np.clip(col, .003, 1), 17)
    g1, g2, g3 = lin(48, 236, 140), lin(150, 255, 196), lin(20, 150, 120); pick = lambda: [g1, g1, g2, g3][rng.integers(4)]
    def cluster(bone, at, d, sizes, spread=.5):
        d = unit(d); x = unit(np.cross(d, [.2, .3, 1])); z = np.cross(d, x)
        for i, L in enumerate(sizes): a = i*2.4+.4; o = 0 if i == 0 else spread*(.6+.4*rng.random()); u = unit(d+(x*np.cos(a)+z*np.sin(a))*(0 if i == 0 else .42+.25*rng.random())); F.put(F.shard(np.asarray(at, float)+(x*np.cos(a)+z*np.sin(a))*o, u, L, .16+.105*L, pick(), 6, .0, 15, None, .60+.12*rng.random()), bones={bone: 1})
    for s_, sd in ((1, 'l'), (-1, 'r')):
        f_ = A(s_, 1, 1); q = lambda b: H[b+'_'+sd]; cluster('clavicle_'+sd, q('upperarm')+A(.05*s_, .55, -.10), A(.55*s_, 1, -.25), (3.3, 2.5, 2.2, 1.9, 1.5, 1.3), .62); e_, w_ = q('lowerarm'), q('hand'); ax = unit(w_-e_); o_ = unit(np.cross(ax, [0, 0, 1])*s_+A(.3*s_, .5, 0)); cluster('lowerarm_'+sd, mix(e_, w_, .42)+o_*.45, o_-ax*.55, (2.2, 1.6, 1.3, 1.1), .48); cluster('calf_'+sd, q('calf')+A(.05*s_, .1, .55), A(.1*s_, .75, .8), (1.5, 1.0, .9), .30); l1, l2 = ends[sd][1], ends[sd][2]; o2 = unit(A(.8*s_, .3, -.4)); cluster(f'low_fore_{sd}', mix(l1, l2, .4)+o2*.40, o2-unit(l2-l1)*.5, (1.6, 1.2, 1.0), .36); cluster('foot_'+sd, q('foot')+A(0, .1, -.35), A(.1*s_, .6, -1), (1.2, .8), .25)
    for i in range(6): y = mix(H['spine_01'], nk, i/5); cluster('spine_01' if i < 2 else 'spine_03', y+A(0, .1, -1.05-.10*i), A((-1)**i*.22, .75, -1), (1.5+.42*i, 1.1+.22*i, .9+.2*i), .46)
    cluster('head', hd+A(0, 1.10, -.05), A(0, 1, -.35), (2.0, 1.5, 1.45, 1.1, 1.0), .42); core = F.on(A(0, nk[1]-2.2, 5), A(0, 0, -1)); F.put(F.shard(core+A(0, -.35, .02), A(0, 1, .0), 1.35, .62, g2, 6, .55, 15, A(1, 0, 0), .45), bones={'spine_03': 1}); 
    for i in range(6): a = i*1.047; F.put(F.shard(core+A(np.cos(a)*.95, np.sin(a)*.95, .02), A(np.cos(a), np.sin(a), .45), .62, .20, pick(), 5), bones={'spine_03': 1})
    for s_ in (-1, 1):
        q = np.linspace(0, 1, 7); P = [hd+A(s_*(.09+.56*t), .335+.20*t+.03*np.sin(t*3), 1.135-.36*t*t) for t in q]; F.put(tube(P, [.050, .072, .082, .080, .070, .050, .012], 6, col=lin(150, 255, 190), rough=.3, emi=1.0), bones={'head': 1})
    for m_, (src, dst) in enumerate((('upperarm', 'low_upper'), ('lowerarm', 'low_fore'), ('hand', 'low_hand'))):
        for sd in 'lr': F.moves.append(dict(b=F.bi[f'{dst}_{sd}'], t='copy', f=F.bi[f'{src}_{sd}'], k=[.72, .80, .6][m_], z=round([-.30, 0, 0][m_]*(1 if sd == 'l' else -1), 3), r=9-2*m_))
    return F
if __name__ == '__main__':
    for n in sys.argv[1:]: save(globals()[n]())
