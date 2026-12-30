# The music, our own tune, played by a real orchestra one recorded note at a time: python3 tools/music.py -> assets/music.mp3 and assets/music.json
# E minor, 146 beats a minute. Low strings and war drums, horns with the tune, and a zither over the top. A letter is a key above
# the root counted in half steps (0-9, then a, b, c...), a dot is a rest, and a dash holds the note before it
import sys, os, json, subprocess, numpy as np
from tape import *
from notes import NOTES
BPM = 146; S16 = 60/BPM/4; BAR = 16*S16; E = 40; TAIL = 1.5
g0 = R(7)
TIM = {'1': 41, '2': 47, '3': 49, '4': 52, '5': 55}
@lru_cache(None)
def start(n, at):                        # where the note really begins: fast for a struck one, part of the way up the swell for a bowed or blown one
    x = rec(n); e = np.sqrt(np.convolve(x[:int(1.2*SR)]**2, np.ones(220)/220, 'same')); return max(0, int(np.argmax(e > at*e.max()))-int(.004*SR))
@lru_cache(None)
def key(fam, k, d, at, b):               # one note, as long as you need it, in tune
    z = NOTES[fam]; real = lambda q: TIM[q] if fam == 'tim' else int(q.rstrip('b')); q = min(z, key=lambda q: (abs(real(q)-k)+(.3 if real(q) > k else 0), q)); n = ('p_tim' if fam == 'tim' else fam+'_')+q
    r = 2**((k-real(q)-z[q]/100)/12); x = rec(n); i = start(n, at); y = speed(x[i:i+int((d+b)*r*SR)+400], r)[:int((d+b)*SR)]; return fade(y, .002, b)
@lru_cache(None)
def key2(fam, k, d, at, b):              # the same note, played a second time
    z = NOTES[fam]; q = min((q for q in z if q.endswith('b')), key=lambda q: abs(int(q[:-1])-k), default=None)
    if q is None or abs(int(q[:-1])-k) > 4: return key(fam, k, d, at, b)
    r = 2**((k-int(q[:-1])-z[q]/100)/12); n = fam+'_'+q; x = rec(n); i = start(n, at); y = speed(x[i:i+int((d+b)*r*SR)+400], r)[:int((d+b)*SR)]; return fade(y, .002, b)
@lru_cache(None)
def speak(fam, k, at):                   # how long after it begins do you hear it? Every player starts that much early, the way real ones do
    x = phone(key(fam, k, .4, at, .05)); e = np.sqrt(np.convolve(x**2, np.ones(220)/220, 'same'))[:int(.3*SR)]; return min(.13, float(np.argmax(e > .6*e.max()))/SR)
@lru_cache(None)
def hall(seed):                          # the room they're sitting in
    t = T(2.0); r = R(seed); y = r.normal(size=len(t))*(.65*np.exp(-6.9*t/1.25)+.35*np.exp(-6.9*t/2.0)); y = hp(lp(y, 5200, 1), 230, 1)
    for q in r.uniform(.011, .07, 14): y[int(q*SR)] += r.uniform(-1, 1)*4
    return np.pad(y/np.sqrt((y**2).sum()), (int(.016*SR), 0))
