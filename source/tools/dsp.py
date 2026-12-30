# The workbench: filters, tape saturation, layering, and a loudness meter that hears like a phone speaker
import numpy as np, scipy.signal as ss
SR = 44100
def T(d): return np.arange(int(d*SR))/SR
def R(seed): return np.random.default_rng(seed)
def lp(x, f, o=2): return ss.sosfilt(ss.butter(o, min(f, SR*.49), 'lp', fs=SR, output='sos'), x)
def hp(x, f, o=2): return ss.sosfilt(ss.butter(o, f, 'hp', fs=SR, output='sos'), x)
def sat(x, drive=2.0):                  # the thickness of tape pushed a little hard, worked out at four times the rate so it stays clean on top
    u = ss.resample_poly(x, 4, 1); return ss.resample_poly(np.tanh(drive*u), 1, 4)[:len(x)]/np.tanh(drive)
def add(a, b, at=0.0, g=1.0):
    i = int(at*SR); n = max(len(a), i+len(b)); y = np.zeros(n); y[:len(a)] = a; y[i:i+len(b)] += b*g; return y
def mix(*l):                            # layers: a sound, or (a sound, when it starts, how much of it)
    y = np.zeros(0)
    for q in l: b, at, g = (q+(0.0, 1.0)[len(q)-1:]) if isinstance(q, tuple) else (q, 0.0, 1.0); y = add(y, b, at, g)
    return y
def fit(x, d): n = int(d*SR); return x[:n] if len(x) >= n else np.pad(x, (0, n-len(x)))
def fade(x, a=.0008, b=.02): x = x.copy(); n = max(1, int(a*SR)); m = max(1, int(b*SR)); x[:n] *= np.linspace(0, 1, n); x[-m:] *= np.linspace(1, 0, m)**2; return x
def conv(x, ir): return ss.fftconvolve(x, ir)
def wet(x, ir, g): y = conv(x, ir); z = np.zeros(len(y)); z[:len(x)] = x; return z+y*g
# ---- the meter
def kweight(x, r=SR):
    f0, G, Q = 1681.974450955533, 3.999843853973347, 0.7071752369554196; K = np.tan(np.pi*f0/r); Vh = 10**(G/20); Vb = Vh**.4996667741545416; a0 = 1+K/Q+K*K; y = ss.lfilter([(Vh+Vb*K/Q+K*K)/a0, 2*(K*K-Vh)/a0, (Vh-Vb*K/Q+K*K)/a0], [1, 2*(K*K-1)/a0, (1-K/Q+K*K)/a0], x)
    f0, Q = 38.13547087602444, 0.5003270373238773; K = np.tan(np.pi*f0/r); a0 = 1+K/Q+K*K; return ss.lfilter([1, -2, 1], [1, 2*(K*K-1)/a0, (1-K/Q+K*K)/a0], y)
PHONE = np.vstack([ss.butter(4, 190, 'hp', fs=SR, output='sos'), ss.butter(2, 15000, 'lp', fs=SR, output='sos')])
def phone(x): return ss.sosfilt(PHONE, x)
def loud(x, win=.1, ph=True):           # the loudest tenth of a second, the way a phone plays it (both speakers together)
    y = kweight(phone(x) if ph else x)**2; n = int(win*SR); y = np.pad(y, (0, max(0, n-len(y)))); c = np.concatenate([[0], np.cumsum(y)]); return -.691+10*np.log10(max(1e-12, (c[n:]-c[:-n]).max()/n*2))
def level(x, target, **k): return x*10**((target-loud(x, **k))/20)
