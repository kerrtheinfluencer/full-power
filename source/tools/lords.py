# The masters of the element game. Grown the same way as the creatures in alien.py, in layers: the body, then what's worn over it, then the mask.
import sys, numpy as np, trimesh
from alien import *
import alien
from skimage.measure import marching_cubes
W0 = 200
def nrmz(v): return v/(np.linalg.norm(v, axis=1, keepdims=True)+1e-9)
def ring(n): return np.linspace(0, 2*np.pi, n+1)
class Lord(Alien):
    # start another layer: what was grown before stays as it is
    def layer(s): s.Q, s.qb = [], []
    # a layer turned into a mesh of its own. folds: how the surface is pushed in and out, given the points and which way they face
    def wear(s, h, tris, lo, hi, col, det=WEAVE, rough=.85, metal=0, folds=None, tau=.16, uvs=.5, emi=None, bones=None, sig=1.1, flat=False):
        v, f, n, w = s.grow(h, tris, lo, hi, sig, tau)
        if folds is not None: v = v+n*folds(v, n)[:, None]; n = vnorm(Part(v, f)) if not flat else n
        a = np.abs(n); uv = np.where((a[:, 2:3] > a[:, 0:1]) & (a[:, 2:3] >= a[:, 1:2]), v[:, :2], np.where(a[:, 0:1] >= a[:, 1:2], v[:, [2, 1]], v[:, [0, 2]]))*uvs; c = col(v, n) if callable(col) else np.asarray(col, float); p = Part(v, f, uv, c, rough, metal, 0, det)
        if emi is not None: p.p[:, 2] = emi(v, n)
        if bones: s.put(p, bones=bones)
        else: s.put(p, w=w)
        p.n = n; return p
    # human hands: fingers with rounded ends
    def fingers(s, hs=.86, r0=1.0, tip=.62, length=.95):
        H = s.H
        for k, r in (('index', .20), ('middle', .21), ('ring', .20), ('pinky', .175), ('thumb', .22)):
            a, b, d = [H[f'{k}_0{j}_l'] for j in (1, 2, 3)]; r *= hs*.86*r0; e = d+(d-b)*length; s.c(f'{k}_01_l', a, b, r, r*.90, .05); s.c(f'{k}_02_l', b, d, r*.90, r*.80, .05); s.c(f'{k}_03_l', d, e, r*.78, r*tip, .05)
    # a braid or a lock: a round thing on its own string of bones
    def lock(s, name, par, pts, r, n=4, m=14, sides=6, col=None, det=HAIR, kind='hair', emi=None, prof=None): return s.tail(name, par, pts, (lambda t: r*(1-.55*t**2)) if prof is None else prof, n, m, sides, col, det, kind, emi)
    # a band wound round a limb between two heights
    def band(s, bone, a, b, r, turns=3, wid=.16, col=(.5, .5, .5), det=WEAVE, rough=.9, bulge=0, metal=0, lean=0, both=True, thick=.05):
        for sg in ((1, -1) if both else (1,)):
            a_, b_ = np.asarray(a, float)*[sg, 1, 1], np.asarray(b, float)*[sg, 1, 1]; ax = unit(b_-a_); x = unit(np.cross(ax, [0.02, .1, 1])); z = np.cross(ax, x); L = np.linalg.norm(b_-a_); n = int(turns*14)+1; t = np.linspace(0, 1, n); V, U = [], []
            for q in t:
                an = q*turns*2*np.pi*sg; rr = r(q) if callable(r) else r; d = x*np.cos(an)+z*np.sin(an); c = a_+ax*L*q
                for e, o in ((-.5, 0), (-.4, thick), (.4, thick), (.5, 0)): V.append(c+d*(rr+o)+ax*e*wid); U.append([e*.8, q*turns*2])
            bn = bone if sg > 0 else bone.replace('_l', '_r'); p = Part(V, quads(n, 4, False, sg < 0), U, col, rough, metal, 0, det); s.put(p, bones={bn: 1})
    def plate(s, grid, col, bones, thick=.08, det=METAL, rough=.45, metal=.8, uvs=.5):   # a shell given by a grid of points, with an inside
        G = np.asarray(grid, float); a, b = G.shape[:2]; v = G.reshape(-1, 3); f = quads(a, b, False); m = trimesh.Trimesh(v, f, process=False); n = m.vertex_normals; c = v.mean(0); flip = ((v-c)*n).sum() < 0; n = -n if flip else n; f = f[:, ::-1] if flip else f; o = v+n*thick; rim = []
        for i in range(b-1): rim += [[i, i+1], [(a-1)*b+i+1, (a-1)*b+i]]
        for i in range(a-1): rim += [[(i+1)*b, i*b], [i*b+b-1, (i+1)*b+b-1]]
        N = len(v); F = [*f+N, *f[:, ::-1]]+[q for i, j in rim for q in ([i, j, j+N], [i, j+N, i+N])]; V = np.vstack([v, o]); p = Part(V, F, np.vstack([np.stack([v@[1, 0, .3], v[:, 1]], 1)]*2)*uvs, col, rough, metal, 0, det); s.put(p, bones=bones) if isinstance(bones, dict) else s.put(p, w=np.vstack([bones, bones])); return p
    # a mask: its paint is worked out by the graphics chip, so all it needs is to know where on the face each point is
    def mask(s, m0, h, tris, col, facet=False, lo=(-1.7, -1.5, -.8), hi=(1.7, 2.3, 2.4)):
        m0 = np.asarray(m0, float); v, f, n, w = s.grow(h, tris, tuple(m0+lo), tuple(m0+hi), 1.1, .3)
        if facet: v = v[f].reshape(-1, 3); f = np.arange(len(v)).reshape(-1, 3); n = np.repeat(nrmz(np.cross(v[f[:, 1]]-v[f[:, 0]], v[f[:, 2]]-v[f[:, 0]])), 3, 0)
        p = Part(v, f, (v-m0)[:, :2], col(v-m0, n) if callable(col) else col, .5, 0, 0, 19); p.p[:, 1] = np.clip(((v-m0)[:, 2]+2)/4, 0, 1); s.put(p, bones={'head': 1}); p.n = n; p.aomin = .55; return p
    # a stone: what's left when a lump has been struck from every side
    def rock(s, c, r, bones, rng, col, sq=(1, 1, 1), n=15, emi=0, turn=None):
        q = nrmz(rng.normal(size=(n, 3)))*np.asarray(sq, float)*r*(.86+.28*rng.random((n, 1)))
        if turn is not None: q = q@np.asarray(turn, float)
        h = trimesh.convex.convex_hull(q); v = h.vertices[h.faces].reshape(-1, 3); f = np.arange(len(v)).reshape(-1, 3); fn = np.cross(v[f[:, 1]]-v[f[:, 0]], v[f[:, 2]]-v[f[:, 0]]); bad = (v[f].mean(1)*fn).sum(1) < 0; f[bad] = f[bad][:, ::-1]; fn[bad] *= -1; fn = nrmz(fn); k = np.repeat(.80+.30*fn[:, 1].clip(-.6, 1)+.16*rng.random(len(fn)), 3)[:, None]; m = np.empty(len(v), int); p = Part(v+np.asarray(c, float), f, v[:, :2]*.5, np.asarray(col)*k, .95, 0, emi, 0); p.n = np.zeros((len(v), 3)); p.n[f.ravel()] = np.repeat(fn, 3, 0); void = m; del void; s.put(p, bones=bones); return p
    # a flat strap laid on the body along a line of points
    def strap(s, pts, wid, col, bones=None, det=LEATHER, rough=.7, lift=.07, n=30):
        P = spline(pts, n); Q_, D_ = [], []
        for q in P: d = unit(A(q[0]*.75, 0, q[2])); h = s.on(q+d*4, -d, -lift); Q_.append(h if np.linalg.norm(h-q) < 2.2 else q); D_.append(d)
        Q_ = np.array(Q_); Q_[1:-1] = (Q_[:-2]+Q_[1:-1]*2+Q_[2:])/4; T_ = nrmz(np.gradient(Q_, axis=0)); V, U = [], []
        for i, (q, t, d) in enumerate(zip(Q_, T_, D_)):
            sd = unit(np.cross(t, d))
            for e, o in ((-1, -.05), (-.8, .03), (.8, .03), (1, -.05)): V.append(q+sd*e*wid+d*o); U.append([e*wid, i*.25])
        p = Part(V, quads(n, 4, False), U, col, rough, 0, 0, det); s.put(p, bones=bones) if bones else s.put(p, w=s.nearw(p.v)); return p
    def cut(s, lo=None, hi=None):       # keep only what's between two heights
        if hi is not None: s.Q.append([0, hi+6, 0, 0, hi+6, 0, 6, 6, .02, -1, 3, 3]); s.qb.append('pelvis')
        if lo is not None: s.Q.append([0, lo-6, 0, 0, lo-6, 0, 6, 6, .02, -1, 3, 3]); s.qb.append('pelvis')
    def legx(s, v): H = s.H; y = [H['foot_l'][1], H['calf_l'][1], H['thigh_l'][1]]; return np.sign(v[:, 0])*np.interp(v[:, 1], y, [H[k][0] for k in ('foot_l', 'calf_l', 'thigh_l')]), np.interp(v[:, 1], y, [H[k][2] for k in ('foot_l', 'calf_l', 'thigh_l')])
    def sash(s, y, rx, rz, h, col, tilt=.10, z0=.02, bones=None, det=WEAVE, rough=.8, metal=0): a = ring(40); s.put(Part([[np.sin(t)*(rx+.05*np.sin(5*t)), y+e*h+tilt*np.cos(t), np.cos(t)*rz+z0] for t in a for e in (-1.2, -.7, -.2, .3, .8, 1.2)], quads(41, 6, False), [[e*.2, t*2] for t in a for e in range(6)], col, rough, metal, 0, det), bones=bones or {'spine_01': .5, 'pelvis': .5})
def mirror(v): return np.asarray(v, float)*[-1, 1, 1]
def fine(name):
    from noise import fbm
    return lambda P, s=1., o=4, k=7: np.array([fbm(a*s, b*s, c*s, o, k) for a, b, c in P])
FB = fine(0)

