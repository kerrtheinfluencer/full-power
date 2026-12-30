# Stands the big rocks in the canyon and works out which side of each the sun is on. Shapes come from rocks.py and rocks2.py and aren't touched.
import numpy as np, json, time
from rocks import SHAPES, sunvis, SUN
J = json.load(open('assets/rocks.json')); B = open('assets/rocks.bin', 'rb').read(); a = np.load('tmp/v11/near.npy'); n = a.shape[0]; HALF = 1200.0
def h(x, z):
    u = min(max((x/HALF*.5+.5)*(n-1), 0), n-1.001); v = min(max((z/HALF*.5+.5)*(n-1), 0), n-1.001); i = int(u); j = int(v); f = u-i; g = v-j; return (a[j, i]*(1-f)+a[j, i+1]*f)*(1-g)+(a[j+1, i]*(1-f)+a[j+1, i+1]*f)*g
FOOT = {'arch': 30, 'butte': 34, 'stack': 15, 'stack2': 15, 'wall': 20}
PLACES = [('arch', -18, -243, .09, 1.05), ('stack', -157, -58, 0.2, .74), ('stack2', 62, 166, 1.9, .70), ('butte', -152, 122, 2.2, .66), ('stack2', 160, -72, 5.2, .68),
 ('butte', 770, 34, .7, 1.35), ('stack2', -770, 110, .9, 1.2), ('wall', 40, -790, .15, 1.25), ('butte', 190, -880, 3.6, 1.3), ('stack', 236, -112, 5.0, .62), ('stack2', -222, 136, 4.1, .60), ('stack', 214, 152, 2.6, .58), ('butte', -640, -470, 1.2, 1.2), ('wall', -700, 420, .9, 1.2)]
first = 704360; out = bytearray(B[:first]); order = [m['n'] for m in J['meshes']]; pl = []
for nm, x, z, r, s in PLACES:
    k = order.index(nm); e = J['meshes'][k]; kind, sd = SHAPES[nm][:2]; rec = np.frombuffer(B, dtype=[('p', '<u2', 3), ('a', 'u1'), ('_', 'u1'), ('n', 'i1', 2), ('__', 'u1', 2)], count=e['v'], offset=e['o']); lo = np.array(e['lo']); hi = np.array(e['hi']); v = lo+rec['p']/65535.0*(hi-lo); o = rec['n']/127.0
    N = np.stack([o[:, 0], 1-abs(o[:, 0])-abs(o[:, 1]), o[:, 1]], 1); neg = N[:, 1] < 0; f = (1-abs(N[neg][:, [2, 0]]))*np.where(N[neg][:, [0, 2]] >= 0, 1, -1); N[neg, 0] = f[:, 0]; N[neg, 2] = f[:, 1]; N /= np.linalg.norm(N, axis=1, keepdims=True)
    c, q = np.cos(r), np.sin(r); L = np.array([c*SUN[0]-q*SUN[2], SUN[1], q*SUN[0]+c*SUN[2]]); vis = sunvis(v, N, kind, sd, L); R = FOOT[nm]*s
    if nm == "arch": y = -7.4
    else: y = min(h(x+R*np.cos(t), z+R*np.sin(t)) for t in np.linspace(0, 6.283, 13))-1.0*s
    pl.append([k, x, round(float(y), 2), z, r, s, len(out)]); out += np.clip(vis*255, 0, 255).astype(np.uint8).tobytes(); print(nm, x, z, 'foot', round(float(y), 1), 'top', round(float(y+e['hi'][1]*s), 1), flush=True)
for e in J['meshes'][8:]:
    while len(out) % 4: out.append(0)
    o, i = e['o'], e['i']; e['o'] = len(out); out += B[o:o+e['v']*12]; e['i'] = len(out); out += B[i:i+e['t']*6]
J['places'] = pl; J.pop('end', None); json.dump(J, open('assets/rocks.json', 'w'), separators=(',', ':')); open('assets/rocks.bin', 'wb').write(out); print('rocks.bin', len(out))
