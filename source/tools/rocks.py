# Sandstone: arch, buttes, spire, wall and boulders as distance fields -> meshes with baked shade
import numpy as np, struct, sys, time
from numba import njit, prange
from skimage.measure import marching_cubes
import fast_simplification as fs
from noise import gn, fbm, ridged, ss, mix, _h

SUN = np.array([-0.78, 0.50, 0.44]); SUN /= np.linalg.norm(SUN)

@njit(inline='always')
def smin(a, b, k):
    h = max(k-abs(a-b), 0.0)/k
    return min(a, b)-h*h*k*0.25
@njit(inline='always')
def smax(a, b, k): return -smin(-a, -b, k)

@njit(inline='always')
def worley(x, y, z, s):
    ix = int(np.floor(x)); iy = int(np.floor(y)); iz = int(np.floor(z)); f1 = 9.0; f2 = 9.0
    for a in range(-1, 2):
        for b in range(-1, 2):
            for c in range(-1, 2):
                h = _h(ix+a, iy+b, iz+c, s)
                px = ix+a+(h & 1023)/1023.0; py = iy+b+((h >> 10) & 1023)/1023.0; pz = iz+c+((h >> 20) & 1023)/1023.0
                d = (px-x)**2+(py-y)**2+(pz-z)**2
                if d < f1: f2 = f1; f1 = d
                elif d < f2: f2 = d
    return np.sqrt(f2)-np.sqrt(f1)

@njit(inline='always')
def strata(y, s):
    # hard and soft beds: + sticks out, - is worn back
    a = gn(0.7, y/5.2, 0.0, s); b = gn(1.7, y/1.9, 0.0, s+1); c = gn(2.7, y/0.75, 0.0, s+2)
    return 1.5*(ss(-0.10, 0.10, a)-0.5) + 0.8*(ss(-0.12, 0.12, b)-0.5) + 0.22*c

@njit(cache=True)
def base(x, y, z, kind, s):
    if kind == 0:   # arch: slim left leg, heavy right shoulder running down to the ground
        e = 1.0
        ox = x+4; q = np.sqrt((ox/66.0)**2+((y+6)/80.0)**2); d2 = (q-1)*60
        # right ridge
        t = (x-20)/118.0; ridge = y-(56*(1-ss(0.05, 1.0, t))-6+5*gn(x/22.0, 0.0, 3.0, s)); rb = max(ridge*0.75, max(8-x, x-140))
        d2 = smin(d2, rb, 14)
        # left foot
        lf = np.sqrt(((x+66)/30.0)**2+((y+4)/20.0)**2); d2 = smin(d2, (lf-1)*18, 12)
        hole = np.sqrt(((x+10)/(25.0+3*gn(y/14.0, 1.0, 1.0, s)))**2+((y-10)/(27.0+2*gn(x/14.0, 5.0, 1.0, s)))**2)
        d2 = smax(d2, -(hole-1)*24, 7)
        dep = 17.5+4*gn(x/40.0, y/40.0, 0.0, s+3)-0.07*y+7*ss(18, 70, x)*(1-ss(0, 40, y)*0.5)
        d = smax(d2, abs(z+3*gn(x/45.0, y/60.0, 7.0, s+4))-dep, 9)
        foot = np.sqrt(((x-24)/104.0)**2+((y+13)/19.0)**2+(z/34.0)**2); d = smin(d, (foot-1)*15, 9)
        return d
    if kind == 1:   # broad butte
        w = 24+3*gn(y/18.0, 0.0, 0.0, s); q = (abs(x/1.35)**3.2+abs(z)**3.2)**(1/3.2)
        d = q-(w+4*fbm(x/26.0, y/60.0, z/26.0, 3, s+1)*2-0.06*y); d = smax(d, y-(78+7*fbm(x/22.0, 0.0, z/22.0, 3, s+2)*2), 5)
        tal = np.sqrt((x/1.3)**2+z*z)-(46-1.18*y+5*fbm(x/14.0, y/14.0, z/14.0, 3, s+5)); return smin(d, tal*0.62, 9)
    if kind == 2:   # tall stack of slabs
        lean = 0.05*y; q = (abs((x-lean)/1.1)**2.8+abs(z)**2.8)**(1/2.8)
        w = 13+3.4*gn(y/12.0, 3.0, 0.0, s)+2.2*gn(y/5.0, 7.0, 0.0, s)-0.035*y
        d = q-w-2.6*fbm(x/12.0, y/22.0, z/12.0, 3, s+1)*2; d = smax(d, y-(82+5*gn(x/9.0, 0.0, z/9.0, s+2)), 4)
        tal = np.sqrt(x*x+z*z)-(33-0.95*y+4*fbm(x/11.0, y/11.0, z/11.0, 3, s+5)); return smin(d, tal*0.68, 8)
    if kind == 3:   # long wall
        q = abs(z+7*gn(x/40.0, 0.0, 0.0, s))-(17+3*gn(x/24.0, y/50.0, 0.0, s+1)-0.10*y); d = max(q, abs(x)-(74+6*gn(y/20.0, z/20.0, 0.0, s+7)))
        d = smax(d, y-(48+13*gn(x/34.0, 0.0, 0.0, s+2)+4*gn(x/11.0, 0.0, z/11.0, s+3)), 4)
        cut = 3.4*ss(0.72, 0.97, 1-abs(gn(x/21.0, y/160.0, z/60.0, s+9))); d += cut
        tal = max(abs(z)-(38-1.0*y+5*fbm(x/14.0, y/14.0, z/14.0, 3, s+5)), abs(x)-84); return smin(d, tal*0.66, 9)
    # boulder
    q = np.sqrt((x/1.15)**2+(y/0.82)**2+z*z); return q-(5.2+1.6*gn(x/5.0, y/5.0, z/5.0, s)+0.5*gn(x/1.9, y/1.9, z/1.9, s+1))

