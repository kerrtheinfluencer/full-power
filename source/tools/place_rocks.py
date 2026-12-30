# Where the breakable rocks stand: enough of them that a body sent straight across the canyon nearly always finds one, bunched the way
# real ones weather out, and never in the lake, on a slope or inside a bigger rock. Sea stacks and drifting rocks are laid out around
# wherever a fight comes down, so those are measured from there.
import numpy as np, json, sys
J = json.load(open('assets/rocks.json')); G = json.load(open('assets/ground.json')); M = {m['n']: (i, m) for i, m in enumerate(J['meshes'])}; n = G['n']; HALF = G['half']; N = n*n
b = np.frombuffer(open('assets/ground.bin', 'rb').read(), np.uint8); d = (b[:N].astype(np.int64) | (b[N:2*N].astype(np.int64) << 8)).reshape(n, n); d[:, 0] = np.cumsum(d[:, 0]) & 65535; H = G['lo']+(np.cumsum(d, 1) & 65535)/65535*(G['hi']-G['lo'])
def h(x, z):
    u = np.clip((x/HALF*.5+.5)*(n-1), 0, n-1.001); v = np.clip((z/HALF*.5+.5)*(n-1), 0, n-1.001); i = int(u); j = int(v); f = u-i; g = v-j
    return (H[j, i]*(1-f)+H[j, i+1]*f)*(1-g)+(H[j+1, i]*(1-f)+H[j+1, i+1]*f)*g
SP = {'spire': (2.5, 0, 5.4), 'spire2': (2.5, 0, 5.6), 'hoodoo': (2.9, 0, 5.0), 'fin': (2.5, 13, 5.6), 'block': (5.3, 0, 9.0), 'gate': (3.2, 10, 6.0), 'drift': (5.0, 2, 5)}   # how thick, how long, how far the foot spreads
BIG = []
for p in J['places']:
    e = J['meshes'][p[0]]; s = p[5]; w = (e['hi'][0]-e['lo'][0])*s; k = e['n']; r = 17*s if k == 'wall' else 27*s if k == 'butte' else 30*s if k == 'arch' else 15.5*s; BIG.append((p[1], p[3], np.cos(p[4]), -np.sin(p[4]), w*.5-18*s if k == 'wall' else 85*s if k == 'arch' else 0, r*1.35))
