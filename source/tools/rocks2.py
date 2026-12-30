# The breakable ones: spires, hoodoos, fins, blocks and gates small enough to send somebody through, plus a pebble with hardly any triangles.
# Shaped the same way as the big rocks (rocks.py) and added on the end of the same file, so nothing already in it moves.
import numpy as np, json, sys, time
from numba import njit, prange
from skimage.measure import marching_cubes
import fast_simplification as fs, trimesh
from noise import gn, fbm, ss, _h
from rocks import smin, smax, strata, cell, oct8

@njit(cache=True)
def base(x, y, z, kind, s):
    if kind == 5:   # spire: a leaning needle of slabs, thick at the foot
        cx = 0.9*gn(0.3, y/11.0, 0.0, s)+0.045*y; cz = 0.9*gn(5.3, y/11.0, 0.0, s+1); X = x-cx; Z = z-cz
        q = (abs(X/1.12)**2.6+abs(Z)**2.6)**(1/2.6); w = 2.75+0.55*gn(y/4.2, 3.0, 0.0, s+2)+0.45*gn(y/1.9, 7.0, 0.0, s+3)-0.052*y
        d = q-w; d = smax(d, y-(24.5+0.9*gn(x/2.2, 0.0, z/2.2, s+4)), 1.0)
        tal = np.sqrt(x*x+z*z)-(5.4-0.95*y+0.9*fbm(x/3.4, y/3.4, z/3.4, 2, s+5)); return smin(d, tal*0.68, 1.8)
    if kind == 6:   # hoodoo: a thin neck holding up a cap of harder rock
        cx = 0.5*gn(0.7, y/7.0, 0.0, s); X = x-cx; q = (abs(X/1.15)**2.5+abs(z)**2.5)**(1/2.5)
        w = 1.95+0.35*gn(y/3.1, 3.0, 0.0, s+2)-0.030*y+1.75*ss(9.6, 11.4, y)-0.9*ss(13.6, 16.2, y); d = q-w; d = smax(d, y-(15.4+0.7*gn(x/2.4, 0.0, z/2.4, s+4)), 1.0)
        tal = np.sqrt(x*x+z*z)-(4.9-0.90*y+0.8*fbm(x/3.0, y/3.0, z/3.0, 2, s+5)); return smin(d, tal*0.68, 1.7)
    if kind == 7:   # fin: a thin wall left standing on its own
        c = 1.3*gn(x/11.0, 0.0, 0.0, s); q = abs(z+c)-(2.35+0.55*gn(x/6.0, y/9.0, 0.0, s+1)-0.045*y); d = max(q, abs(x)-(14.2+1.3*gn(y/4.0, z/5.0, 0.0, s+7)))
        d = smax(d, y-(13.2+3.6*gn(x/8.5, 0.0, 0.0, s+2)+1.2*gn(x/3.0, 0.0, z/3.0, s+3)), 1.0); d += 1.1*ss(0.74, 0.97, 1-abs(gn(x/5.2, y/40.0, z/15.0, s+9)))
        tal = max(abs(z)-(5.1-0.95*y+0.9*fbm(x/3.4, y/3.4, z/3.4, 2, s+5)), abs(x)-16.6); return smin(d, tal*0.66, 1.8)
    if kind == 8:   # block: a squat stump of a mesa
        q = (abs(x/1.18)**3.4+abs(z)**3.4)**(1/3.4); w = 5.1+0.8*gn(y/3.8, 0.0, 0.0, s)-0.05*y; d = q-(w+1.3*fbm(x/6.0, y/14.0, z/6.0, 2, s+1)*2); d = smax(d, y-(10.4+1.8*fbm(x/5.0, 0.0, z/5.0, 2, s+2)*2), 1.4)
        tal = np.sqrt((x/1.18)**2+z*z)-(9.0-1.05*y+1.1*fbm(x/3.8, y/3.8, z/3.8, 2, s+5)); return smin(d, tal*0.64, 2.2)
    if kind == 9:   # gate: a small arch, wide enough to be knocked clean through
        q = np.sqrt((x/13.2)**2+((y+1.0)/18.0)**2); d = (q-1)*12.5; ho = np.sqrt((x/(6.5+0.7*gn(y/4.0, 1.0, 1.0, s)))**2+((y-0.5)/(10.4+0.6*gn(x/4.0, 5.0, 1.0, s)))**2); d = smax(d, -(ho-1)*6.6, 1.6)
        d = smax(d, abs(z+0.8*gn(x/9.0, y/12.0, 7.0, s+4))-(3.0+0.7*gn(x/8.0, y/8.0, 0.0, s+3)-0.03*y), 1.6)
        f1 = np.sqrt(((x-10.2)/6.2)**2+((y+2.2)/4.6)**2+(z/6.4)**2); f2 = np.sqrt(((x+10.2)/6.2)**2+((y+2.2)/4.6)**2+(z/6.4)**2); return smin(d, (min(f1, f2)-1)*4.2, 1.8)
    if kind == 11:  # a rock adrift: lumpy, long, never round
        q = np.sqrt((x/1.35)**2+(y/0.86)**2+z*z); return q-(5.3+2.6*gn(x/5.5, y/5.5, z/5.5, s)+0.9*gn(x/2.1, y/2.1, z/2.1, s+1))+1.5*ss(0.55, 0.9, gn(x/4.4, y/4.4, z/4.4, s+8)+0.5)
    q = np.sqrt((x/1.15)**2+(y/0.80)**2+z*z); return q-(5.2+1.7*gn(x/5.0, y/5.0, z/5.0, s))