# ------------------------------------------------------------------ water: she wears the drowned moon
def maelara():
    F = Lord('maelara', 1.98, {'clavicle': (.92, 1, 1), 'upperarm': (.86, 1, 1), 'lowerarm': 1.02, 'thigh': (1.02, 1, 1), 'calf': (1, 1.05, 1), 'foot': (1, 1.05, 1), 'hand': .96, 'neck': (1, 1, 1), 'head': (1, 1.06, 1)}); H = F.H; c = F.c; nk, hd, pv = H['neck_01'], H['head'], H['pelvis']; sh, el, wr, hp, kn, an, bl = [H[k+'_l'] for k in ('upperarm', 'lowerarm', 'hand', 'thigh', 'calf', 'foot', 'ball')]; rng = np.random.default_rng(11)
    navy, teal, sea, pearl, coral, gold = lin(16, 30, 66), lin(14, 92, 112), lin(40, 170, 178), lin(240, 236, 224), lin(255, 84, 72), lin(226, 172, 74); skin = lin(96, 58, 40)
    # the body
    flesh(F, dict(torso=.80, waist=.62, hip=.93, mus=.74, arm=.80, leg=.93, neck=.44, hand=.80, skip=('index', 'middle', 'ring', 'pinky', 'thumb'), pecs=0, abs=0)); F.fingers(.84); c('spine_03', A(.58, nk[1]-1.62, .70), A(.66, nk[1]-1.86, .84), .52, .54, .22); c('head', hd+A(0, .82, -.22), hd+A(0, 1.12, -.30), .98, .92, .3); c('head', hd+A(0, .10, .30), hd+A(0, -.22, .52), .60, .44, .35)
    v, f, n, w = F.grow(.048, 15000, (-8.4, -9.4, -2.6), (8.4, 13.4, 5.2)); F.top = hd[1]+2.05; col = skin*np.ones((len(v), 3)); col *= (.92+.16*ss(-.4, .8, n[:, 1]))[:, None]; F.skin(v, f, n, w, col, 18, .55)
    # the wrap over her chest and the hips under the skirt
    F.layer(); flesh(F, dict(torso=.80, waist=.62, hip=.93, mus=.74, arm=.80, leg=.93, neck=.44, hand=.80, skip=('index', 'middle', 'ring', 'pinky', 'thumb'), pecs=0, abs=0)); F.Q, F.qb = zip(*[(q, b) for q, b in zip(F.Q, F.qb) if b in ('pelvis', 'spine_01', 'spine_02', 'spine_03') or 'thigh' in b]); F.Q, F.qb = [list(q) for q in F.Q], list(F.qb); c('spine_03', A(.58, nk[1]-1.62, .70), A(.66, nk[1]-1.86, .84), .52, .54, .22)
    for q in F.Q: q[6] += .07; q[7] += .07
    top, bot = nk[1]-1.05, nk[1]-2.95
    Q0, B0 = [list(q) for q in F.Q], list(F.qb); F.cut(bot, top); F.wear(.05, 2600, (-3.2, bot-.3, -2.2), (3.2, top+.3, 2.6), lambda v, n: np.where(((v[:, 1]*1.6+v[:, 0]*.55) % 1.0 < .13)[:, None], navy, teal), folds=lambda v, n: .035*np.sin(v[:, 1]*9+v[:, 0]*3.2+np.sin(v[:, 0]*2)*1.4))
    F.Q, F.qb = Q0, B0; F.cut(pv[1]-1.6, pv[1]+1.25); F.wear(.055, 2400, (-3.2, pv[1]-2, -2.4), (3.2, pv[1]+1.6, 2.4), navy, folds=lambda v, n: .03*np.sin(v[:, 1]*8+v[:, 0]*2))
    # a sash, knotted, with a pearl the size of a fist in it
    a = ring(40); F.put(Part([[np.sin(t)*(1.34+.06*np.sin(5*t)), pv[1]+1.05+e*.30+.10*np.cos(t), np.cos(t)*1.18+.02] for t in a for e in (-1.2, -.7, -.2, .3, .8, 1.2)], quads(41, 6, False), [[e*.2, t*2] for t in a for e in range(6)], coral, .8, 0, 0, WEAVE), bones={'spine_01': .5, 'pelvis': .5})
    p = ball(A(.0, pv[1]+1.02, 1.30), .36, 14, 9, col=pearl, rough=.12); F.put(p, bones={'pelvis': .6, 'spine_01': .4}); F.put(tube([A(np.sin(t)*.42, pv[1]+1.02+np.cos(t)*.42, 1.24) for t in ring(20)], .07, 6, cap=False, col=gold, rough=.3, metal=.9, det=METAL), bones={'pelvis': .6, 'spine_01': .4})
    # the skirt: long panels, split at both sides, foam along the hem
    foam = lambda b0, b1: (lambda t, u: mix(mix(b0, b1, t), pearl, ss(.90, .93, np.array([t+.03*np.sin(u*7)]))[0]))
    for nm, x, z, d, L, wd, sd, cl_ in (('skf', 0, 1.22, A(0, -1, .10), 9.0, .92, A(1, 0, 0), (navy, teal)), ('skb', 0, -1.12, A(0, -1, -.16), 9.6, 1.05, A(1, 0, 0), (navy, sea)), ('sl', 1.42, .25, A(.17, -1, .04), 7.4, .80, A(.15, 0, 1), (teal, sea)), ('sr', -1.42, .25, A(-.17, -1, .04), 7.4, .80, A(-.15, 0, 1), (teal, sea))): F.strip(nm, 'pelvis', A(x, pv[1]+.80, z), d, L, lambda t, wd=wd: wd*(.72+.42*t), 6, 18, 'cloth', foam(*cl_), lambda t, u: 0, WEAVE, .11, sd, rough=.9)
    # wound round shins and forearms; rings
    F.band('calf_l', mix(kn, an, .30), mix(kn, an, .97), lambda q: .46-.14*q, 7, .34, pearl*.86); F.band('lowerarm_l', mix(el, wr, .42), mix(el, wr, .96), lambda q: .33-.05*q, 5, .26, teal); 
    for t, r in ((.30, .40), (.36, .39)): F.band('lowerarm_l', mix(el, wr, t), mix(el, wr, t+.02), r-.02, 1.05, .10, gold, METAL, .3, metal=.9, thick=.07)
    F.band('upperarm_l', mix(sh, el, .48), mix(sh, el, .52), .46, 1.05, .16, gold, METAL, .3, metal=.9, thick=.07); F.band('calf_l', mix(kn, an, .98), mix(kn, an, 1.0), .36, 1.05, .12, gold, METAL, .3, metal=.9, thick=.07)
    # a collar of shell
    for i, t in enumerate(np.linspace(-1.25, 1.25, 11)): d = A(np.sin(t), 0, np.cos(t)); b0 = A(0, nk[1]-.42, .10)+d*A(.95, 0, .74); F.put(F.shard(b0+A(0, -.18, 0), unit(d*.75+A(0, -.95, 0)), .62-.13*abs(t), .15, mix(pearl, sea, .15+.25*(i % 2)), 5, 0, WEAVE, d, .55, .4), bones={'spine_03': 1})
    # the mask: a pale moon, cracked, with two cuts to see through and a jaw of teeth
    F.layer(); m0 = hd+A(0, .56, .28); c('head', m0+A(0, .55, .06), m0+A(0, -.62, .32), .93, .58, .3, 1, 1.0, .98); c('head', m0+A(0, .30, .62), m0+A(0, -.18, .84), .20, .13, .3); c('head', m0+A(.10, .34, .90), m0+A(.66, .56, .44), .10, .09, .14); c('head', m0+A(.40, -.25, .60), m0+A(.30, -.60, .66), .22, .16, .2)
    c('head', m0+A(0, .42, -1.0), m0+A(0, -.9, -.8), 1.15, 1.0, .06, -1); 
    F.mask(m0, .030, 4200, pearl)
    # a crest of coral spines behind it
    for i in range(13): t = (i-6)*.225; L = 2.35-.42*abs(i-6)**.8*(1 if i % 2 == 0 else 1.25); d = unit(A(np.sin(t)*1.12, np.cos(t), -.42)); r0 = hd+A(np.sin(t)*.92, .86+np.cos(t)*.72, -.30); P = [r0+d*L*q+A(0, 0, -.30)*q*q+A(np.sin(t)*.25, 0, 0)*q*q for q in np.linspace(0, 1, 6)]; tt = np.linspace(0, 1, 6); p = tube(P, .125*(1-tt)**.7+.012, 6, col=(1, 1, 1), rough=.45); k = np.concatenate([np.repeat(tt, 7), [0, 1]]); p.c = np.array([mix(lin(150, 24, 40), coral*1.05, x) for x in k]); F.put(p, bones={'head': 1})
    F.put(tube([hd+A(np.sin(t)*1.02, .98+np.cos(t)*.86, -.20) for t in np.linspace(-1.9, 1.9, 22)], .10, 7, col=gold, rough=.3, metal=.9, det=METAL), bones={'head': 1})
    # hair: long braids that fall like water, bright at the ends
    for i in range(11):
        t = (i-5)/5; r0 = hd+A(np.sin(t*1.9)*.90, .95-.35*abs(t), -.30-.62*np.cos(t*1.5)); L = rng.uniform(6.2, 8.2)*(1-.18*abs(t)); d = unit(A(t*.42, -1, -.30-.12*(1-abs(t)))); P = [r0, r0+A(t*.35, -.25, -.40), r0+A(t*.55, -1.2, -.55), r0+d*L*.45, r0+d*L*.74, r0+d*L]; F.lock(f'br{i}', 'head', P, rng.uniform(.175, .215), 4, 15, 6, lambda q: mix(lin(20, 18, 34), sea*1.1, ss(.55, 1.0, np.array([q]))[0]))
    return F
