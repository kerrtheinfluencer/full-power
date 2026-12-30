# Muscle definition: exaggerate the shape against a smoothed copy of itself, on a finer mesh.
import numpy as np, scipy.sparse as sp
from human import *
def adj(n, faces):
    e = set()
    for q in faces:
        for a, b in zip(q, list(q[1:])+[q[0]]): e.add((a, b)); e.add((b, a))
    e = np.array(list(e)); m = sp.csr_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), (n, n)); d = np.asarray(m.sum(1)).ravel(); d[d == 0] = 1; return sp.diags(1/d)@m
def smooth(v, M, it, lam=.6):
    s = v.copy()
    for _ in range(it): s = s+lam*(M@s-s)
    return s
def normals(v, faces):
    f = np.array([q[:4] if len(q) > 3 else [*q, q[-1]] for q in faces]); n = np.cross(v[f[:, 2]]-v[f[:, 0]], v[f[:, 3]]-v[f[:, 1]]); o = np.zeros_like(v)
    for c in range(4): np.add.at(o, f[:, c], n)
    return o/(np.linalg.norm(o, axis=1, keepdims=True)+1e-9)
def ss(a, b, x): t = np.clip((x-a)/(b-a), 0, 1); return t*t*(3-2*t)
def joints(v, f, g, gn):
    J = {}
    for k, i in gn.items():
        if k.startswith('joint'): J[k[6:]] = v[np.unique(np.concatenate([f[q] for q in np.where(g == i)[0]]))].mean(0)
    return J
def sharpen(v, body, J, k1=1.2, k2=1.6):
    u = np.unique(np.concatenate([np.array(q) for q in body])); idx = -np.ones(len(v), int); idx[u] = np.arange(len(u)); fb = [[idx[a] for a in q] for q in body]; p = v[u]; M = adj(len(u), fb); n = normals(p, fb)
    a = smooth(p, M, 5); b = smooth(p, M, 26); d1 = ((p-a)*n).sum(1); d2 = ((a-b)*n).sum(1)
    # leave the hands, feet and face alone
    hd = J['neck']; w = 1-ss(hd[1]+.15, hd[1]+.75, p[:, 1])
    for s in 'lr':
        h = J[s+'-hand']; w *= ss(.6, 1.6, np.linalg.norm(p-h, axis=1)); el = J[s+'-elbow']; ax = (h-el)/np.linalg.norm(h-el); w *= 1-ss(-.6, .0, (p-h)@ax)*(np.linalg.norm(p-h, axis=1) < 3.4); an = J[s+'-ankle']; w *= ss(.2, 1.0, p[:, 1]-an[1])
    o = v.copy(); o[u] = p+n*((np.clip(d1, -.06, .06)*k1+np.clip(d2, -.42, .42)*k2)*w)[:, None]; return o, u, fb, w