class Page:                              # two sides, and how much of each player goes to the room
    def __init__(s, bars, half=1): s.d = bars*BAR*half; n = int((s.d+TAIL)*SR); s.dry = np.zeros((2, n)); s.room = np.zeros(n); s.half = half
    def lay(s, x, t, v, pan, w):
        i = int(max(0, t)*SR); m = min(len(x), s.room.size-i)
        if m <= 0: return
        a = (pan+1)*np.pi/4; s.dry[0, i:i+m] += x[:m]*v*np.cos(a)*1.41; s.dry[1, i:i+m] += x[:m]*v*np.sin(a)*1.41; s.room[i:i+m] += x[:m]*v*w
    def at(s, bar, step): return (bar*16+step)*S16*s.half
    def tune(s, fam, bars, base, v, pan, w, at=.35, b=.09, long=1.0, first=0, short=None):   # a line of notes. bars: strings of 16
        line = ''.join(bars); hold = None
        for i, c in enumerate(line):
            if c in '.-': continue
            n = 1
            while i+n < len(line) and line[i+n] == '-': n += 1
            k = base+int(c, 36); d = n*S16*s.half*long if short is None else short; t = s.at(first, i)-speak(fam, k, at)+g0.normal()*.003; vv = v*(1.12 if i % 8 == 0 else 1 if i % 4 == 0 else .88)*g0.uniform(.93, 1.07); f = key2 if i//2 % 2 else key; q = f(fam, k, round(d, 3), at, b); s.lay(q/loudof(fam, k), t, vv, pan, w)
    def hits(s, name, bars, v, pan, w, r=1.0, hold=None, tau=.1, first=0, d=1.4, t0=0.0):    # a line of blows. X hard, x less, o hardly
        for i, c in enumerate(''.join(bars)):
            if c in '.-': continue
            n = name if isinstance(name, str) else name[i//2 % len(name)]; q = blow(n, d, r, hold, tau); s.lay(q, s.at(first, i)+t0+g0.normal()*.0025, v*{'X': 1, 'x': .62, 'o': .34}[c]*g0.uniform(.92, 1.06), pan, w)
    def done(s, wetness=.30):
        x = s.dry+np.stack([conv(s.room, hall(3))[:s.room.size], conv(s.room, hall(4))[:s.room.size]])*wetness; return np.stack([hp(q, 34, 2) for q in x])
@lru_cache(None)
def loudof(fam, k): x = key(fam, k, .4, .35 if fam not in ('cel', 'cb', 'vs', 'vi', 'zi', 'tb', 'ts', 'tim') else .12, .05); return max(1e-3, np.sqrt((hp(x[:int(.3*SR)], 60)**2).mean())*4)    # so every key on every instrument starts out equally loud
SPOT = dict(p_bdf1=.09, p_bdf2=.09, p_bdrum3=.09, p_tenl1=.03, p_tenl2=.02, p_tenl3=.03, p_tenh1=.02, p_tenh2=.02, p_tenh3=.02, p_cr1=.013, p_cr2=.1, p_cr3=.03, p_gong1=.03, p_vk=.012, p_vsn=.012, p_vsn2=.012, p_sn1=.01, p_sn3=.01, p_hhc1=.004, p_hhc2=.004, p_hhl=.004, p_shd=.03, p_shu=.0, p_frame=.004, p_clap1=.0, p_anv2=.011, p_brk1=.01, p_sus=.03)
@lru_cache(None)
def blow(n, d, r, hold, tau): x = hitat(n, SPOT[n], d, r, hold, tau, b=.12); return x/np.abs(x[:int(.25*SR)]).max()*.9
CH = {'E': (0, 'm'), 'C': (8, 'M'), 'D': (10, 'M'), 'G': (3, 'M'), 'A': (5, 'm'), 'B': (7, 'M')}
def tri(c, lowest): r, q = CH[c]; t = [r, r+(3 if q == 'm' else 4), r+7]; return sorted(k+12*((lowest-k+11)//12) for k in t)        # a chord with nothing below 'lowest'
VERSE, BRIDGE = 'EECDEEAB', 'CDEGCDBB'
#          the horns' tune, over the verse. 0 is the E above middle C, minus an octave
TUNE = ['0-----7---------', '5---3---2---3---', '0-----8---------', '7---5---2---5---', '7-----c---------', 'a---7---5---7---', '8-----c-----a---', 'b-------7-------']
HIGH = ['c---f---j-------', 'e---a---h---f---', 'c---7---c---f---', 'a---e---j---h---', 'k-----j---f-----', 'h-----f---e-----', 'b---e---j---h---', 'f-------b-------']      # and over the bridge, higher
ZITHER = ['c..7..8.7.3.2.3.', '0...3.7.c...e.f.', 'f..c..8.c...8.7.', '5..a..e.h...f.e.', 'c..7..8.7.3.7.8.', '7...3.2.0...7...', '8..c..h.f.c.8.5.', '7..b..e.j.......']
def ostinato(p, chords, v, shape_='0.0070.0a0.70.7.', first=0):   # low strings, driving. Digits here: 0 root, 7 fifth, c octave, a the step below it
    for b, c in enumerate(chords):
        r = CH[c][0]; r = r-12 if r > 5 else r; line = shape_
        if c in 'BCDG': line = line.replace('a', 'c')
        p.tune('cel', [line], E+r, v, .34, .5, .30, .05, first=first+b, short=.17); p.tune('cb', [line.replace('7', '0').replace('a', '0').replace('c', '0')], E+r-12 if E+r-12 >= 28 else E+r, v*.9, .5, .45, .30, .05, first=first+b, short=.19)
def arps(p, chords, v, fam='vi', lowest=16, pan=-.18, shape_='0121012101210121', first=0):    # the middle of the orchestra, never still
    for b, c in enumerate(chords): t = tri(c, lowest); p.tune(fam, [''.join('.' if q == '.' else np.base_repr((t[int(q)] if int(q) < 3 else t[0]+12)-lowest, 36).lower() for q in shape_)], E+lowest, v, pan, .55, .30, .05, first=first+b, short=.14)
def pads(p, chords, v, lowest=12, fams=(('va', -.1), ('va', .15), ('vl', -.45)), at=.4, first=0, ring_=1.0):
    for b, c in enumerate(chords):
        for (fam, pan), k in zip(fams, tri(c, lowest)): p.lay(key(fam, E+k, round(BAR*p.half*ring_, 3), at, .3)/loudof(fam, E+k), p.at(first+b, 0)-.05, v, pan, .8)
def lows(p, chords, v, fam='tl', first=0, pat='0---------------', off=0, pan=.3, fifth=True):       # trombones, on the root and the fifth
    for b, c in enumerate(chords):
        r = CH[c][0]; r = r-12 if r > 5 else r; p.tune(fam, [pat], E+r+off, v, pan, .7, .3, .10, first=first+b)
        if fifth: p.tune(fam, [pat], E+r+7+off, v*.8, pan+.12, .7, .3, .10, first=first+b)
def kettle(p, chords, pat, v, first=0):
    for b, c in enumerate(chords): r = CH[c][0]; r = r-12 if r > 9 else r; p.tune('tim', [pat], E+r, v, -.2, .6, .08, .3, first=first+b, short=.5)
def war(p, bars, a, b, c, v=1.0, first=0):         # three kinds of drum, big to small
    p.hits(('p_bdf1', 'p_bdf2'), [a]*bars, 1.15*v, 0, .35, 1.0, .25, .25, first); p.hits(('p_tenl1', 'p_tenl2', 'p_tenl3'), [b]*bars, .78*v, -.25, .4, .92, .16, .14, first); p.hits(('p_tenh1', 'p_tenh2', 'p_tenh3'), [c]*bars, .52*v, .3, .4, 1.0, .10, .10, first)
def crash(p, bar, v=.34, step=0, n='p_cr1', pan=.35): p.lay(blow(n, 2.6, 1.0, .5, .8), p.at(bar, step), v, pan, .3)
def rise(p, end, v=.35, n='p_sw1'): x = rec(n); k = int(np.argmax(np.convolve(np.abs(x), np.ones(4410)/4410, 'same'))); i = max(0, k-int(1.3*SR)); y = fade(x[i:k+int(.08*SR)], .05, .08); p.lay(y/np.abs(y).max(), p.at(end, 0)-(k-i)/SR, v, -.3, .3)
def fill(p, bar, v=1.0): p.hits(('p_tenl1', 'p_tenl2', 'p_tenl3'), ['X.x.X.x.X.xxXxXx'], .62*v, -.2, .4, .92, .16, .14, bar); p.hits(('p_tenh1', 'p_tenh2'), ['..x...x.x.X.xXxX'], .45*v, .3, .4, 1.0, .1, .1, bar); p.hits('p_bdf1', ['X.....X.....X...'], .9*v, 0, .35, 1.0, .25, .25, bar)

def one():                               # the drums and the low strings arrive, and the zither
    p = Page(8); ostinato(p, VERSE, .30); war(p, 7, 'X.....x...X.....', 'X..x..X.x..X..x.', '..x..x.x..x..xoo'); fill(p, 7); arps(p, VERSE[4:], .13, first=4); lows(p, VERSE, .30, pat='0-----........0-', fifth=True); kettle(p, VERSE, '0.....0.......0.', .34)
    p.tune('zi', ZITHER, E+24, .42, .15, .5, .10, .9, short=.55); pads(p, VERSE[4:], .12, first=4); crash(p, 0, .42); crash(p, 4, .26, n='p_cr3', pan=-.3); rise(p, 8, .3); p.hits('p_shd', ['..x...x...x...x.']*8, .10, -.5, .2); return p
def two():                               # the horns have the tune
    p = Page(8); ostinato(p, VERSE, .28, '0.00700a0.0070c.'); war(p, 7, 'X.....x.x.X...x.', 'X..x..X.x..X..x.', '..x..x.x..x..xoo', .95); fill(p, 7); arps(p, VERSE, .14); lows(p, VERSE, .26, pat='0-------0-------'); kettle(p, VERSE, '0.......0.....0.', .32)
    p.tune('hn', TUNE, E+12, .46, -.35, .9, .30, .16); p.tune('tl', TUNE, E, .26, .25, .7, .30, .14); p.hits('p_vsn', ['........X......o']*7, .46, .08, .5, 1.0, .14, .12); pads(p, VERSE, .11, lowest=24, fams=(('vl', -.5), ('vl', -.35), ('vl', -.2))); crash(p, 0, .44); crash(p, 4, .3, n='p_cr3', pan=-.3); rise(p, 8, .34); return p
def three():                             # the bridge: it opens up, the trumpets on top
    p = Page(8); ostinato(p, BRIDGE, .27, '0.00c.0070.0c.0.'); war(p, 7, 'X.x...x.X.x...x.', 'X..xx.X.X..xx.X.', 'x.xxx.xxx.xxx.xx', .95); fill(p, 7, 1.05); arps(p, BRIDGE, .15, 'vs', 24, -.4, '0121312101213121'); lows(p, BRIDGE, .30, pat='0-----0---0-----'); kettle(p, BRIDGE, '0...0...0...0.0.', .30)
    p.tune('tp', HIGH, E+12, .44, .3, .8, .3, .13); p.tune('hn', HIGH, E, .30, -.35, .9, .30, .15); p.hits('p_vsn', ['....X..o....X..o']*7, .46, .08, .5, 1.0, .14, .12); pads(p, BRIDGE, .13, lowest=24, fams=(('vl', -.55), ('vl', -.4), ('vl', -.25))); [crash(p, b, .4 if b % 4 == 0 else .24, n=('p_cr1', 'p_cr3')[b//2 % 2], pan=(.35, -.35)[b//2 % 2]) for b in (0, 2, 4, 6)]; rise(p, 8, .38); return p
def four():                              # somebody's nearly down: everyone, all at once
    p = Page(8); ostinato(p, VERSE, .30, '0000c0007000a070'); war(p, 7, 'X..X..X.X..X..X.', 'X.xxX.xxX.xxX.xx', 'xxxxXxxxXxxxXxxx', 1.0); fill(p, 7, 1.1); arps(p, VERSE, .17, 'vs', 24, -.4, '0123210301232103'); lows(p, VERSE, .32, pat='0-0---0-0-0---0-'); kettle(p, VERSE, '0.0...0.0.0...0.', .32)
    p.tune('tp', TUNE, E+24, .34, .3, .8, .3, .13); p.tune('hn', TUNE, E+12, .42, -.35, .9, .30, .15); p.tune('tl', TUNE, E, .24, .25, .7, .30, .14); p.hits('p_vsn', ['....X..x....X.xo']*7, .50, .08, .5, 1.0, .14, .12); p.hits('p_anv2', ['X...............', '................']*4, .07, .4, .6, .75, .1, .2); pads(p, VERSE, .16, lowest=24, fams=(('vl', -.55), ('vl', -.4), ('vl', -.25))); [crash(p, b, .42 if b % 4 == 0 else .26, n=('p_cr1', 'p_cr3')[b//2 % 2], pan=(.35, -.35)[b//2 % 2]) for b in (0, 2, 4, 6)]; rise(p, 8, .4); return p
def calm():                              # the menus: half the speed, the strings held, the zither by itself, then a horn a long way off
    p = Page(8, 2); pads(p, VERSE, .30, lowest=12, fams=(('va', -.15), ('va', .2), ('vl', -.45)), ring_=1.0); [p.tune('cl', ['0---------------'], E+(CH[c][0]-12 if CH[c][0] > 5 else CH[c][0]), .30, .3, .7, .35, .3, first=b) for b, c in enumerate(VERSE)]; [p.tune('cs', ['0---------------'], 28+CH[c][0], .22, .4, .6, .35, .3, first=b) for b, c in enumerate(VERSE)]
    slow = ['c.....8.7...3...', '0...3...7.......', 'c.....8.c...8...', 'a...e...h...e...', 'c.....8.7...3...', '7...3...0.......', '8...c...f...c...', '7...b...e.......']; p.tune('zi', slow, E+24, .50, .18, .7, .10, 1.3, short=1.5); p.tune('hn', ['................']*4+TUNE[4:], E+12, .15, -.4, 1.2, .35, .3)
    p.hits(('p_bdf2', 'p_bdf1'), ['X.........x.....', 'x...............']*4, .34, 0, .5, .85, .4, .4); p.hits(('p_tenh1', 'p_tenh2'), ['......o.......o.']*8, .28, .35, .6); p.lay(blow('p_gong1', 5.5, .69, 1.5, 1.2), 0, .16, 0, .4); return p
def brassy(p, notes, bar, step, n, v): [p.tune('tl' if k < 12 else 'tp', ['0'+'-'*(n-1)], E+k, v*(1 if k >= 12 else .9), .1+.03*i, .8, .3, .2, first=bar+step/16) for i, k in enumerate(notes)]; [p.tune('hn', ['0'+'-'*(n-1)], E+k, v*.8, -.35, .9, .3, .2, first=bar+step/16) for k in notes if 3 <= k <= 20]
def won():                               # three steps up and into the light
    p = Page(2.6)
    for i, (k, st) in enumerate((((0, 7, 12, 15), 0), ((3, 10, 15, 19), 4), ((5, 12, 17, 21), 8))): brassy(p, k, 0, st, 3, .34); p.hits('p_tenl1', ['X'], .7, -.2, .4, .92, .16, .14, st/16); p.hits('p_bdf1', ['X'], .8, 0, .4, 1.0, .25, .25, st/16)
    brassy(p, (0, 7, 12, 16, 19, 24), 1, 0, 20, .36); [p.lay(key(f, E+k, 2.2, .4, .5)/loudof(f, E+k), p.at(1, 0)-.03, .22, q, .8) for f, k, q in (('vl', 28, -.5), ('vl', 31, -.4), ('vl', 36, -.3), ('va', 24, .1))]; crash(p, 1, .55); p.hits('p_bdrum3', ['X'], .95, 0, .4, .9, .5, .5, 1, 2.4); p.tune('tim', ['0'], E, .5, -.2, .6, .08, .8, first=1, short=1.4); p.hits(('p_tenl1', 'p_tenl2'), ['..............xx'], .5, -.2, .4, .92, .16, .14, 0); p.tune('zi', ['..0.4.7.c.g.j.o.'], E+24, .36, .3, .6, .1, .9, first=1, short=1.2); rise(p, 1, .4); return p
def lost():                              # the same three, going the other way
    p = Page(2.8); [p.lay(key(f, E+k, 3.4, .4, .9)/loudof(f, E+k), 0, v, q, .8) for f, k, q, v in (('cl', 0, .3, .34), ('cl', 7, .35, .24), ('va', 15, -.1, .24), ('va', 19, .1, .2), ('cs', -12, .4, .26))]; p.hits('p_bdrum3', ['X'], .95, 0, .5, .75, .5, .6, 0, 2.6); p.lay(blow('p_gong1', 4.0, .69, 1.0, 1.0), 0, .26, 0, .4); p.tune('hn', ['7-------5---3---', '2---0-----------'], E+12, .26, -.35, 1.1, .35, .3); p.tune('zi', ['....f.....e.....', 'c...............'], E+24, .46, .2, .8, .1, 1.4, short=1.6); p.tune('tim', ['0'], E, .4, -.2, .6, .08, .8, first=0, short=1.4); return p
PARTS = [('one', one), ('two', two), ('three', three), ('four', four), ('calm', calm), ('won', won), ('lost', lost)]
def finish(x, db):                       # hold the peaks, set the level
    def lu(z): y = np.stack([kweight(q) for q in z]); n = int(.4*SR); e = (y**2).sum(0); c = np.concatenate([[0], np.cumsum(e)]); b = (c[n:]-c[:-n])[::n//4]/n; b = b[b > b.max()*.03]; return -.691+10*np.log10(b.mean())
    for _ in range(3):
        x = x*10**((db-lu(x))/20); e = np.abs(x).max(0); m = int(.004*SR); from_ = ss.maximum_filter1d(e, 2*m) if hasattr(ss, 'maximum_filter1d') else __import__('scipy.ndimage', fromlist=['x']).maximum_filter1d(e, 2*m); gain = np.minimum(1, .80/np.maximum(from_, 1e-6)); gain = np.convolve(np.pad(gain, m, 'edge'), np.hanning(2*m+1)/np.hanning(2*m+1).sum(), 'same')[m:-m]; x = x*gain
    return x
def build(only=None): return {n: finish(f().done(), -15 if n != 'calm' else -17) for n, f in PARTS if not only or n in only}
def pack(q=6, rate=32000):
    out = [np.zeros((2, int(.60*SR)))]; out[0][:, int(.05*SR)] = .95; at = int(.6*SR); J = {}; beats = dict(one=8, two=8, three=8, four=8, calm=16)
    for n, x in build().items(): J[n] = [round(at/SR, 5), round(x.shape[1]/SR, 5), round(beats.get(n, 0)*BAR, 5)]; out += [x, np.zeros((2, int(.05*SR)))]; at += x.shape[1]+int(.05*SR)
    x = np.concatenate(out, 1); raw = (np.clip(x.T, -1, 1)*32767).astype('<i2').tobytes(); here = HERE+'/../assets/'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '2', '-i', '-', '-ar', str(rate), '-c:a', 'libmp3lame', '-q:a', str(q), '-map_metadata', '-1', here+'music.mp3'], input=raw, check=True)
    json.dump({'click': .05, 'at': J}, open(here+'music.json', 'w'), separators=(',', ':')); print(len(J), 'pieces', round(at/SR, 1), 's', os.path.getsize(here+'music.mp3')//1024, 'KB')
if __name__ == '__main__': pack(*(int(a) for a in sys.argv[1:3]))