@njit(cache=True)
def sdf(x, y, z, kind, s):
    d = base(x, y, z, kind, s)
    if d > 5 or kind == 10: return d
    if kind == 11: return (d-0.5*(cell(x/3.1, y/3.1, z/3.1, s+72)[0]-0.5)*1.6)*0.8
    up = ss(-1.0, 2.4, y); w1 = 0.4*gn(x/7.0, y/7.0, z/7.0, s+61); w3 = 0.4*gn(x/7.0, y/7.0, z/7.0, s+63); yy = y+0.4*gn(x/20.0, 0.0, z/20.0, s+62)+0.03*x
    d -= strata(yy*1.7, 77+(s % 5))*0.33*(0.25+0.75*up)
    r, e = cell((x+w1)/3.1, yy/2.3, (z+w3)/3.1, s+72); d -= (r-0.5)*1.25*up; d += 0.50*(1-ss(0.0, 0.08, e))*up
    r, e = cell((x+w1)/1.35, yy/0.95, (z+w3)/1.35, s+73); d -= (r-0.5)*0.45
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
        x, y, z = P[i]; gx = sdf(x+e, y, z, kind, s)-sdf(x-e, y, z, kind, s); gy = sdf(x, y+e, z, kind, s)-sdf(x, y-e, z, kind, s); gz = sdf(x, y, z+e, kind, s)-sdf(x, y, z-e, kind, s); l = np.sqrt(gx*gx+gy*gy+gz*gz)+1e-9; N[i, 0] = gx/l; N[i, 1] = gy/l; N[i, 2] = gz/l
    return N
@njit(parallel=True, cache=True)
def ao(P, N, kind, s, dirs, maxd, fl):
    out = np.empty(len(P))
    for i in prange(len(P)):
        n = N[i]; acc = 0.0; tot = 0.0
        for r in range(len(dirs)):
            dx, dy, dz = dirs[r]; c = dx*n[0]+dy*n[1]+dz*n[2]
            if c < 0: dx, dy, dz = -dx, -dy, -dz; c = -c
            if c < 0.05: continue
            t = 0.3; v = 1.0
            for q in range(16):
                x = P[i, 0]+n[0]*0.2+dx*t; y = P[i, 1]+n[1]*0.2+dy*t; z = P[i, 2]+n[2]*0.2+dz*t
                if fl > 0 and y < 0: v = 0.25*min(t/maxd, 1.0)+0.15; break
                d = sdf(x, y, z, kind, s)
                if d < 0.03: v = min(t/maxd, 1.0)*0.35; break
                t += max(d, 0.2)
                if t > maxd: break
            acc += v*c; tot += c
        out[i] = acc/tot
    return out

SHAPES = {  # name: (kind, seed, bounds, voxel, triangles)
 'spire':  (5, 12, (-9, -3, -9, 9, 27, 9), 0.21, 980), 'spire2': (5, 41, (-9, -3, -9, 9, 27, 9), 0.21, 900), 'hoodoo': (6, 23, (-8, -3, -8, 8, 18, 8), 0.19, 900),
 'fin':    (7, 31, (-19, -3, -8, 19, 20, 8), 0.22, 1250), 'block': (8, 6, (-13, -3, -12, 13, 15, 12), 0.22, 760), 'gate': (9, 17, (-18, -3, -9, 18, 20, 9), 0.22, 1500),
 'pebble': (10, 5, (-9, -7, -9, 9, 7, 9), 0.4, 74), 'drift': (11, 8, (-13, -10, -11, 13, 10, 11), 0.28, 420),
}