@njit(inline='always')
def cell(x, y, z, s):
    # nearest block: its random push in or out, and how close the joint is
    ix = int(np.floor(x)); iy = int(np.floor(y)); iz = int(np.floor(z)); f1 = 9.0; f2 = 9.0; r1 = 0.0
    for a in range(-1, 2):
        for b in range(-1, 2):
            for c in range(-1, 2):
                h = _h(ix+a, iy+b, iz+c, s)
                px = ix+a+0.15+0.7*(h & 1023)/1023.0; py = iy+b+0.3+0.4*((h >> 10) & 1023)/1023.0; pz = iz+c+0.15+0.7*((h >> 20) & 1023)/1023.0
                d = max(abs(px-x), abs(pz-z))*0.55+0.45*np.sqrt((px-x)**2+(pz-z)**2); d = max(d, abs(py-y)*1.05)
                if d < f1: f2 = f1; f1 = d; r1 = ((h*7919) & 4095)/4095.0
                elif d < f2: f2 = d
    return r1, f2-f1

@njit(cache=True)
def sdf(x, y, z, kind, s):
    d = base(x, y, z, kind, s)
    if d > 14: return d
    k = 0.42 if kind == 4 else 1.0
    w1 = 1.1*gn(x/23.0, y/23.0, z/23.0, s+61); w3 = 1.1*gn(x/23.0, y/23.0, z/23.0, s+63)
    yy = y+0.9*gn(x/60.0, 0.0, z/60.0, s+62)+0.035*x
    up = ss(-2, 10, y) if kind != 4 else 1.0
    d -= strata(yy, 77+(s % 5))*k*(0.30+0.75*up)
    r, e = cell((x+w1)/8.6, yy/6.1, (z+w3)/8.6, s+72); d -= (r-0.5)*3.0*k*up; d += 1.0*k*(1-ss(0.0, 0.07, e))*up
    r, e = cell((x+w1)/3.3, yy/2.1, (z+w3)/3.3, s+73); d -= (r-0.5)*1.15*k; d += 0.42*k*(1-ss(0.0, 0.09, e))
    fl = 1-abs(gn(x/9.0, y/70.0, z/9.0, s+70)); d += 2.4*k*ss(0.90, 0.995, fl)*up
    d -= 0.34*k*fbm(x/2.0, y/1.4, z/2.0, 2, s+74)
    return d*0.8

@njit(parallel=True, cache=True)
def fill(x0, y0, z0, h, nx, ny, nz, kind, s):
    a = np.empty((nx, ny, nz), np.float32)
    for i in prange(nx):
        for j in range(ny):
            for k in range(nz): a[i, j, k] = sdf(x0+i*h, y0+j*h, z0+k*h, kind, s)
    return a

