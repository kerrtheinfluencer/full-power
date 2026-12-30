# look at sounds: python3 seesound.py out.png name name ...
import sys, matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt; from sounds import *
N = sys.argv[2:]; c = 6; r = -(-len(N)//c); fig, ax = plt.subplots(r*2, c, figsize=(c*3.5, r*3.6), gridspec_kw={'height_ratios': [2.2, 1]*r}, squeeze=False)
for a in ax.ravel(): a.axis('off')
for i, n in enumerate(N):
    x = make(n); a = ax[i//c*2, i % c]; b = ax[i//c*2+1, i % c]; a.axis('on'); b.axis('on'); w = 512 if len(x) < SR else 1024; F, t, Z = ss.spectrogram(x, SR, nperseg=w, noverlap=w-w//8, nfft=2048); a.pcolormesh(t, F, 10*np.log10(Z+1e-13), vmin=-100, vmax=-42, cmap='magma', shading='auto', rasterized=True); a.set_yscale('log'); a.set_ylim(50, 16000); a.set_title(f'{n}  {len(x)/SR:.2f}s  phone {loud(x):.0f} full {loud(x, ph=False):.0f}', fontsize=9); a.tick_params(labelsize=6); b.plot(np.arange(len(x))/SR, x, lw=.4); b.set_xlim(0, len(x)/SR); b.set_ylim(-1, 1); b.tick_params(labelsize=6)
plt.tight_layout(); plt.savefig(sys.argv[1], dpi=62)