# the lake and its arm: everything below the waterline that's joined to the middle
from scipy import ndimage
XS = np.linspace(-HALF, HALF, n); LK = np.zeros((n, n), bool); k_ = np.hypot(*np.meshgrid(XS, XS)) < 300; lab, _ = ndimage.label((H < -.02) & k_); LK = lab == lab[n//2, n//2]; DL = ndimage.distance_transform_edt(~LK)*(2*HALF/(n-1)); print('lake', round(LK.sum()*(2*HALF/(n-1))**2), 'square metres')
def dl(x, z): return DL[int(np.clip((z/HALF*.5+.5)*(n-1)+.5, 0, n-1)), int(np.clip((x/HALF*.5+.5)*(n-1)+.5, 0, n-1))]
def cap(x, z, q): a = np.clip((x-q[0])*q[2]+(z-q[1])*q[3], -q[4], q[4]); return np.hypot(x-q[0]-q[2]*a, z-q[1]-q[3]*a)-q[5]
rng = np.random.default_rng(int(sys.argv[1]) if len(sys.argv) > 1 else 7); out = []; caps = []
def flat(x, z, r):
    q = [h(x+r*np.cos(a), z+r*np.sin(a)) for a in np.linspace(0, 6.283, 9)[:-1]]+[h(x, z)]; return max(q)-min(q), min(q)
def put(nm, x, z, a, s, gap=2.0, wet=False, rim=False):
    r, half, foot = SP[nm]; R = (half+foot)*s; R0 = np.hypot(x, z)
    if R0-R < (44 if wet else 90): return False
    dh, lo = flat(x, z, min(R, 12*s))
    if wet:
        if h(x, z) > -.5 or dl(x, z) > 0 or R0 > 150: return False
    elif dl(x, z) < foot*s+2: return False
    elif rim:
        if dh > 3.2*s or lo < 28: return False
    elif dh > .30*min(R, 12*s)+.9 or lo > 14 or lo < -9: return False
    if min(cap(x, z, q) for q in BIG) < R*.55+gap: return False
    c = (x, z, np.cos(a), -np.sin(a), half*s, r*1.2*s)
    for q in caps:
        for t in np.linspace(-1, 1, 7):
            if cap(x+c[2]*c[4]*t, z+c[3]*c[4]*t, q) < c[5]+gap: return False
    caps.append(c); out.append([M[nm][0], round(x, 2), round(lo-.25*s, 2), round(z, 2), round(a % 6.2832, 3), round(s, 3)]); return True
centres = []
def bunch(x, z, kind):
    U = rng.uniform; ja = .55+U(-.25, .25)          # the way the rock likes to split
    if kind == 'needles':
        if not put(['spire', 'spire2'][rng.integers(2)], x, z, U(0, 6.28), U(1.0, 1.5)): return False
        for _ in range(rng.integers(1, 4)):
            for _ in range(8):
                t = U(0, 6.28); r = U(8, 17)
                if put(['spire', 'spire2', 'hoodoo'][rng.integers(3)], x+r*np.cos(t), z+r*np.sin(t), U(0, 6.28), U(.55, 1.0), 1.0): break
    elif kind == 'hoodoos':
        if not put('hoodoo', x, z, U(0, 6.28), U(1.0, 1.55)): return False
        for _ in range(rng.integers(1, 3)):
            for _ in range(8):
                t = U(0, 6.28); r = U(8, 16)
                if put(['hoodoo', 'hoodoo', 'spire2'][rng.integers(3)], x+r*np.cos(t), z+r*np.sin(t), U(0, 6.28), U(.6, 1.0), 1.0): break
    elif kind == 'fin':
        if not put('fin', x, z, ja, U(.9, 1.45)): return False
        if U(0, 1) < .7: t = ja+U(-.25, .25); r = U(27, 34)*(1 if U(0, 1) < .5 else -1); put(['spire', 'hoodoo', 'block'][rng.integers(3)], x+r*np.cos(t), z-r*np.sin(t), U(0, 6.28), U(.6, 1.0), 1.0)
    elif kind == 'block':
        if not put('block', x, z, U(0, 6.28), U(.9, 1.6)): return False
        if U(0, 1) < .8: t = U(0, 6.28); r = U(16, 24); put(['hoodoo', 'spire2'][rng.integers(2)], x+r*np.cos(t), z+r*np.sin(t), U(0, 6.28), U(.6, 1.0), 1.0)
    else:
        # a gate faces the lake, so there's a way through from the middle
        a = np.arctan2(z, x)+np.pi/2+U(-.35, .35)
        if not put('gate', x, z, -a, U(1.0, 1.5), 4): return False
    centres.append((x, z)); return True
def scatter(count, r0, r1, sep, kinds, box=None):
    tries = 0; got = 0
    while got < count and tries < 9000:
        tries += 1
        if box: x = rng.uniform(box[0], box[1]); z = rng.uniform(box[2], box[3])
        else: t = rng.uniform(0, 6.2832); r = np.sqrt(rng.uniform(r0*r0, r1*r1)); x = r*np.cos(t); z = r*np.sin(t)
        if centres and min(np.hypot(x-c[0], z-c[1]) for c in centres) < sep: continue
        got += bunch(x, z, kinds[rng.integers(len(kinds))])
    return got
K = ['needles', 'needles', 'hoodoos', 'fin', 'fin', 'block']
# a few stand in the shallows, all round, so even the first blow of a fight has something to go through
for i, nm in enumerate(['spire', 'hoodoo', 'spire2', 'gate', 'spire', 'hoodoo', 'spire2']):
    for _ in range(400):
        t = (i+.5+rng.uniform(-.32, .32))/7*6.2832; r = rng.uniform(50, 72); x = r*np.cos(t); z = r*np.sin(t)
        if put(nm, x, z, -(t+np.pi/2) if nm == 'gate' else rng.uniform(0, 6.28), rng.uniform(.8, 1.15), 2, True):
            centres.append((x, z))
            if nm != 'gate' and i % 2 == 0:
                for _ in range(30):
                    q = rng.uniform(0, 6.28)
                    if put(['hoodoo', 'spire2'][i//2 % 2], x+9*np.cos(q), z+9*np.sin(q), rng.uniform(0, 6.28), rng.uniform(.45, .65), 1, True): break
            break
print('in the lake', len(out))
print('gates', scatter(5, 104, 178, 52, ['gate'])); print('floor', scatter(17, 100, 200, 27, K)); print('gorges', scatter(11, 205, 430, 44, K+['gate'])); print('outside', scatter(8, 600, 760, 90, K))
# and along the rim, against the sky
k = 0
for _ in range(6000):
    if k >= 13: break
    t = rng.uniform(0, 6.2832); q = rng.uniform(222, 300); x = q*np.cos(t); z = q*np.sin(t)
    if h(x, z) < 28 or h(x*(1-16/q), z*(1-16/q)) > h(x, z)-9 or centres and min(np.hypot(x-c[0], z-c[1]) for c in centres) < 34: continue
    if put(['spire', 'hoodoo', 'spire2', 'hoodoo'][k % 4], x, z, rng.uniform(0, 6.28), rng.uniform(.65, 1.15), 2, False, True): centres.append((x, z)); k += 1
print('rim', k)
print('canyon pieces', len(out)); J['more'] = out
# around a landing in the sea: tall stacks, a couple of arches, the middle left clear
sea = []; cp = []
while len(sea) < 16:
    t = rng.uniform(0, 6.2832); r = 34+rng.uniform(0, 1)**.8*230; x = r*np.cos(t); z = r*np.sin(t); nm = ['spire', 'spire2', 'block', 'gate', 'hoodoo', 'spire'][len(sea) % 6]; s = rng.uniform(1.6, 3.1)*(.8 if nm in ('block', 'gate') else 1); rr = (SP[nm][1]+SP[nm][0]*1.6)*s
    if r-rr < 30 or any(np.hypot(x-c[0], z-c[1]) < rr+c[2]+9 for c in cp): continue
    cp.append((x, z, rr)); sea.append([M[nm][0], round(x, 2), round(-122.5-1.2*s, 2), round(z, 2), round(rng.uniform(0, 6.28), 3), round(s, 3)])
J['sea'] = sea
void = []; cp = []
while len(void) < 24:
    t = rng.uniform(0, 6.2832); r = 22+rng.uniform(0, 1)**.75*230; x = r*np.cos(t); z = r*np.sin(t); y = rng.normal(0, 1)*(5+r*.10); s = rng.uniform(.5, 1)**2.2*3.8+.35; rr = 8*s
    if np.sqrt(x*x+y*y+z*z)-rr < 13 or any(np.sqrt((x-c[0])**2+(y-c[3])**2+(z-c[1])**2) < rr+c[2]+3 for c in cp): continue
    cp.append((x, z, rr, y)); void.append([M['drift'][0], round(x, 2), round(y, 2), round(z, 2), round(rng.uniform(0, 6.28), 3), round(s, 3)])
J['void'] = void; json.dump(J, open('assets/rocks.json', 'w'), separators=(',', ':'))
# how often does a straight launch find something? start anywhere people fight, any direction
allc = BIG+caps
def hits(x, z, a, L, bend=.176):
    best = 0; dx, dz = np.cos(a), np.sin(a); c = 0
    for q in allc:
        for t in np.linspace(-1, 1, 5):
            X = q[0]+q[2]*q[4]*t-x; Z = q[1]+q[3]*q[4]*t-z; al = X*dx+Z*dz
            if al < 8 or al > L: continue
            if abs(X*dz-Z*dx)-q[5] < al*bend: c += 1; break
    return c
for R0, R1 in ((0, 70), (70, 130), (130, 200)):
    r = []
    for _ in range(1200): t = rng.uniform(0, 6.28); q = np.sqrt(rng.uniform(R0**2, R1**2)); r.append([hits(q*np.cos(t), q*np.sin(t), a, L) for a, L in ((rng.uniform(0, 6.28), 100), (rng.uniform(0, 6.28), 170), (rng.uniform(0, 6.28), 240))])
    r = np.array(r); print(f'from {R0}-{R1} m out: something in the way', ', '.join(f'{L} m {100*(r[:, i] > 0).mean():.0f}% ({r[:, i].mean():.1f})' for i, L in enumerate((100, 170, 240))))
from PIL import Image, ImageDraw
S = 1300; W = 620; im = np.zeros((S, S, 3)); xs = np.linspace(-W, W, S); gi = lambda a: np.clip(((a/HALF*.5+.5)*(n-1)).astype(int), 0, n-1); hh = H[np.ix_(gi(xs), gi(xs))]; t = np.clip((hh+6)/90, 0, 1)[..., None]; im = np.array([150, 90, 60])*(1-t)+np.array([240, 200, 160])*t; im[LK[np.ix_(gi(xs), gi(xs))]] = [70, 120, 170]; im[hh < -100] = [40, 80, 130]; I = Image.fromarray(im.astype(np.uint8)); D = ImageDraw.Draw(I); q = lambda a: (a+W)/(2*W)*S
def dr(c, col):
    for t in np.linspace(-1, 1, 9): X = c[0]+c[2]*c[4]*t; Z = c[1]+c[3]*c[4]*t; r = c[5]/(2*W)*S; D.ellipse([q(X)-r, q(Z)-r, q(X)+r, q(Z)+r], fill=col)
for c in BIG: dr(c, (90, 40, 30))
for c, o in zip(caps, out): dr(c, {'gate': (20, 160, 90), 'fin': (30, 60, 200), 'block': (120, 20, 140)}.get(J['meshes'][o[0]]['n'], (200, 20, 20)))
I.save('tmp/v11/places.png')