@njit(parallel=True, cache=True)
def grad(P, kind, s, e):
    N = np.empty_like(P)
    for i in prange(len(P)):
        x, y, z = P[i]
        gx = sdf(x+e, y, z, kind, s)-sdf(x-e, y, z, kind, s); gy = sdf(x, y+e, z, kind, s)-sdf(x, y-e, z, kind, s); gz = sdf(x, y, z+e, kind, s)-sdf(x, y, z-e, kind, s)
        l = np.sqrt(gx*gx+gy*gy+gz*gz)+1e-9; N[i, 0] = gx/l; N[i, 1] = gy/l; N[i, 2] = gz/l
    return N

@njit(parallel=True, cache=True)
def ao(P, N, kind, s, dirs, maxd):
    out = np.empty(len(P))
    for i in prange(len(P)):
        n = N[i]; acc = 0.0; tot = 0.0
        for r in range(len(dirs)):
            dx, dy, dz = dirs[r]; c = dx*n[0]+dy*n[1]+dz*n[2]
            if c < 0: dx, dy, dz = -dx, -dy, -dz; c = -c
            if c < 0.05: continue
            t = 0.6; v = 1.0
            for q in range(18):
                x = P[i, 0]+n[0]*0.35+dx*t; y = P[i, 1]+n[1]*0.35+dy*t; z = P[i, 2]+n[2]*0.35+dz*t
                if y < 0: v = 0.25*min(t/maxd, 1.0)+0.15; break
                d = sdf(x, y, z, kind, s)
                if d < 0.05: v = min(t/maxd, 1.0)**1.0*0.35; break
                t += max(d, 0.35)
                if t > maxd: break
            acc += v*c; tot += c
        out[i] = acc/tot
    return out

@njit(parallel=True, cache=True)
def sunvis(P, N, kind, s, L):
    out = np.empty(len(P))
    for i in prange(len(P)):
        t = 0.8; v = 1.0
        for q in range(70):
            x = P[i, 0]+N[i, 0]*0.5+L[0]*t; y = P[i, 1]+N[i, 1]*0.5+L[1]*t; z = P[i, 2]+N[i, 2]*0.5+L[2]*t
            d = sdf(x, y, z, kind, s)
            v = min(v, 0.5+0.5*d/(0.035*t+0.12))
            if v < 0: v = 0.0; break
            t += min(max(d, 0.4), 9.0)
            if t > 170 or y > 100: break
        out[i] = max(v, 0.0)
    return out

SHAPES = {  # name: (kind, seed, bounds, voxel, triangles)
 'arch':  (0, 3, (-108, -8, -46, 152, 84, 46), 0.56, 19000),
 'butte': (1, 21, (-62, -6, -52, 62, 92, 52), 0.56, 9000),
 'stack': (2, 34, (-38, -6, -38, 42, 94, 38), 0.46, 7500),
 'stack2':(2, 58, (-38, -6, -38, 42, 94, 38), 0.46, 7500),
 'wall':  (3, 47, (-92, -6, -50, 92, 72, 50), 0.60, 10000),
 'rockA': (4, 5, (-9, -7, -9, 9, 7, 9), 0.22, 420),
 'rockB': (4, 9, (-9, -7, -9, 9, 7, 9), 0.22, 420),
 'rockC': (4, 16, (-9, -7, -9, 9, 7, 9), 0.22, 300),
}
# placed in the world: shape, x, y, z, turn, scale
PLACES = [('arch', -34, 3, -205, 0.10, 1.0), ('butte', 236, 8, -210, 0.7, 1.0), ('stack', 158, 5, -128, 0.2, 0.92), ('stack2', 330, 10, -60, 1.9, 1.05),
 ('wall', -262, 7, -96, 1.25, 1.0), ('stack', -196, 5, 92, 2.6, 0.80), ('butte', -420, 12, 40, 2.2, 1.12), ('stack2', 190, 6, 118, 4.1, 0.85),
 ('wall', 420, 12, 150, 0.35, 1.1), ('butte', 60, 12, -470, 3.6, 1.25), ('wall', -190, 11, -420, 0.15, 1.2), ('stack', 300, 12, -400, 5.0, 1.2), ('stack2', -330, 9, 260, 0.9, 1.0), ('butte', 300, 8, 330, 5.4, 0.95)]

def oct8(n):
    n = n/np.abs(n).sum(1, keepdims=True); o = n[:, [0, 2]].copy(); neg = n[:, 1] < 0
    a = (1-np.abs(o[neg][:, ::-1]))*np.where(o[neg] >= 0, 1, -1); o[neg] = a
    return np.clip(np.round(o*127), -127, 127).astype(np.int8)