if __name__ == '__main__':
    J = json.load(open('assets/rocks.json')); B = bytearray(open('assets/rocks.bin', 'rb').read()); J['meshes'] = J['meshes'][:8]; end = J.get('end') or len(B); J['end'] = end; out = B[:end]
    rng = np.random.default_rng(1); D = rng.normal(size=(34, 3)); D /= np.linalg.norm(D, axis=1, keepdims=True)
    for nm, (kind, s, b, h, tris) in SHAPES.items():
        t0 = time.time(); n = [int((b[3+i]-b[i])/h)+1 for i in range(3)]; a = fill(b[0], b[1], b[2], h, *n, kind, s); a[0] = a[-1] = 1; a[:, -1] = 1; a[:, :, 0] = 1; a[:, :, -1] = 1; a[:, 0] = 1
        v, f, _, _ = marching_cubes(a, 0.0); v = v*h+np.array(b[:3]); m = trimesh.Trimesh(v, f, process=False); lab = trimesh.graph.connected_component_labels(m.face_adjacency, node_count=len(f)); f = f[lab == np.bincount(lab).argmax()]
        u, inv = np.unique(f, return_inverse=True); v2 = v[u].astype(np.float32); f2 = inv.reshape(-1, 3).astype(np.int32); foot = kind not in (10, 11); want = int(tris*(1.10 if foot else 1))
        for _ in range(14):
            if len(f2) <= want*1.02: break
            v2, f2 = fs.simplify(v2, f2, target_count=max(want, len(f2)//2), agg=5)
        if foot: f2 = f2[v2[f2][:, :, 1].max(1) > -2.2]
        u, inv = np.unique(f2, return_inverse=True); v2 = v2[u].astype(np.float64); f2 = inv.reshape(-1, 3); N = grad(v2, kind, s, 0.22)
        fn = np.cross(v2[f2[:, 1]]-v2[f2[:, 0]], v2[f2[:, 2]]-v2[f2[:, 0]]); vn = np.zeros_like(v2)
        for c in range(3): np.add.at(vn, f2[:, c], fn)
        vn /= np.linalg.norm(vn, axis=1, keepdims=True)+1e-9
        if (vn*N).sum(1).mean() < 0: f2 = f2[:, ::-1]; vn = -vn
        N = N*0.25+vn*0.75; N /= np.linalg.norm(N, axis=1, keepdims=True); A = ao(v2, N, kind, s, D, 7.0, 1 if foot else 0)
        lo = v2.min(0); hi = v2.max(0); q = np.round((v2-lo)/(hi-lo)*65535).astype('<u2'); o = oct8(N)
        while len(out) % 4: out.append(0)
        e = {'n': nm, 'v': len(v2), 't': len(f2), 'lo': [round(float(k), 3) for k in lo], 'hi': [round(float(k), 3) for k in hi], 'o': len(out)}
        rec = np.zeros(len(v2), dtype=[('p', '<u2', 3), ('a', 'u1'), ('_', 'u1'), ('n', 'i1', 2), ('__', 'u1', 2)]); rec['p'] = q; rec['a'] = np.clip(A*255, 0, 255).astype(np.uint8); rec['n'] = o
        out += rec.tobytes(); e['i'] = len(out); out += f2.astype('<u2').tobytes(); J['meshes'].append(e); print(nm, len(v2), 'verts', len(f2), 'tris', 'ao %.2f-%.2f' % (A.min(), A.max()), 'lo', e['lo'], 'hi', e['hi'], round(time.time()-t0, 1), 's', flush=True)
        # its width at a few heights, for the engine
        if foot: print('   widths', [(y, round(float(np.abs(v2[np.abs(v2[:, 1]-y) < 1.2][:, 0]).max()), 1), round(float(np.abs(v2[np.abs(v2[:, 1]-y) < 1.2][:, 2]).max()), 1)) for y in (1, 4, 8, 12, 16, 20) if (np.abs(v2[:, 1]-y) < 1.2).any()])
    json.dump(J, open('assets/rocks.json', 'w'), separators=(',', ':')); open('assets/rocks.bin', 'wb').write(out); print('rocks.bin', end, '->', len(out))