NOF = ('index', 'middle', 'ring', 'pinky', 'thumb')
# ------------------------------------------------------------------ fire: a furnace that learned to walk
def ignarok():
    F = Lord('ignarok', 2.0, {'clavicle': (1.03, 1, 1), 'head': (1, 1.05, 1), 'calf': (1, 1.03, 1), 'foot': (1, 1.03, 1)}); H = F.H; c = F.c; nk, hd, pv = H['neck_01'], H['head'], H['pelvis']; sh, el, wr, hp, kn, an, bl = [H[k+'_l'] for k in ('upperarm', 'lowerarm', 'hand', 'thigh', 'calf', 'foot', 'ball')]; rng = np.random.default_rng(5)
    coal, iron, crim, ember, hot = lin(27, 23, 26), lin(74, 70, 76), lin(168, 24, 18), lin(255, 118, 18), lin(255, 196, 70); skin = lin(92, 60, 46); body = dict(torso=.98, waist=.76, hip=.84, mus=.98, arm=.95, leg=.90, neck=.54, hand=.92, skip=NOF)
    flesh(F, body); F.fingers(.95); c('head', hd+A(0, .82, -.22), hd+A(0, 1.12, -.30), .98, .92, .3); c('head', hd+A(0, .10, .30), hd+A(0, -.22, .52), .60, .44, .35)
    v, f, n, w = F.grow(.050, 15000, (-8.6, -9.4, -2.6), (8.6, 13.4, 5.2)); F.top = hd[1]+2.05; t = ss(4.3, 6.0, np.abs(v[:, 0]))[:, None]; col = skin*(1-t)+lin(28, 20, 20)*t; F.skin(v, f, n, w, col*(.92+.16*ss(-.4, .8, n[:, 1]))[:, None], 18, .55)
    # wide black trousers, still burning along the bottom
    F.layer(); c('pelvis', pv+A(.25, .55, .05), hp+A(.10, .10, .02), 1.10, 1.14, .5); c('thigh_l', hp+A(.12, -.1, .02), mix(hp, kn, .95)+A(.05, 0, .05), 1.12, 1.06, .5); c('calf_l', kn+A(.04, .2, .02), mix(kn, an, .66)+A(.02, 0, -.12), 1.06, 1.24, .4); low = mix(kn, an, .66)[1]; F.cut(low, pv[1]+1.10)
    def pleat(v, n): x, z = F.legx(v); a = np.arctan2(v[:, 0]-x, v[:, 2]-z); d = ss(pv[1]+.6, kn[1]+.5, v[:, 1]); return (.030+.085*d)*np.sin(a*8+np.sin(v[:, 1]*1.1)*1.2)*(np.abs(v[:, 0]) > .12)
    nz_ = lambda v: FB(v, 1.1); hem = lambda v: ss(low+1.15, low+.12, v[:, 1]+nz_(v)*1.5)
    F.wear(.058, 6200, (-4.4, low-.4, -2.6), (4.4, pv[1]+1.5, 2.8), lambda v, n: mix(coal, lin(40, 30, 32), .5)*(1-hem(v)[:, None])+ember*hem(v)[:, None], folds=pleat, emi=lambda v, n: np.clip(hem(v)-.25, 0, 1)*.95)
    F.sash(pv[1]+1.05, 1.30, 1.14, .34, crim); F.sash(pv[1]+1.05, 1.35, 1.19, .12, iron*1.2, det=METAL, rough=.4, metal=.85)
    p = ball(A(.62, pv[1]+.95, 1.12), .34, 9, 7, col=crim*.9, rough=.85, det=WEAVE); F.put(p, bones={'pelvis': .6, 'spine_01': .4})
    burnt = lambda b0: (lambda t, u: mix(b0*(1-.35*t), ember, ss(.80, .97, np.array([t+.05*np.sin(u*9)]))[0])); glow = lambda t, u: .9*ss(.88, 1.0, np.array([t+.05*np.sin(u*9)]))[0]
    for nm, x, z, d, L, wd in (('ta', .72, 1.05, A(.05, -1, .16), 6.4, .36), ('tb', .50, 1.10, A(-.10, -1, .12), 5.0, .32), ('tc', 0, -1.10, A(0, -1, -.20), 7.4, .80)): F.strip(nm, 'pelvis', A(x, pv[1]+.80, z), d, L, lambda t, wd=wd: wd*(1-.25*t+.10*np.sin(t*17)), 5, 16, 'cloth', burnt(crim), glow, WEAVE, .08)
    # straps, and a chain that was meant to hold him
    F.strap([A(1.75, 9.02, -.35), A(1.62, 8.98, .35), A(.85, 7.9, 1.2), A(-.15, 6.4, 1.25), A(-1.05, 4.9, 1.0)], .20, lin(52, 30, 22)); F.strap([A(1.75, 9.02, -.35), A(1.2, 8.0, -1.1), A(.1, 6.4, -1.3), A(-1.05, 4.9, -.9)], .20, lin(52, 30, 22))
    ax = unit(wr-el)*[-1, 1, 1]; o = mirror(el); x_ = unit(np.cross(ax, [0, 1, .1])); z_ = np.cross(ax, x_); from gear import link; nL = 26
    for i in range(nL): q = i/(nL-1); an_ = q*4.2*2*np.pi; r = .46-.10*q; e = x_*np.cos(an_)+z_*np.sin(an_); tg = unit(-x_*np.sin(an_)+z_*np.cos(an_)+ax*.16); F.put(link(o+ax*(.35+2.15*q)+e*r, tg, e if i % 2 else ax, .36, .25, .052, iron*.9, 0, 9, 5), bones={'lowerarm_r': 1})
    st = mirror(wr)+A(0, -.1, 0); F.strip('chain', 'lowerarm_r', st, A(-.15, -1, 0), 2.6, lambda t: .002, 4, 5, 'hair', lambda t, u: iron, det=0); ch = F.chains[-1]['b']
    for i in range(9): F.put(link(st+unit(A(-.15, -1, 0))*(.15+i*.28), unit(A(-.15, -1, 0)), A(1, 0, 0) if i % 2 else A(0, 0, 1), .36, .25, .052, iron*.9, 0, 9, 5), bones={F.bones[ch[min(3, int(i*4/9))]]: 1})
    # iron on one shoulder, in overlapping plates
    for k in range(3):
        cen = sh+A(.10+.34*k, .02-.26*k, -.02); R = .92-.05*k; G = [[cen+A(np.cos(a_)*np.sin(b_)*.98+.0, np.cos(b_), np.sin(a_)*np.sin(b_)*1.02)@np.array([[.80, -.60, 0], [.60, .80, 0], [0, 0, 1]])*R for b_ in np.linspace(.12 if k == 0 else .62, 1.30, 7)] for a_ in np.linspace(-1.75, 1.75, 15)]; F.plate(G, iron*(.92+.10*k), {'upperarm_l': .55, 'clavicle_l': .45} if k == 0 else {'upperarm_l': 1}, .08)
    for i, (a_, L) in enumerate(((-.7, .9), (0, 1.25), (.7, .9))): r0 = sh+A(.12, .80, np.sin(a_)*.62); P = [r0+unit(A(.42, 1, np.sin(a_)*.8))*L*q for q in np.linspace(0, 1, 5)]; F.put(tube(P, .17*(1-np.linspace(0, 1, 5))**.8+.012, 7, col=iron*1.3, rough=.35, metal=.9, det=METAL), bones={'upperarm_l': .55, 'clavicle_l': .45})
    for i, zz in enumerate((-.55, -.95, -.80)): F.strip(f'cape{i}', 'spine_03', A(2.0-.85*i, nk[1]-.55, zz), A(.22-.16*i, -1, -.20), 9.0-1.0*abs(i-1), lambda t, i=i: .62*(1+.35*t)*(1-.55*ss(.80, 1.0, np.array([t]))[0])+.07*np.sin(t*23+i), 6, 18, 'cloth', burnt(crim*.85), glow, WEAVE, .10)
    F.band('calf_l', mix(kn, an, .72), mix(kn, an, 1.0), lambda q: .38-.03*q, 4, .30, lin(60, 48, 44)); F.band('lowerarm_l', mix(el, wr, .30), mix(el, wr, .92), lambda q: .42-.09*q, 5, .32, lin(60, 48, 44), both=False)
    # the mask: a furnace door with a face
    F.layer(); m0 = hd+A(0, .56, .28); c('head', m0+A(0, .55, .02), m0+A(0, -.62, .30), .97, .66, .3); c('head', m0+A(.02, .40, .90), m0+A(.70, .78, .42), .15, .13, .13); c('head', m0+A(0, .30, .80), m0+A(0, -.12, .98), .15, .13, .2); c('head', m0+A(.42, -.18, .72), m0+A(.70, -.60, .36), .19, .20, .18); c('head', m0+A(.0, -.96, .62), m0+A(.34, -.86, .58), .22, .20, .15); c('head', m0+A(0, .95, .62), m0+A(0, 1.45, .20), .16, .12, .2); c('head', m0+A(0, .4, -1.0), m0+A(0, -.9, -.85), 1.12, 1.0, .06, -1); F.mask(m0, .030, 4600, iron*.62)
    for s in (-1, 1): P = [m0+A(s*x, y, z) for x, y, z in ((.40, -.86, .86), (.52, -.72, 1.12), (.56, -.36, 1.26), (.52, -.02, 1.22))]; F.put(tube(spline(P, 8), .115*(1-np.linspace(0, 1, 8))**.6+.014, 7, col=lin(196, 180, 150), rough=.3), bones={'head': 1})
    def horn(P, r, n=18, brk=0): P = spline(P, n); q = np.linspace(0, 1, n); rr = r*(1-q*(1-brk))**.75*(1+.07*np.sin(q*34)); p = tube(P, rr+.012, 9, col=(1, 1, 1), rough=.45); k = np.concatenate([np.repeat(q, 10), [0, 1]]); p.c = np.array([mix(iron*.55, lin(120, 104, 92), x) for x in k]); F.put(p, bones={'head': 1})
    horn([m0+A(.62, 1.02, .30), m0+A(1.25, 1.45, .35), m0+A(1.75, 2.25, .10), m0+A(1.65, 3.15, -.45), m0+A(1.25, 3.70, -.80)], .27); horn([m0+A(-.62, 1.02, .30), m0+A(-1.20, 1.42, .35), m0+A(-1.62, 2.02, .16)], .27, 12, .62)
    # hair: black at the root and alight at the end
    for i in range(15): t = (i-7)/7; b = i % 2; r0 = hd+A(np.sin(t*1.5)*.82, 1.02+.62*np.cos(t*1.5)-.25*b, -.42-.28*b); L = rng.uniform(2.5, 3.5)*(1-.25*abs(t))*(1-.12*b); d = unit(A(t*.75, .95-.55*b, -.95-.25*b)); P = [r0, r0+d*L*.30+A(0, .12, 0), r0+d*L*.65+A(0, .10, -.10), r0+d*L+A(0, .45, -.05)]; F.lock(f'h{i}', 'head', P, .26, 2, 9, 5, lambda q: mix(mix(coal, crim, ss(.10, .45, np.array([q]))[0]), mix(ember, hot, ss(.7, 1, np.array([q]))[0]), ss(.35, .72, np.array([q]))[0]), 0, 'hair', lambda q: .95*ss(.42, .75, np.array([q]))[0], lambda q: .26*(1-q)**.75*(1+.5*np.sin(q*3.1))+.01)
    return F