if __name__ == '__main__':
    rng = np.random.default_rng(1); D = rng.normal(size=(34, 3)); D /= np.linalg.norm(D, axis=1, keepdims=True)
    meshes = {}
    for name, (kind, s, b, h, tris) in SHAPES.items():
        t0 = time.time(); n = [int((b[3+i]-b[i])/h)+1 for i in range(3)]
        a = fill(b[0], b[1], b[2], h, *n, kind, s); a[0] = a[-1] = 1; a[:, -1] = 1; a[:, :, 0] = 1; a[:, :, -1] = 1; a[:, 0] = 1
        v, f, _, _ = marching_cubes(a, 0.0); v = v*h+np.array(b[:3])
        # keep the biggest piece
        import trimesh
        m = trimesh.Trimesh(v, f, process=False); lab = trimesh.graph.connected_component_labels(m.face_adjacency, node_count=len(f)); f = f[lab == np.bincount(lab).argmax()]
        u, inv = np.unique(f, return_inverse=True); v2 = v[u].astype(np.float32); f2 = inv.reshape(-1, 3).astype(np.int32); want = int(tris*1.12)
        for _ in range(12):
            if len(f2) <= want*1.02: break
            v2, f2 = fs.simplify(v2, f2, target_count=max(want, len(f2)//2), agg=7)
        if kind != 4: keep = (v2[f2][:, :, 1].max(1) > -4.5); f2 = f2[keep]
        u, inv = np.unique(f2, return_inverse=True); v2 = v2[u].astype(np.float64); f2 = inv.reshape(-1, 3)
        # step onto the true surface, then shade
        N = grad(v2, kind, s, 0.45*(0.4 if kind == 4 else 1))
        fn = np.cross(v2[f2[:, 1]]-v2[f2[:, 0]], v2[f2[:, 2]]-v2[f2[:, 0]]); vn = np.zeros_like(v2)
        for c in range(3): np.add.at(vn, f2[:, c], fn)
        vn /= np.linalg.norm(vn, axis=1, keepdims=True)+1e-9
        if (vn*N).sum(1).mean() < 0: f2 = f2[:, ::-1]; vn = -vn
        N = N*0.35+vn*0.65; N /= np.linalg.norm(N, axis=1, keepdims=True)
        A = ao(v2, N, kind, s, D, 26.0 if kind != 4 else 5.0)
        meshes[name] = (v2, f2, N, A, kind, s); print(name, len(v2), 'verts', len(f2), 'tris', 'ao %.2f-%.2f' % (A.min(), A.max()), round(time.time()-t0, 1), 's', flush=True)
    vis = []
    for (nm, x, y, z, r, sc) in PLACES:
        v, f, N, A, kind, s = meshes[nm]; c, q = np.cos(r), np.sin(r)
        L = np.array([c*SUN[0]-q*SUN[2], SUN[1], q*SUN[0]+c*SUN[2]])   # sun as this rock sees it
        vis.append(sunvis(v, N, kind, s, L))
    np.save('tmp/rocks.npy', np.array([meshes, PLACES, vis], dtype=object), allow_pickle=True)
    # pack
    out = bytearray(); head = []
    order = list(meshes)
    for nm in order:
        v, f, N, A, kind, s = meshes[nm]; lo = v.min(0); hi = v.max(0)
        q = np.round((v-lo)/(hi-lo)*65535).astype('<u2'); o = oct8(N); a8 = np.clip(A*255, 0, 255).astype(np.uint8)
        while len(out) % 4: out.append(0)
        e = {'n': nm, 'v': len(v), 't': len(f), 'lo': [round(float(k), 3) for k in lo], 'hi': [round(float(k), 3) for k in hi], 'o': len(out)}
        rec = np.zeros(len(v), dtype=[('p', '<u2', 3), ('a', 'u1'), ('_', 'u1'), ('n', 'i1', 2), ('__', 'u1', 2)]); rec['p'] = q; rec['a'] = a8; rec['n'] = o
        out += rec.tobytes(); e['i'] = len(out); out += f.astype('<u2').tobytes(); head.append(e)
    pl = []
    for k, (p, vv) in enumerate(zip(PLACES, vis)): pl.append([order.index(p[0]), *p[1:], len(out)]); out += np.clip(vv*255, 0, 255).astype(np.uint8).tobytes()
    import json
    json.dump({'meshes': head, 'places': pl}, open('assets/rocks.json', 'w'), separators=(',', ':')); open('assets/rocks.bin', 'wb').write(out); print('rocks.bin', len(out))
