# Loose trousers: a baggy copy of the legs, dropped onto the body with Blender's cloth solver so the folds are real.
import bpy, numpy as np, sys
from sculpt import *
d = np.load('tmp/zion_body.npy', allow_pickle=True).item(); o, J = d['o'], d['J']; v, vt, f, ft, g, gn = base(); fi = np.where(g == gn['body'])[0]; body = [f[i] for i in fi]
top, bot = 4.05, -5.35
keep = [q for q in body if o[q][:, 1].mean() < top and o[q][:, 1].mean() > bot and np.abs(o[q][:, 0]).max() < 3.4]
u, inv = np.unique(np.concatenate([np.array(q) for q in keep]), return_inverse=True); fb = []; k = 0
for q in keep: fb.append(inv[k:k+len(q)].tolist()); k += len(q)
p = o[u].copy(); M = adj(len(u), fb); s = smooth(p, M, 60, .5); n = normals(s, fb); y = p[:, 1]
out = .14+.42*ss(3.6, 1.8, y)*1.0+.24*ss(.5, -2.6, y)-.52*ss(-4.3, -5.2, y); s = s+n*out[:, None]; s[:, 1] = p[:, 1]*.6+s[:, 1]*.4
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; K = .1
def mk(name, V, F): m = bpy.data.meshes.new(name); m.from_pydata([(a[0]*K, -a[2]*K, a[1]*K) for a in V], [], [list(map(int, q)) for q in F]); m.update(); b = bpy.data.objects.new(name, m); sc.collection.objects.link(b); return b
uu = np.unique(np.concatenate([np.array(q) for q in body])); r = -np.ones(len(o), int); r[uu] = np.arange(len(uu)); bo = mk('body', o[uu], [[r[a] for a in q] for q in body]); c = bo.modifiers.new('col', 'COLLISION'); bo.collision.thickness_outer = .006; bo.collision.cloth_friction = 12
pa = mk('pants', s, fb); bpy.context.view_layer.objects.active = pa; pa.select_set(True); sm = pa.modifiers.new('sub', 'SUBSURF'); sm.levels = 1; bpy.ops.object.modifier_apply(modifier='sub')
co = np.array([w.co[:] for w in pa.data.vertices]); h = co[:, 2]/K; pin = pa.vertex_groups.new(name='pin')
for i, q in enumerate(h):
    w = max(ss(3.45, 3.85, np.array([q]))[0], ss(-4.75, -5.1, np.array([q]))[0])
    if w > 0: pin.add([i], float(w), 'REPLACE')
cl = pa.modifiers.new('cloth', 'CLOTH'); t = cl.settings; t.quality = 9; t.mass = .25; t.tension_stiffness = 22; t.compression_stiffness = 22; t.shear_stiffness = 6; t.bending_stiffness = .12; t.vertex_group_mass = 'pin'; t.shrink_min = -.20; cl.collision_settings.distance_min = .004; cl.collision_settings.use_self_collision = True; cl.collision_settings.self_distance_min = .004; cl.collision_settings.collision_quality = 4
cl.point_cache.frame_start = 1; cl.point_cache.frame_end = 60; sc.frame_end = 60
for fr in range(1, 61): sc.frame_set(fr)
dg = bpy.context.evaluated_depsgraph_get(); e = pa.evaluated_get(dg).to_mesh(); V = np.array([w.co[:] for w in e.vertices]); F = [list(q.vertices) for q in e.polygons]; P = np.stack([V[:, 0]/K, V[:, 2]/K, -V[:, 1]/K], 1); np.save('tmp/pants.npy', np.array([P, F], dtype=object), allow_pickle=True); print('pants', len(P), len(F), 'moved up to', np.abs(V-co).max()/K)