# ------------------------------------------------------------------ earth: the mountain that got up
def kragmoor():
    F = Lord('kragmoor', 2.5, {'clavicle': (1.32, 1, 1), 'upperarm': (1.30, 1.04, 1), 'lowerarm': 1.12, 'hand': 1.20, 'index': 1.25, 'middle': 1.25, 'ring': 1.25, 'pinky': 1.25, 'thumb': 1.25, 'thigh': (1.38, 1, 1), 'calf': (1, .90, 1), 'foot': (1, .90, 1), 'neck': (1, .97, 1), 'head': (1, .92, 1.15)}); H = F.H; c = F.c; nk, hd, pv = H['neck_01'], H['head'], H['pelvis']; sh, el, wr, hp, kn, an, bl = [H[k+'_l'] for k in ('upperarm', 'lowerarm', 'hand', 'thigh', 'calf', 'foot', 'ball')]; rng = np.random.default_rng(21)
    clay, stone, dark, ochre, moss, rope = lin(150, 92, 60), lin(150, 132, 112), lin(74, 66, 64), lin(206, 128, 44), lin(92, 116, 54), lin(178, 140, 84)
    flesh(F, dict(torso=1.42, waist=1.34, hip=1.20, mus=1.30, arm=1.42, leg=1.30, neck=.84, hand=1.25, skip=NOF)); F.fingers(1.30, 1.05, .80); c('spine_01', A(0, H['spine_01'][1]+.2, .35), A(0, H['spine_02'][1]+.3, .35), 1.35, 1.25, .5); c('head', hd+A(0, .80, -.20), hd+A(0, 1.02, -.28), 1.02, .96, .4); c('head', hd+A(0, .0, .30), hd+A(0, -.30, .50), .78, .62, .4); c('neck_01', nk+A(.3, .1, -.4), sh+A(-.5, .55, -.2), .80, .70, .5)
    v, f, n, w = F.grow(.056, 15000, (-10.4, -9.2, -3.4), (10.4, 13.6, 6.4)); F.top = hd[1]+1.95; F.skin(v, f, n, w, clay*(.90+.20*ss(-.4, .8, n[:, 1]))[:, None], 18, .7)
    # stones that have grown on him
    B = lambda p, r, b, sq=(1, 1, 1), n=15, both=True, k=None: [F.rock(np.asarray(p, float)*[g, 1, 1], r, {(q if g > 0 else q.replace('_l', '_r')): x for q, x in b.items()}, rng, (stone if k is None else k)*rng.uniform(.88, 1.12), sq, n) for g in ((1, -1) if both else (1,))]
    B(sh+A(.10, .72, -.05), 1.30, {'clavicle_l': .4, 'upperarm_l': .6}, (1.1, .78, 1.05), 18); B(sh+A(1.05, .10, .10), 1.02, {'upperarm_l': 1}, (.85, 1, 1)); B(sh+A(-.62, 1.18, -.45), .82, {'clavicle_l': .8, 'spine_03': .2}, k=dark*1.3); B(sh+A(.35, 1.62, -.35), .62, {'clavicle_l': .5, 'upperarm_l': .5}, (.8, 1.4, .8)); B(sh+A(.55, -.10, -.85), .78, {'upperarm_l': 1}, k=dark*1.3)
    ot = unit(A(.6, .4, -.7)); fa = unit(wr-el)
    for q, r, o in ((.18, .80, .62), (.50, .82, .60), (.80, .66, .50)): B(mix(el, wr, q)+ot*o, r, {'lowerarm_l': 1}, (1, 1, 1), 14); B(mix(el, wr, q+.06)+unit(np.cross(fa, ot))*o*.95, r*.72, {'lowerarm_l': 1}, (1, 1, 1), 12, k=dark*1.35)
    B(mix(wr, H['middle_01_l'], .75)+unit(A(.75, .5, .15))*.36, .46, {'hand_l': 1}, (1, .7, 1), 12)
    B(kn+A(.02, .05, .62), .72, {'calf_l': .6, 'thigh_l': .4}, (1, 1, .7)); B(mix(kn, an, .34)+A(.05, 0, .58), .66, {'calf_l': 1}, (1, 1.35, .62)); B(mix(kn, an, .68)+A(.10, 0, .48), .52, {'calf_l': 1}, (1, 1.25, .62), k=dark*1.35)
    for i in range(6): y = nk[1]+.15-1.05*i; F.put(F.shard(A(0, y, -1.75+.10*abs(i-2)), unit(A(0, .85, -.85)), 1.9-.22*abs(i-1.5), .62-.05*abs(i-2), mix(stone, dark, .25*(i % 2)), 5, 0, 0, A(1, 0, 0), .55, .95), bones={('spine_03' if i < 4 else 'spine_02' if i < 5 else 'spine_01'): 1})
    for i in range(5): F.put(F.shard(hd+A(0, 1.55-.10*(i-1)**2*.6, .35-.48*i), unit(A(0, 1, -.25-.12*i)), 1.05-.12*abs(i-1.4), .27, mix(stone, dark, .2*(i % 2)), 5, 0, 0, A(0, 0, 1), .55, .95), bones={'head': 1})
    # rope, hide and a disc cut with rings
    F.sash(pv[1]+1.02, 1.86, 1.62, .42, lin(84, 58, 40), .08, .12, det=FUR); a = np.linspace(0, 2*np.pi*3, 91); F.put(tube([A(np.sin(t)*1.93, pv[1]+.80+.42*t/(6*np.pi)+.05*np.cos(t), np.cos(t)*1.70+.12) for t in a], .12, 7, vs=1.6, col=rope, det=ROPE), bones={'pelvis': .6, 'spine_01': .4})
    R = np.array([0, .16, .22, .40, .46, .64, .70, .80, .80]); Z_ = np.array([.20, .20, .13, .13, .20, .20, .13, .13, -.10]); q = ring(28); F.put(Part([A(np.sin(t)*r, np.cos(t)*r, z)+A(0, pv[1]+.95, 1.72) for r, z in zip(R, Z_) for t in q], quads(9, 29, False), [[r*2, t] for r in R for t in q], [stone*(1.1 if z > .15 else .55) for z in Z_ for t in q], .9), bones={'pelvis': .6, 'spine_01': .4})
    for i, (x, z, d, L, wd, sd) in enumerate(((0, 1.62, A(0, -1, .10), 5.6, .82, A(1, 0, 0)), (1.35, 1.25, A(.14, -1, .10), 5.0, .70, A(1, 0, -.6)), (-1.35, 1.25, A(-.14, -1, .10), 5.0, .70, A(1, 0, .6)), (1.9, .1, A(.22, -1, 0), 4.8, .74, A(0, 0, 1)), (-1.9, .1, A(-.22, -1, 0), 4.8, .74, A(0, 0, 1)), (.85, -1.45, A(.05, -1, -.14), 5.6, .84, A(1, 0, 0)), (-.85, -1.45, A(-.05, -1, -.14), 5.6, .84, A(1, 0, 0)))): F.strip(f'kilt{i}', 'pelvis', A(x, pv[1]+.72, z+.10), d, L, lambda t, wd=wd: wd*(1+.18*t-.55*ss(.86, 1.0, np.array([t]))[0]), 4, 12, 'hide', lambda t, u: mix(lin(96, 62, 40), lin(60, 38, 26), t)*(1 if abs(u) < .9 else 1.35) if t < .84 else mix(ochre, lin(60, 38, 26), abs(u)*.4), lambda t, u: 0, LEATHER, .06, sd)
    F.band('upperarm_l', mix(sh, el, .72), mix(sh, el, .84), .72, 2, .22, rope, ROPE, .9, thick=.10); F.band('calf_l', mix(kn, an, .90), mix(kn, an, .98), .52, 2, .20, rope, ROPE, .9, thick=.10)
    # the mask, cut from the same mountain, and the beard under it
    F.layer(); m0 = hd+A(0, .56, .40); c('head', m0+A(.26, .74, .0), m0+A(.30, -.62, .20), .98, .84, .10); c('head', m0+A(.05, .46, 1.02), m0+A(.86, .70, .62), .30, .27, .06); c('head', m0+A(0, .30, 1.02), m0+A(0, -.26, 1.24), .19, .27, .06); c('head', m0+A(0, -.74, .80), m0+A(.46, -.70, .66), .44, .40, .08); c('head', m0+A(.76, -.10, .72), m0+A(.70, -.40, .70), .26, .24, .1); c('head', m0+A(.44, .13, 1.15), m0+A(.44, .13, .66), .21, .21, .05, -1); c('head', m0+A(0, 1.30, .55), m0+A(0, 1.75, .05), .34, .26, .1); c('head', m0+A(0, .5, -1.15), m0+A(0, -.9, -1.0), 1.35, 1.15, .06, -1); F.mask(m0, .042, 1200, lambda q, n: np.where((n[:, 1] > .35)[:, None], stone*.92, stone*.62), True)
    for i in range(7): t = (i-3)/3; r0 = m0+A(t*.90, -1.02+.18*abs(t), .66-.42*abs(t)); L = 2.9*(1-.42*abs(t)); d = unit(A(t*.22, -1, .16)); P = [r0, r0+d*L*.3+A(0, 0, .10), r0+d*L*.65, r0+d*L]; F.lock(f'beard{i}', 'head', P, .30-.05*abs(t), 3, 11, 6, lambda q: mix(lin(66, 44, 32), lin(120, 82, 52), q), HAIR, 'hair', None, lambda q: (.30-.05*abs(t))*(1-.25*q)*(1+.10*np.sin(q*24))); b = F.bones[F.chains[-1]['b'][2]]; F.rock(r0+d*L*.94, .30, {b: 1}, rng, stone, (1, 1.1, 1), 12)
    # and stones that never come down
    for i in range(6): cen = H['spine_02']+A(0, 0, 0); b = F.bones[F.bone(f'orb_{i}', 'spine_03', cen)]; F.rock(cen, (.50, .34, .62, .30, .44, .36)[i], {b: 1}, rng, (stone, dark*1.4)[i % 2], (1, .85, 1), 14); F.moves.append(dict(b=F.bi[b], t='orbit', c=F.bi['spine_02'], r=round((1.05, 1.25, 1.12, 1.32, 1.2, 1.1)[i], 3), h=(.10, .55, .85, .30, -.10, .62)[i], a=.07, s=.55, p=round(i*1.047, 3), w=.5))
    return F

