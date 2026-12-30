# The recordings, and the razor blade they're cut with. Nothing in the game is made by a computer from nothing: it all starts here, and
# nearly all of it as something somebody held a microphone up to. tools/recordings.json says who, and tools/fetch.py goes and gets them
import os, numpy as np, scipy.signal as ss, scipy.io.wavfile as wavfile
from functools import lru_cache
from fractions import Fraction
from dsp import *
HERE = os.path.dirname(os.path.abspath(__file__)); BOX = os.environ.get('REC', HERE+'/../rec')+'/'; USED = {}
@lru_cache(None)
def rec(n): r, x = wavfile.read(BOX+n+'.wav'); assert r == SR and x.ndim == 1, n; x = x.astype(float)/32768; USED[n] = len(x)/SR; return hp(x-x.mean(), 24, 2)
def speed(x, r):                         # slower is lower and bigger, the way tape does it
    if abs(r-1) < 1e-3: return x
    f = Fraction(1/r).limit_denominator(120); return ss.resample_poly(x, f.numerator, f.denominator)
def bend(x, r0, r1, p=1.0): n = len(x); u = np.linspace(0, 1, n)**p; at = np.cumsum(r0*(r1/r0)**u); at = at[at < n-2]; i = at.astype(int); f = at-i; return x[i]*(1-f)+x[i+1]*f   # speed that changes on the way
def attack(n, t):                        # the exact moment of the blow nearest to t
    x = rec(n); i = max(0, int((t-.05)*SR)); e = np.sqrt(np.convolve(x[i:i+int(.1*SR)]**2, np.ones(44)/44, 'same')); p = q = int(np.argmax(e))
    while q > 0 and p-q < .016*SR and e[q] > .2*e[p]: q -= 1
    return i+q
def cut(n, t=0.0, d=9.0, r=1.0, a=.004, b=.04): x = rec(n); i = int(t*SR); return fade(speed(x[i:i+int(d*r*SR)], r), a, b)
def hitat(n, t, d=9.0, r=1.0, hold=None, tau=.05, pre=.0012, b=.02):   # starts on the blow. hold and tau: how long before a hand closes on it
    x = rec(n); i = max(0, attack(n, t)-int(pre*r*SR)); x = fade(speed(x[i:i+int(d*r*SR)], r), .0006, b); return x if hold is None else x*shut(len(x), hold, tau)
def shut(n, hold, tau): t = np.arange(n)/SR; return np.exp(-np.maximum(0, t-hold)/tau)
def shape(x, *k): return x*np.interp(np.arange(len(x))/SR, [q[0] for q in k], [q[1] for q in k])
def die(x, tau): return x*np.exp(-np.arange(len(x))/SR/tau)
def grow(x, p=1.0, a=0.0): return x*(a+(1-a)*np.linspace(0, 1, len(x)))**p
def back(x): return x[::-1].copy()
def loop(x, d, over=.25):                # make a stretch of tape join up with itself
    n = int(d*SR); m = int(over*SR); x = x[:n+m]; u = np.linspace(0, 1, m); y = x[:n].copy(); y[:m] = x[:m]*np.sin(u*np.pi/2)+x[n:n+m]*np.cos(u*np.pi/2); return y
def even(x, win=.35, k=.8): e = np.sqrt(np.convolve(x**2, np.ones(int(win*SR))/int(win*SR), 'same'))+1e-6; return x*(e.mean()/e)**k      # iron out the loud and quiet stretches
def notch(x, f, q=6): b, a = ss.iirnotch(f, q, SR); return ss.lfilter(b, a, x)
def quiet_lines(x, above=600, by=2.2):   # take out anything that stands there whistling: narrow peaks that stick up out of what's around them
    n = len(x); m = max(n, SR); X = np.fft.rfft(x, m); f = np.fft.rfftfreq(m, 1/SR); w = max(3, int(5*m/SR)); M = np.sqrt(np.convolve(np.abs(X)**2, np.ones(w)/w, 'same')); st = max(1, int(8*m/SR)); k = M[::st]; med = np.interp(np.arange(len(M)), np.arange(0, len(M), st), ss.medfilt(k, 41)); g = np.where(f > above, np.minimum(1, by*med/(M+1e-12)), 1); return np.fft.irfft(X*g, m)[:n]
@lru_cache(None)
def outside():                           # what the open air does to a bang: the end of a real gunshot, with the shot itself cut off
    x = rec('o_gunshot-1'); i = attack('o_gunshot-1', 2.04); y = x[i+int(.018*SR):i+int(1.25*SR)].copy(); y *= np.exp(-np.arange(len(y))/SR/.55); y = hp(fade(y, .004, .2), 170, 1); return np.pad(y/np.sqrt((y**2).sum()), (int(.012*SR), 0))
@lru_cache(None)
def inside():                            # the same from a handclap in a room
    x = rec('p_clap1'); i = attack('p_clap1', .0); y = x[i+int(.012*SR):i+int(.6*SR)].copy(); y = hp(fade(y, .003, .15), 200, 1); return np.pad(y/np.sqrt((y**2).sum()), (int(.008*SR), 0))
def air(x, g, d=None): y = wet(x, outside(), g*np.sqrt(SR/1500)); return y if d is None else fit(y, d)
def indoors(x, g, d=None): y = wet(x, inside(), g*np.sqrt(SR/1500)); return y if d is None else fit(y, d)
def grain(n, a, b, d, r=1.0, w=.16, s=1): # as much of a texture as you like, out of a short stretch of it
    x = speed(rec(n)[int(a*SR):int(b*SR)], r); m = min(int(w*SR), len(x)-2); g = R(s); y = np.zeros(int(d*SR)+2*m); W = np.hanning(m)
    for k in range(0, len(y)-m, m//3): j = g.integers(0, len(x)-m); y[k:k+m] += x[j:j+m]*W*.67
    return y[m:m+int(d*SR)]
