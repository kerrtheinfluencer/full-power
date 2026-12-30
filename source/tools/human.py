# Body shapes from the public-domain MakeHuman base mesh.
import os, json, subprocess, numpy as np
MH = 'mh/'; URL = 'https://raw.githubusercontent.com/makehumancommunity/makehuman/master/makehuman/data/targets/'
def target(n):
    f = MH+'t_'+n.replace('/', '_')+'.target'
    if not os.path.exists(f): subprocess.run(['curl', '-sS', '-m', '60', '-f', '-o', f, URL+n+'.target'], check=True)
    i, d = [], []
    for l in open(f):
        if l[0] == '#' or not l.strip(): continue
        a = l.split(); i.append(int(a[0])); d.append([float(a[1]), float(a[2]), float(a[3])])
    return np.array(i, int), np.array(d).reshape(-1, 3)
def base():
    v, vt, f, ft, g, gn = [], [], [], [], [], {}; cur = 0
    for l in open(MH+'data_3dobjs_base.obj'):
        a = l.split()
        if not a: continue
        if a[0] == 'v': v.append([float(x) for x in a[1:4]])
        elif a[0] == 'vt': vt.append([float(x) for x in a[1:3]])
        elif a[0] == 'g': cur = gn.setdefault(a[1], len(gn))
        elif a[0] == 'f':
            p = [q.split('/') for q in a[1:]]; f.append([int(q[0])-1 for q in p]); ft.append([int(q[1])-1 for q in p]); g.append(cur)
    return np.array(v), np.array(vt), f, ft, np.array(g), gn
def shape(ts):
    v, vt, f, ft, g, gn = base(); v = v.copy()
    for n, w in ts:
        i, d = target(n); v[i] += d*w
    return v, vt, f, ft, g, gn
def both(n, w): return [('armslegs/l-'+n, w), ('armslegs/r-'+n, w)]
ZION = [('macrodetails/african-male-young', 1), ('macrodetails/universal-male-young-maxmuscle-averageweight', .86), ('macrodetails/universal-male-young-maxmuscle-minweight', .14), ('macrodetails/proportions/male-young-maxmuscle-averageweight-idealproportions', .9), ('macrodetails/height/male-young-maxmuscle-averageweight-maxheight', .30),
  ('torso/torso-vshape-incr', .55), ('torso/torso-muscle-dorsi-incr', .35), ('torso/torso-muscle-pectoral-incr', .25), ('stomach/stomach-tone-incr', .9), ('head/head-square', .25), ('neck/neck-scale-horiz-incr', .22), ('head/head-fat-decr', .35)] + both('upperarm-shoulder-muscle-incr', .4) + both('lowerarm-muscle-incr', .35)
CALF = [('macrodetails/african-male-young', 1), ('macrodetails/universal-male-young-maxmuscle-maxweight', .52), ('macrodetails/universal-male-young-maxmuscle-averageweight', .48), ('macrodetails/proportions/male-young-maxmuscle-maxweight-idealproportions', .5), ('macrodetails/height/male-young-maxmuscle-averageweight-maxheight', .5),
  ('torso/torso-scale-horiz-incr', .8), ('torso/torso-vshape-incr', .8), ('torso/torso-muscle-dorsi-incr', 1), ('torso/torso-muscle-pectoral-incr', .9), ('torso/torso-scale-depth-incr', .5), ('neck/neck-scale-horiz-incr', 1), ('neck/neck-scale-depth-incr', .8), ('neck/neck-scale-vert-decr', .5)] + both('upperarm-muscle-incr', 1) + both('upperarm-shoulder-muscle-incr', 1) + both('lowerarm-muscle-incr', 1) + both('upperleg-muscle-incr', .7) + both('lowerleg-muscle-incr', .7)
if __name__ == '__main__':
    for n, t in (('zion', ZION), ('calf', CALF)):
        v, vt, f, ft, g, gn = shape(t); names = {k: int((g == i).sum()) for k, i in gn.items()}; body = [f[i] for i in np.where(g == gn['body'])[0]]; u = np.unique(np.concatenate([np.array(q) for q in body])); print(n, len(v), 'body faces', len(body), 'verts', len(u), 'height dm', np.ptp(v[u][:, 1]).round(2), 'width', np.ptp(v[u][:, 0]).round(2))
    print([k for k in gn if not k.startswith('joint')])