# ------------------------------------------------------------------ air: nobody knows who is under there, or whether anybody is
def caelyx():
    F = Lord('caelyx', 1.95, {'clavicle': (.94, 1, 1), 'upperarm': (.90, 1, 1), 'calf': (1, 1.06, 1), 'foot': (1, 1.06, 1), 'head': (1, 1.06, 1)}); H = F.H; c = F.c; nk, hd, pv = H['neck_01'], H['head'], H['pelvis']; sh, el, wr, hp, kn, an, bl = [H[k+'_l'] for k in ('upperarm', 'lowerarm', 'hand', 'thigh', 'calf', 'foot', 'ball')]; rng = np.random.default_rng(31)
    linen, cream, sky, pale, saff, slate = lin(196, 200, 214), lin(208, 196, 172), lin(52, 116, 190), lin(120, 172, 214), lin(236, 156, 34), lin(44, 50, 84); storm, dusk = lin(52, 58, 104), lin(34, 36, 70)
    flesh(F, dict(torso=.80, waist=.66, hip=.80, mus=.70, arm=.76, leg=.86, neck=.42, hand=.84, pecs=0, abs=0, skip=NOF)); F.fingers(.90); c('head', hd+A(0, .82, -.22), hd+A(0, 1.12, -.30), .94, .88, .3); c('head', hd+A(0, .10, .30), hd+A(0, -.22, .52), .56, .42, .35)
    v, f, n, w = F.grow(.050, 9000, (-8.4, -9.4, -2.6), (8.4, 13.4, 5.2)); F.top = hd[1]+2.05; F.skin(v, f, n, w, lin(126, 92, 74)*(.92+.16*ss(-.4, .8, n[:, 1]))[:, None], 18, .6)
    # loose trousers, tied at the shin
    F.layer(); c('pelvis', pv+A(.25, .55, .05), hp+A(.06, .10, .02), .98, 1.0, .5); c('thigh_l', hp+A(.10, -.1, .02), kn+A(.04, .3, .05), 1.0, .92, .5); c('calf_l', kn+A(.03, .1, 0), mix(kn, an, .42)+A(.04, 0, -.10), .92, .96, .4); c('calf_l', mix(kn, an, .42)+A(.04, 0, -.10), mix(kn, an, .66), .90, .42, .3); F.cut(mix(kn, an, .70)[1], pv[1]+1.1)
    fold = lambda k, a_: (lambda v, n: a_*np.sin(v[:, 1]*k+v[:, 0]*2.4+np.sin(v[:, 2]*2.2+v[:, 1])*1.5)); F.wear(.056, 4600, (-4.2, mix(kn, an, .74)[1], -2.4), (4.2, pv[1]+1.5, 2.6), slate, folds=fold(4.2, .045)); F.band('calf_l', mix(kn, an, .60), mix(kn, an, 1.0), lambda q: .42-.10*q, 6, .30, linen)
    # a tunic, crossed over, and sleeves that catch the wind
    F.layer(); flesh(F, dict(torso=.86, waist=.74, hip=.92, mus=.76, arm=.80, leg=.9, neck=.44, pecs=0, abs=0, skip=NOF)); keep = [(q, b) for q, b in zip(F.Q, F.qb) if b in ('pelvis', 'spine_01', 'spine_02', 'spine_03') or 'clavicle' in b]; F.Q, F.qb = [list(q) for q, b in keep], [b for q, b in keep]
    for q in F.Q: q[6] += .10; q[7] += .10
    c('upperarm_l', sh+A(-.1, .05, 0), el, .60, .62, .35); c('lowerarm_l', el, mix(el, wr, .58), .62, .98, .3); c('lowerarm_l', mix(el, wr, .62), mix(el, wr, 1.0), .72, 1.0, .08, -1); F.cut(pv[1]-.35, nk[1]-.35)
    def tun(v, n): d = (v[:, 0]*.62+(v[:, 1]-7.3)*.62); e = (np.abs(d) < .16)&(v[:, 2] > 0)&(v[:, 1] > 4.6)&(np.abs(v[:, 0]) < 2.4); s_ = ss(5.35, 5.75, np.abs(v[:, 0])); c_ = storm*(1-s_[:, None])+sky*s_[:, None]; c_[e] = saff; return c_
    F.wear(.052, 8200, (-7.6, pv[1]-.8, -2.6), (7.6, nk[1]+.2, 4.2), tun, folds=fold(5.5, .040))
    F.sash(pv[1]+1.12, 1.20, 1.08, .30, saff)
    ends = lambda b0, b1: (lambda t, u: mix(b0, b1, ss(.35, 1.0, np.array([t]))[0]) if abs(u) < .9 else mix(b1, linen, .3))
    for nm, x, z, d, L, wd, sd in (('tf', .0, 1.12, A(0, -1, .10), 6.8, .74, A(1, 0, 0)), ('tb', 0, -1.05, A(0, -1, -.16), 7.6, .86, A(1, 0, 0)), ('tl', 1.15, .1, A(.16, -1, 0), 6.2, .62, A(0, 0, 1)), ('tr', -1.15, .1, A(-.16, -1, 0), 6.2, .62, A(0, 0, 1))): F.strip(nm, 'pelvis', A(x, pv[1]+.85, z), d, L, lambda t, wd=wd: wd*(1+.25*t)*(1-.75*ss(.82, 1.0, np.array([t]))[0]), 5, 15, 'cloth', ends(storm, pale), lambda t, u: 0, WEAVE, .10, sd)
    # hood
    F.layer(); c('head', hd+A(0, .92, -.30), hd+A(0, 1.18, -.42), 1.30, 1.20, .35); c('head', hd+A(0, 1.55, -.85), hd+A(0, 1.55, -2.9), .74, .06, .6); c('head', hd+A(.52, -.30, -.25), hd+A(.40, .4, -.2), .86, .90, .4); c('neck_01', nk+A(.0, .30, .05), nk+A(.55, .05, .0), .98, .92, .5); c('spine_03', nk+A(.4, -.55, .10), nk+A(1.25, -.62, 0), .92, .72, .5); c('head', hd+A(0, .85, 1.9), hd+A(0, .10, 1.95), 1.42, 1.25, .10, -1); F.cut(nk[1]-1.05); F.wear(.048, 4200, (-2.9, nk[1]-1.2, -4.0), (2.9, hd[1]+2.9, 2.4), lambda v, n: np.where(((v[:, 2]-(hd[2]+.55)+.10*np.abs(v[:, 1]-hd[1]-.6)) > 0)[:, None]&(v[:, 1] > nk[1]+.4)[:, None], sky, storm*.92), folds=fold(3.6, .040), tau=.3)
    # the mask: cloth pulled tight over nothing
    F.layer(); m0 = hd+A(0, .52, .26); c('head', m0+A(0, .52, .06), m0+A(0, -.62, .28), .90, .60, .3); c('head', m0+A(0, .20, .74), m0+A(0, -.12, .80), .18, .15, .35); c('head', m0+A(0, .42, -1.0), m0+A(0, -.9, -.85), 1.12, 1.0, .06, -1); F.mask(m0, .030, 3000, cream*1.05)
    # feathers over the shoulders, streamers from the neck
    k_ = 0
    for row, (L, y, wd, nF) in enumerate(((4.9, -.62, .46, 9), (3.4, -.42, .42, 8))):
        for i in range(nF): t = (i/(nF-1)-.5)*2; an_ = t*2.05; st = A(np.sin(an_)*(1.62+.30*row*0), nk[1]+y-.10*abs(t), -np.cos(an_)*.80-.12+.10*row*0); d = unit(A(np.sin(an_)*.42, -1, -np.cos(an_)*.40)); F.strip(f'fe{k_}', 'spine_03', st+d*.0+A(0, .06*row, 0), d, L*(1-.16*abs(t)), lambda q, wd=wd: wd*(.75+.45*np.sin(min(1, q*1.15)*2.6))*(1-ss(.72, 1.0, np.array([q]))[0]*.92), 3, 11, 'cloth', (lambda q, u: mix(storm, linen if abs(u) > .45 else pale, ss(.45, .95, np.array([q]))[0])) if row else (lambda q, u: mix(dusk, pale if abs(u) > .45 else sky, ss(.35, .95, np.array([q]))[0])), lambda t, u: 0, 0, .05, A(np.cos(an_), 0, np.sin(an_))); k_ += 1
    for i, (x, L, wd, cc) in enumerate(((-.42, 13.5, .30, saff), (.40, 12.0, .27, sky), (-.10, 10.5, .24, linen))): F.strip(f'sc{i}', 'spine_03', A(x, nk[1]+.05, -1.05), A(x*.25, -.85, -.62), L, lambda t, wd=wd: wd*(1+.25*np.sin(t*7))*(1-.8*ss(.92, 1.0, np.array([t]))[0]), 8, 24, 'cloth', lambda t, u, cc=cc: mix(cc, linen, .25*t), lambda t, u: 0, WEAVE, .10)
    F.put(tube([A(np.sin(t)*1.04, nk[1]+.02+.10*np.cos(t), np.cos(t)*.98-.02) for t in ring(30)], .24, 8, cap=False, vs=2, col=saff, rough=.9, det=WEAVE), bones={'spine_03': .5, 'neck_01': .5})
    # the wheel on his back that the wind turns
    cw = A(0, nk[1]-1.9, -1.95); b = F.bones[F.bone('wheel', 'spine_03', cw)]; F.moves.append(dict(b=F.bi[b], t='spin', ax=[0, 0, 1], s=1.6, p=0)); R = 2.75; F.put(tube([cw+A(np.sin(t)*R, np.cos(t)*R, 0) for t in ring(44)], .085, 6, cap=False, col=saff*.8, rough=.4, metal=.8, det=METAL), bones={b: 1}); F.put(tube([cw+A(0, 0, .30), cw+A(0, 0, -.42)], .24, 9, col=saff*.8, rough=.4, metal=.8, det=METAL), bones={b: 1}); F.put(tube([cw+A(0, 0, .2), A(0, cw[1], -.5)], .13, 6, col=slate, rough=.6), bones={'spine_03': 1})
    for i in range(8):
        a0 = i*np.pi/4; e = lambda a_, r, z=0: cw+A(np.sin(a_)*r, np.cos(a_)*r, z); F.put(tube([e(a0, .15), e(a0, R)], .055, 5, col=lin(120, 84, 50), rough=.7), bones={b: 1}); V, U, C_ = [], [], []
        for q in np.linspace(0, 1, 7):
            for g in np.linspace(0, 1, 5): r = .45+(R-.55)*q; V.append(e(a0+g*.62*(1-.18*q), r*(1-.10*np.sin(g*3.1)), -.30*np.sin(g*3.1)*q-.10*g)); U.append([r, g*2]); C_.append(mix(linen if i % 2 else pale, sky, ss(.72, .80, np.array([q]))[0]))
        F.put(Part(V, quads(7, 5, False), U, C_, .85, 0, 0, WEAVE), bones={b: 1})
    return F

def lathe(F, c, ax, prof, n, col, bones, fw=(0, 1, .01), rough=.5, metal=0, det=0, emi=0, both=True):   # a turned shape: (how far along, how wide)
    ax = unit(ax); x = unit(np.cross(ax, fw)); z = np.cross(ax, x); a = ring(n); V = np.array([np.asarray(c, float)+ax*h+(x*np.cos(t)+z*np.sin(t))*r for h, r in prof for t in a]); C_ = np.array([col(i/(len(prof)-1)) if callable(col) else col for i in range(len(prof)) for t in a]); f = quads(len(prof), n+1, False); q = Part(V, f, np.array([[t*.5, h] for h, r in prof for t in a]), C_, rough, metal, emi, det); F.put(q, bones=bones); return q
def spark(F, c, r, col, bones, emi=1.0, n=12): p = ball(np.asarray(c, float), r, n, max(5, n*2//3), col=col, rough=.4); p.p[:, 2] = emi; p.noao = 1; F.put(p, bones=bones); return p
# ------------------------------------------------------------------ lightning: something has to hold it in
def keraunox():
    F = Lord('keraunox', 2.42, {'clavicle': (1.06, 1, 1), 'upperarm': (1.02, 1.05, 1), 'lowerarm': 1.18, 'hand': 1.22, 'index': 1.75, 'middle': 1.8, 'ring': 1.6, 'pinky': 1.7, 'thumb': 1.55, 'calf': (1, 1.12, 1), 'foot': (1, 1.14, 1), 'neck': (1, 1.02, 1), 'head': (1, 1.06, 1.25)}); H = F.H; c = F.c; nk, hd, pv = H['neck_01'], H['head'], H['pelvis']; sh, el, wr, hp, kn, an, bl = [H[k+'_l'] for k in ('upperarm', 'lowerarm', 'hand', 'thigh', 'calf', 'foot', 'ball')]; rng = np.random.default_rng(41)
    ink, vio, copper, cer, bolt = lin(20, 17, 38), lin(64, 46, 112), lin(204, 118, 62), lin(226, 226, 220), lin(150, 220, 255)
    flesh(F, dict(torso=.90, waist=.50, hip=.80, mus=.74, arm=.66, leg=.76, neck=.36, hand=.90, claw=2.7, skip=('ring',), pecs=0, abs=0)); core = A(0, nk[1]-2.35, .30)
    c('spine_03', core+A(0, 0, 1.4), core+A(0, 0, .15), 1.22, .98, .14, -1)
    c('head', hd+A(0, .10, .05), hd+A(0, .72, .20), .46, .44, .3); c('head', hd+A(0, .22, .45), hd+A(0, -.25, .72), .30, .14, .25); c('head', hd+A(.20, .85, .10), hd+A(1.02, 2.05, .25), .32, .27, .3); c('head', hd+A(1.02, 2.05, .25), hd+A(1.08, 3.05, .55), .27, .20, .2); c('head', hd+A(1.08, 3.05, .55), hd+A(.52, 3.95, .95), .20, .09, .2)
    c('head', hd+A(1.05, 2.4, .15), hd+A(1.65, 3.0, -.5), .16, .02, .15); c('head', hd+A(.62, 1.4, .1), hd+A(1.35, 1.65, -.75), .17, .02, .15); c('head', hd+A(1.06, 2.75, .45), hd+A(.62, 2.72, .62), .12, .03, .1); c('head', hd+A(.95, 2.10, .35), hd+A(.50, 2.05, .52), .12, .03, .1)
    c('clavicle_l', sh+A(-.5, .35, -.1), sh+A(.35, .75, -.15), .55, .46, .3); c('lowerarm_l', mix(el, wr, .15), mix(el, wr, .05)+A(.35, .75, -1.55), .27, .02, .2); c('calf_l', mix(kn, an, .22)+A(0, 0, -.1), mix(kn, an, .02)+A(.1, .5, -1.6), .28, .02, .22); c('foot_l', an+A(0, 0, -.2), an+A(.1, .9, -1.5), .22, .02, .2); c('calf_l', kn+A(0, .1, .25), kn+A(.05, .9, .85), .24, .02, .2)
    v, f, n, w = F.grow(.050, 15500, (-9.8, -10.6, -3.8), (9.8, 15.2, 5.4)); F.top = hd[1]+2.6; y = v[:, 1]; t = np.clip(ss(4.2, 7.6, np.abs(v[:, 0]))+ss(-3.0, -8.4, y)+ss(hd[1]+1.2, hd[1]+3.2, y), 0, 1)[:, None]; col = ink*(1-t)+vio*t; col *= (.85+.30*ss(-.4, .8, n[:, 1]))[:, None]; F.skin(v, f, n, w, col, 17)
    # the cage, and what's in it
    spark(F, core+A(0, 0, .42), .56, bolt, {'spine_03': 1}, 1.0, 16)
    for i in range(6): yy = core[1]+1.02-.42*i; r = 1.16-.10*abs(i-2)-.05*i; P = [A(np.sin(q)*r, yy-.16*np.cos(q), .02+np.cos(q)*(1.30-.10*abs(i-2.5))) for q in np.linspace(-1.75, 1.75, 17)]; F.put(tube(P, .085, 6, col=copper, rough=.35, metal=.85, det=METAL), bones={'spine_03' if i < 5 else 'spine_02': 1})
    F.put(tube([core+A(0, 1.25, 1.30), core+A(0, 0, 1.42), core+A(0, -1.35, 1.12)], .11, 7, col=copper*.9, rough=.35, metal=.85, det=METAL), bones={'spine_03': 1})
    # insulators, the kind that hold up power lines, grown out of the bone
    def stack(p, d, k, r, bones, sgs=(1, -1)):
        for g in sgs:
            pr = [(0, r*.42)]; h = 0
            for i in range(k): pr += [(h+.02, r*.45), (h+.06, r*1.0), (h+.15, r*(.94-.06*i)), (h+.20, r*.45)]; h += .34*r/.5; 
            pr += [(h+.05, r*.34), (h+.34, r*.26), (h+.42, .0)]
            b = {(q if g > 0 else q.replace('_l', '_r')): x for q, x in bones.items()}; lathe(F, np.asarray(p)*[g, 1, 1], np.asarray(d, float)*[g, 1, 1], pr[:-3], 14, cer, b, rough=.12); lathe(F, np.asarray(p)*[g, 1, 1], np.asarray(d, float)*[g, 1, 1], pr[-3:], 10, copper, b, rough=.3, metal=.85, det=METAL)
    stack(sh+A(-.12, .70, -.12), A(.38, 1, -.15), 4, .62, {'clavicle_l': .6, 'upperarm_l': .4}); stack(sh+A(.75, .28, -.12), A(1, .72, -.1), 2, .46, {'upperarm_l': 1})
    for i in range(4): stack(A(0, nk[1]-.55-1.15*i, -.98+.06*i), A(0, .62, -1), 3 if i < 3 else 2, .50-.05*i, {('spine_03' if i < 3 else 'spine_02'): 1}, (1,))
    for s in (-1, 1):
        spark(F, hd+A(s*.50, 4.0, .98), .20, bolt, {'head': 1}, 1.0, 9)
        for x, yy, z, r in ((.17, .66, .60, .085), (.27, .40, .62, .065), (.13, .22, .74, .050)): spark(F, hd+A(s*x, yy, z), r, bolt, {'head': 1}, 1.0, 8)
    for i in range(9): t = (i-4)/4; r0 = hd+A(np.sin(t*1.7)*.42, .55-.25*abs(t), -.28); d = unit(A(t*.55, -.75, -.62)); L = rng.uniform(5.2, 7.4); P = [r0, r0+A(t*.4, .10, -.5), r0+d*L*.4, r0+d*L*.75, r0+d*L]; F.lock(f'wire{i}', 'head', P, .105, 4, 15, 6, lambda q: mix(copper, ink, .35+.3*np.sin(q*30)) if q < .93 else bolt, 0, 'hair', lambda q: 1.0 if q > .93 else 0, lambda q: .10+(.07 if q > .93 else 0))
    F.tail('tail', 'pelvis', [pv+A(0, .1, -.6), pv+A(0, -1.6, -2.2), pv+A(0, -4.4, -3.6), pv+A(0, -6.2, -6.2), pv+A(0, -5.6, -9.4), pv+A(0, -3.4, -11.6)], lambda t: (.46*(1-t)**.8+.09)*(1+.10*np.sin(t*60)*(1-t)), 7, 30, 8, lambda t: mix(ink, vio, t) if t < .94 else bolt, 17, emi=lambda t: 1.0 if t > .955 else 0)
    for s in ('l', 'r'): F.put(tube([H['lowerarm_'+s]*(1-q)+H['hand_'+s]*q for q in (.55, .60)], .42, 10, col=copper, rough=.3, metal=.85, det=METAL), bones={'lowerarm_'+s: 1}); F.put(tube([H['lowerarm_'+s]*(1-q)+H['hand_'+s]*q for q in (.72, .77)], .38, 10, col=copper, rough=.3, metal=.85, det=METAL), bones={'lowerarm_'+s: 1})
    return F

# ------------------------------------------------------------------ molten rock: a volcano with legs
def vulkhar():
    F = Lord('vulkhar', 2.45, {'clavicle': (1.55, 1, 1), 'upperarm': (1.30, 1.12, 1), 'lowerarm': 1.28, 'hand': 1.35, 'index': 1.6, 'middle': 1.6, 'ring': 1.6, 'pinky': 1.4, 'thumb': 1.6, 'thigh': (1.55, .9, 1), 'calf': (1.1, .74, 1), 'foot': (1, .74, 1), 'neck': (1, .90, 1.8), 'head': (1, .45, 3.0)}); H = F.H; c = F.c; nk, hd, pv = H['neck_01'], H['head'], H['pelvis']; sh, el, wr, hp, kn, an, bl = [H[k+'_l'] for k in ('upperarm', 'lowerarm', 'hand', 'thigh', 'calf', 'foot', 'ball')]; rng = np.random.default_rng(51); F.bone('jaw', 'head', hd+A(0, -.10, .05))
    bas, ash, slag, hot, bone = lin(40, 34, 36), lin(96, 84, 82), lin(64, 52, 52), lin(255, 150, 40), lin(206, 188, 156)
    flesh(F, dict(torso=1.62, waist=1.62, hip=1.45, mus=1.36, arm=1.52, leg=1.52, neck=1.2, hand=1.75, claw=1.9, skip=('pinky',), abs=0)); c('spine_01', A(0, H['spine_01'][1]+.3, .45), A(0, H['spine_02'][1]+.4, .4), 1.75, 1.7, .5)
    dome = A(0, nk[1]-1.35, -1.55); c('spine_03', dome+A(0, .4, 0), dome+A(0, -1.9, .1), 2.75, 2.5, .7); c('spine_03', dome+A(1.3, .2, .3), dome+A(1.7, -1.2, .4), 1.7, 1.5, .6)
    V_ = [(A(0, 1.7, -.35), A(0, 1, -.35), 1.15, 1.75), (A(1.55, 1.15, -.25), A(.55, 1, -.35), .82, 1.25), (A(.85, .35, -1.75), A(.30, .75, -1), .85, 1.25), (A(2.35, -.35, -.35), A(1, .75, -.45), .62, .95)]
    for p_, d, r, L in V_: q = dome+p_; d = unit(d); c('spine_03', q-d*.5, q+d*L, r*1.25, r*.72, .35)
    for p_, d, r, L in V_: q = dome+p_; d = unit(d); c('spine_03', q+d*(L*.35), q+d*(L+.9), r*.34, r*.56, .10, -1)
    # a head sunk between the shoulders, nearly all of it mouth
    c('head', hd+A(0, .42, -.4), hd+A(0, .40, .55), .95, .78, .4, 1, 1.25, 1); c('head', hd+A(.30, .60, .75), hd+A(1.0, .95, .10), .30, .26, .2); c('head', hd+A(.55, .10, .55), hd+A(.62, .02, .95), .32, .24, .25); c('head', hd+A(0, .20, .95), hd+A(0, .12, 1.25), .36, .24, .25, 1, 1.5, 1); c('head', hd+A(0, -.24, .35), hd+A(0, -.26, 1.9), .20, .26, .08, -1, 3.2, 1); c('head', hd+A(.52, .47, 1.00), hd+A(.62, .50, .8), .17, .17, .1, -1)
    c('jaw', hd+A(0, -.72, -.1), hd+A(0, -.80, .95), .52, .40, .25, 1, 2.0, 1); c('jaw', hd+A(.80, -.50, .10), hd+A(.70, -.62, 1.05), .30, .24, .2)
    v, f, n, w = F.grow(.060, 17000, (-12.2, -8.6, -5.8), (12.2, 13.2, 7.0)); F.top = nk[1]+1.1; y = v[:, 1]; up = ss(.1, .8, n[:, 1])[:, None]; col = bas*(1-.6*up)+ash*.6*up; mouth_ = ((np.abs(v[:, 0]) < 1.6)*ss(hd[2]+.2, hd[2]+.6, v[:, 2])*(np.abs(y-(hd[1]-.25)) < .20))[:, None]; col = col*(1-mouth_)+lin(120, 26, 8)*mouth_; F.skin(v, f, n, w, col, 17)
    for p_, d, r, L in V_:
        for g in ((1, -1) if p_[0] else (1,)): q = (dome+p_)*[g, 1, 1]; d_ = unit(d)*[g, 1, 1]; x = unit(np.cross(d_, [.1, 0, 1])); z = np.cross(d_, x); m_ = q+d_*(L*.55); a = ring(14); p = Part([m_+d_*.10]+[m_+(x*np.cos(t)+z*np.sin(t))*r*.44 for t in a], [[0, i+1, i+2] for i in range(14)], None, hot, .5, 0, 1.0, 0); p.noao = 1; F.put(p, bones={'spine_03': 1})
    spark(F, hd+A(0, -.30, .30), .62, lin(255, 120, 20), {'head': .5, 'jaw': .5}, 1.0, 12)
    for s in (-1, 1):
        spark(F, hd+A(s*.56, .48, .96), .115, lin(255, 214, 120), {'head': 1}, 1.0, 8)
        for i, (x, z, L) in enumerate(((.16, 1.32, .34), (.42, 1.26, .42), (.70, 1.08, .36), (.92, .78, .30))): r0 = hd+A(s*x, .02, z); fang(F, r0, r0+A(0, -L, .05), .10, 'head', col=(206, 188, 156), root_col=(90, 60, 50)); r1 = hd+A(s*(x*.92+.06), -.56, z-.02); fang(F, r1, r1+A(0, L*1.15, .06), .11, 'jaw', col=(206, 188, 156), root_col=(90, 60, 50))
        P = [hd+A(s*x, y_, z) for x, y_, z in ((.92, -.62, .80), (1.30, -.50, 1.40), (1.25, .05, 1.85), (.95, .55, 1.95))]; F.put(tube(spline(P, 9), .20*(1-np.linspace(0, 1, 9))**.6+.015, 8, col=bone, rough=.4), bones={'jaw': 1})
    # slabs of cooled crust
    B = lambda p, r, b, sq=(1, 1, 1), n=15, k=slag: [F.rock(np.asarray(p, float)*[g, 1, 1], r, {(q if g > 0 else q.replace('_l', '_r')): x for q, x in b.items()}, rng, k*rng.uniform(.85, 1.15), sq, n) for g in (1, -1)]
    B(sh+A(.45, .85, .05), 1.35, {'upperarm_l': .7, 'clavicle_l': .3}, (1.15, .70, 1.1), 18); B(sh+A(1.25, .15, .25), .95, {'upperarm_l': 1}, (.8, 1, 1)); B(mix(el, wr, .30)+A(.62, .40, -.35), .95, {'lowerarm_l': 1}, (.8, 1.1, 1.1)); B(mix(el, wr, .72)+A(.62, .34, -.10), .80, {'lowerarm_l': 1}, (.75, 1, 1.1)); B(kn+A(.1, .0, .82), .75, {'calf_l': .6, 'thigh_l': .4}, (1, 1, .65)); B(mix(wr, H['middle_01_l'], .6)+unit(A(.75, .6, .1))*.52, .58, {'hand_l': 1}, (1.1, .65, 1.1), 12)
    for i in range(3): B(dome+A(1.2+.55*i, -1.6-.25*i, -1.9+.55*i), .85, {'spine_03': 1}, (1.1, 1, .6))
    return F

# ------------------------------------------------------------------ gravity: everything falls toward him, his own head too
def oblivraan():
    F = Lord('oblivraan', 2.55, {'clavicle': (1.08, 1, 1), 'upperarm': (1.0, 1.10, 1), 'lowerarm': 1.18, 'hand': 1.20, 'index': 1.8, 'middle': 1.85, 'ring': 1.75, 'pinky': 1.7, 'thumb': 1.5, 'calf': (.7, 1.0, 1), 'foot': (.6, 1.0, 1), 'neck': (1, 1.0, 1), 'head': (1, 1.05, 1)}); H = F.H; c = F.c; nk, hd, pv = H['neck_01'], H['head'], H['pelvis']; sh, el, wr, hp, kn, an, bl = [H[k+'_l'] for k in ('upperarm', 'lowerarm', 'hand', 'thigh', 'calf', 'foot', 'ball')]; rng = np.random.default_rng(61)
    marb, shade_, gold, void_, moon, vio = lin(196, 190, 206), lin(112, 104, 138), lin(226, 170, 70), lin(16, 12, 30), lin(178, 174, 182), lin(190, 110, 255)
    robe, trim_ = lin(26, 22, 32), lin(232, 176, 74); flesh(F, dict(torso=.92, waist=.56, hip=.46, mus=.66, arm=.60, leg=.56, neck=.34, hand=.86, claw=2.0, pecs=1, abs=0)); keep_ = [(q, b) for q, b in zip(F.Q, F.qb) if not any(k in b for k in ('thigh', 'calf', 'foot', 'ball'))]; F.Q, F.qb = [q for q, b in keep_], [b for q, b in keep_]
    v, f, n, w = F.grow(.052, 11000, (-9.8, -2.0, -3.0), (9.8, 12.0, 5.2)); F.top = hd[1]+2.5; t = np.clip(ss(5.2, 8.0, np.abs(v[:, 0])), 0, 1)[:, None]; F.skin(v, f, n, w, (marb*(1-t)+void_*2.2*t)*(.86+.22*ss(-.4, .8, n[:, 1]))[:, None], 17); F.v = np.vstack([F.v, [[0, -8.5, 0]]])
    # a robe with nobody standing in it: it hangs from the waist and never touches the ground
    F.layer(); c('spine_03', A(.55, nk[1]-1.0, .05), A(1.65, nk[1]-.85, -.05), 1.04, .98, .5); c('spine_03', A(.35, nk[1]-1.3, .05), A(.30, nk[1]-3.4, .10), 1.18, .94, .5); c('spine_02', A(.28, nk[1]-3.4, .10), pv+A(.35, .4, .05), .94, 1.06, .5); c('upperarm_l', sh+A(-.2, .1, 0), mix(sh, el, .55), .86, .74, .4); c('spine_03', A(.72, nk[1]-1.9, 0), A(.55, nk[1]-3.6, .05), 1.12, 1.0, .5); c('neck_01', nk+A(0, 1.2, .95), nk+A(0, -2.6, 1.75), .60, .20, .15, -1); F.cut(pv[1]-.4, nk[1]+.30)
    F.wear(.054, 7000, (-4.4, pv[1]-.6, -3.0), (4.4, nk[1]+.8, 3.0), robe, folds=lambda v, n: .035*np.sin(v[:, 1]*3.4+v[:, 0]*2.2+np.sin(v[:, 2]*2)*1.4))
    q = F.parts[-1]; F.ri = RI(trimesh.Trimesh(q.v, q.f, process=False))
    for s in (-1, 1): F.strap([A(s*1.35, nk[1]-.45, .35), A(s*.80, nk[1]-1.3, 1.1), A(s*.62, nk[1]-3.0, 1.1), A(s*.70, pv[1]+.6, 1.1)], .13, trim_, det=METAL, rough=.3, lift=.15); F.band('upperarm_l', mix(sh, el, .52), mix(sh, el, .56), .80, 1.05, .26, trim_, METAL, .3, metal=.85, thick=.07, both=False) if s > 0 else F.band('upperarm_r', mirror(mix(sh, el, .52)), mirror(mix(sh, el, .56)), .80, 1.05, .26, trim_, METAL, .3, metal=.85, thick=.07, both=False)
    P, bs = F.tail('robe', 'pelvis', [pv+A(0, .7, .05), pv+A(0, -1.0, .05), pv+A(0, -3.4, 0), pv+A(0, -6.0, -.25), pv+A(0, -8.4, -.9), pv+A(0, -10.2, -2.2)], lambda t: (1.10+.62*np.sin(min(1, t*1.7)*1.57))*(1-ss(.42, 1.0, np.array([t]))[0]*.965), 6, 34, 34, lambda t: mix(robe, robe*1.8, t), WEAVE, 'tail', None, None, .9); q = F.parts[-1]; m_, k_ = 34, 35; V = q.v[:m_*k_].reshape(m_, k_, 3); cen = V[:, :-1].mean(1); a_ = np.linspace(0, 2*np.pi, k_); V = cen[:, None]+(V-cen[:, None])*(1+(.02+.10*np.linspace(0, 1, m_)[:, None])*np.sin(a_*9)[None])[..., None]; q.v[:m_*k_] = V.reshape(-1, 3)
    F.sash(pv[1]+1.35, 1.14, 1.06, .24, trim_, det=METAL, rough=.3, metal=.85)
    for i, (x, z, L) in enumerate(((0, 1.12, 8.8), (-1.05, .6, 7.4), (1.05, .6, 7.4), (0, -1.12, 10.0), (-1.05, -.65, 8.6), (1.05, -.65, 8.6))): F.strip(f'veil{i}', 'pelvis', A(x, pv[1]+1.1, z), A(x*.16, -1, .10*np.sign(z)), L, lambda t: .50*(1+.35*np.sin(t*2.6))*(1-.94*ss(.60, 1.0, np.array([t]))[0]), 5, 17, 'cloth', lambda t, u: mix(robe*1.5, vio*.55, ss(.35, 1, np.array([t]))[0]) if abs(u) < .9 else trim_, lambda t, u: 0, WEAVE, .10, A(1, 0, 0) if abs(x) < .1 else A(.4*np.sign(x), 0, -np.sign(x)*np.sign(z)*1.0))
    for s, sd in ((1, 'l'), (-1, 'r')):
        for i in range(3): F.strip(f'slv{sd}{i}', ('upperarm_' if i == 0 else 'lowerarm_')+sd, (mix(sh, el, .75) if i == 0 else mix(el, wr, .10+.38*(i-1)))*[s, 1, 1], A(s*.10, -1, -.10), 6.0-1.0*i, lambda t: .60*(1-.9*ss(.55, 1.0, np.array([t]))[0]), 4, 14, 'cloth', lambda t, u: mix(robe*1.3, robe*2.2, t) if abs(u) < .9 else trim_, lambda t, u: 0, WEAVE, .10, A(0, 0, 1))
    # the moon he broke, held together by nothing but the pull of what's inside
    M0 = hd+A(0, 1.15, .05); R = 1.28; dirs = nrmz(rng.normal(size=(900, 3))); sd = nrmz(rng.normal(size=(60, 3))); keep = [sd[0]]
    for q in sd[1:]:
        if len(keep) < 9 and max(q@k for k in keep) < .62: keep.append(q)
    keep = np.array(keep); lab = (dirs@keep.T).argmax(1)
    for i, k in enumerate(keep):
        D_ = dirs[lab == i]; D_ = nrmz(D_*.93+k*.07); bump = 1+.05*np.sin(D_[:, 0]*9+i)*np.cos(D_[:, 1]*7); P = np.vstack([D_*R*bump[:, None], D_*R*.70]); h = trimesh.convex.convex_hull(P); cen = M0+k*.17; b = F.bones[F.bone(f'moon_{i}', 'head', cen)]; vv = h.vertices[h.faces].reshape(-1, 3); ff = np.arange(len(vv)).reshape(-1, 3); fn = nrmz(np.cross(vv[ff[:, 1]]-vv[ff[:, 0]], vv[ff[:, 2]]-vv[ff[:, 0]])); mid = vv[ff].mean(1); rr = np.linalg.norm(mid, axis=1); outer = rr > R*.90; col = np.where(outer[:, None], moon*(.80+.35*(np.sin(mid[:, :1]*5+mid[:, 1:2]*4) > .35)), void_*1.6); q = Part(vv+k*.17+M0, ff, vv[:, :2]*.6, np.repeat(col, 3, 0), .9); n_ = np.repeat(np.where(outer[:, None], nrmz(mid), fn), 3, 0); q.n = n_; F.put(q, bones={b: 1}); F.moves.append(dict(b=F.bi[b], t='bob', a=.030, s=1.1+.13*i, p=i*1.3, r=.07))
    spark(F, M0, .74, vio, {'head': 1}, 1.0, 18)
    b = F.bones[F.bone('halo', 'head', M0)]; tl = np.array([[1, 0, 0], [0, np.cos(1.15), -np.sin(1.15)], [0, np.sin(1.15), np.cos(1.15)]]); F.put(tube([M0+tl@A(np.sin(t)*2.35, np.cos(t)*2.35, 0) for t in ring(48)], .055, 6, cap=False, col=gold, rough=.25, metal=.9, det=METAL), bones={b: 1}); F.moves.append(dict(b=F.bi[b], t='spin', ax=[0, .42, .91], s=.5, p=0))
    for i in range(14): t = i*2*np.pi/14; F.rock(M0+tl@A(np.sin(t)*(2.35+.25*np.sin(i*2.3)), np.cos(t)*(2.35+.25*np.sin(i*2.3)), .0), .16+.10*rng.random(), {b: 1}, rng, moon*.9, (1, 1, 1), 11)
    for i in range(5): cen = H['spine_02'].copy(); b = F.bones[F.bone(f'orb_{i}', 'spine_03', cen)]; F.rock(cen, (.46, .30, .56, .26, .38)[i], {b: 1}, rng, (moon, shade_)[i % 2], (1, .85, 1), 14); F.moves.append(dict(b=F.bi[b], t='orbit', c=F.bi['spine_02'], r=round((1.15, 1.35, 1.02, 1.5, 1.25)[i], 3), h=(.05, .45, .80, -.35, .25)[i], a=.08, s=.8, p=round(i*1.257, 3), w=.6))
    return F

# ------------------------------------------------------------------ sound: a throat, and everything else is there to hold it up
def resonyx():
    F = Lord('resonyx', 2.3, {'clavicle': (1.02, 1, 1), 'upperarm': (.94, 1.02, 1), 'lowerarm': 1.12, 'hand': 1.16, 'index': 1.6, 'middle': 1.65, 'ring': 1.55, 'pinky': 1.6, 'thumb': 1.45, 'calf': (1, 1.12, 1), 'foot': (1, 1.14, 1), 'neck': (1, 1.0, 1.4), 'head': (1, .90, 2.2)}); H = F.H; c = F.c; nk, hd, pv = H['neck_01'], H['head'], H['pelvis']; sh, el, wr, hp, kn, an, bl = [H[k+'_l'] for k in ('upperarm', 'lowerarm', 'hand', 'thigh', 'calf', 'foot', 'ball')]; rng = np.random.default_rng(71)
    bone, verd, dark, mag, gold = lin(212, 200, 172), lin(52, 122, 108), lin(34, 26, 44), lin(255, 70, 178), lin(206, 150, 72)
    flesh(F, dict(torso=.96, waist=.58, hip=.84, mus=.78, arm=.70, leg=.82, neck=.50, hand=.90, claw=2.4, pecs=0, abs=0)); c('head', hd+A(0, .35, -.75), hd+A(0, .42, -.05), .72, .66, .4); c('neck_01', nk+A(0, .2, .35), hd+A(0, -.25, -.1), .62, .60, .4); c('head', hd+A(0, .85, -.35), hd+A(0, 1.5, -1.9), .34, .04, .3); c('head', hd+A(.35, .75, -.45), hd+A(.95, 1.35, -1.75), .28, .03, .25)
    for i in range(6): y = nk[1]-1.25-.52*i; c('spine_03' if i < 4 else 'spine_02', A(.10, y, .98-.09*i), A(1.02-.05*i, y+.32, .45), .10, .09, .09); 
    c('clavicle_l', sh+A(-.2, .3, -.1), sh+A(.5, 1.35, -.5), .34, .02, .25); c('lowerarm_l', mix(el, wr, .2), mix(el, wr, .1)+A(.4, .8, -1.4), .25, .02, .2); c('calf_l', kn+A(0, .1, .25), kn+A(.05, .95, .8), .25, .02, .2); c('foot_l', an+A(0, 0, -.2), an+A(.1, .9, -1.4), .22, .02, .2)
    v, f, n, w = F.grow(.050, 15000, (-9.4, -10.4, -4.0), (9.4, 13.4, 5.4)); F.top = hd[1]+2.2; y = v[:, 1]; t = np.clip(ss(4.0, 7.4, np.abs(v[:, 0]))+ss(-3.0, -8.4, y), 0, 1)[:, None]; bl_ = (ss(-.2, .6, n[:, 2])*ss(1.5, .7, np.abs(v[:, 0]))*ss(pv[1], pv[1]+1, y))[:, None]; col = verd*.72*(1-t)+dark*1.4*t; col = col*(1-bl_)+bone*bl_; col *= (.86+.24*ss(-.4, .8, n[:, 1]))[:, None]; F.skin(v, f, n, w, col, 17)
    # the head is a horn, and it's full of teeth
    ax = unit(A(0, .10, 1)); m0 = hd+A(0, .36, .10); pr = [(-.25, .46), (.10, .50), (.50, .58), (.90, .74), (1.25, .98), (1.52, 1.30), (1.68, 1.66), (1.72, 1.78), (1.66, 1.74), (1.48, 1.32), (1.20, .96), (.85, .70), (.45, .52), (.15, .44)]
    lathe(F, m0, ax, pr, 30, lambda q: mix(verd, bone, ss(.15, .45, np.array([q]))[0]) if q < .55 else mix(lin(150, 40, 96), lin(60, 8, 40), ss(.6, .9, np.array([q]))[0]), {'head': 1}, rough=.4)
    x_ = unit(np.cross(ax, [0, 1, .01])); z_ = np.cross(ax, x_)
    for k, (h, r, n_, L) in enumerate(((1.60, 1.50, 22, .62), (1.22, 1.00, 16, .52), (.85, .72, 12, .40))):
        for i in range(n_): a = (i+.5*(k % 2))/n_*2*np.pi; o = x_*np.cos(a)+z_*np.sin(a); r0 = m0+ax*h+o*r; fang(F, r0, r0-o*L*rng.uniform(.8, 1.1)+ax*.18, .085-.012*k, 'head', col=(240, 234, 214), root_col=(150, 40, 84), sides=4)
    spark(F, m0+ax*.30, .40, mag, {'head': 1}, 1.0, 12)
    for i in range(5): t = i*2*np.pi/5+.3; o = x_*np.cos(t)+z_*np.sin(t); F.put(tube([m0+ax*h+o*r for h, r in ((.0, .56), (.5, .66), (.95, .86), (1.35, 1.16), (1.62, 1.62), (1.70, 1.92))], [.10, .10, .095, .09, .08, .03], 6, col=gold, rough=.3, metal=.8, det=METAL), bones={'head': 1})
    # ears like sails, one inside another
    for s in (-1, 1):
        for k, (sz, tl, bk) in enumerate(((3.3, .62, -1.1), (2.6, .18, -1.35), (1.9, -.30, -1.4))):
            r0 = hd+A(s*.62, .55-.30*k, -.35); up = unit(A(s*np.cos(tl), np.sin(tl), bk*.42)); fr = unit(A(s*.10, .25, 1)); side = unit(np.cross(up, fr)*s); V, U, C_ = [], [], []
            for a in np.linspace(0, 1, 11):
                wd = 1.15*sz/3*np.sin(a*np.pi*.92+.12)**.8*(1-.35*a)
                for u in np.linspace(-1, 1, 9): V.append(r0+up*sz*a+side*u*wd+fr*(.42*u*u*wd-.30*a)+up*(-.12*abs(np.sin(u*6))*a)); U.append([u, a*3]); C_.append(mix(mix(verd, dark, .4), mag*.9, ss(.45, 1.0, np.array([max(abs(u)*.9, a)]))[0]) if abs(u*4-round(u*4)) > .1 or a < .1 else bone*.85)
            F.put(Part(V, quads(11, 9, False, s < 0), U, C_, .6), bones={'head': 1})
    # pipes down the back; when he screams they all speak
    for i in range(9): x = (i-4)*.42; L = 3.3-.42*abs(i-4)+(.4 if i % 2 else 0); b0 = A(x, nk[1]-2.6+.10*abs(i-4), -1.02+.05*abs(i-4)); d = unit(A(x*.10, 1, -.34)); r = .20-.012*abs(i-4); lathe(F, b0, d, [(0, r*.6), (.12, r), (L, r), (L+.10, r*1.35), (L+.12, r*1.1), (L-.35, r*.8)], 10, lambda q: mix(gold*.8, bone, q) if q < .85 else dark*.4, {'spine_03': 1}, rough=.3, metal=.7, det=METAL)
    m_ = A(0, H['spine_02'][1]+.25, .92); R_ = np.linspace(0, 1, 7); a = ring(26); p = Part([m_+A(np.sin(t)*r*.62, np.cos(t)*r*.80, .10*(1-r*r)) for r in R_ for t in a], quads(7, 27, False), [[r, t] for r in R_ for t in a], [mix(mag*.8, dark, .5+.5*np.cos(r*14)) for r in R_ for t in a], .5); p.noao = 1; F.put(p, bones={'spine_02': .6, 'spine_01': .4})
    F.tail('tail', 'pelvis', [pv+A(0, .1, -.6), pv+A(0, -1.4, -2.0), pv+A(0, -4.2, -3.2), pv+A(0, -6.2, -5.4), pv+A(0, -6.0, -8.0)], lambda t: .50*(1-t)**.8+.07, 6, 24, 8, lambda t: mix(verd*.7, dark*1.4, t), 17)
    for i, x in enumerate((-.8, 0, .8)): F.strip(f'loin{i}', 'pelvis', A(x, pv[1]+.7, .95 if i == 1 else .75), A(x*.1, -1, .08), 6.2-1.2*abs(x), lambda t: .42*(1-.9*ss(.6, 1, np.array([t]))[0]), 5, 13, 'cloth', lambda t, u: mix(dark*1.4, mag*.7, ss(.4, 1, np.array([t]))[0]), lambda t, u: 0, WEAVE, .08)
    F.sash(pv[1]+.85, 1.06, .98, .18, gold, det=METAL, rough=.3, metal=.8); return F
ALL = dict(maelara=maelara, ignarok=ignarok, kragmoor=kragmoor, caelyx=caelyx, keraunox=keraunox, vulkhar=vulkhar, oblivraan=oblivraan, resonyx=resonyx)
if __name__ == '__main__':
    import os; os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
    for k in sys.argv[1:] or ALL: alien.save(ALL[k]())
