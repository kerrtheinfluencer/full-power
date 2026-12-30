# Close-up grain for rope, cloth, leather, metal, bone, hair and fur (one strip of tiles)
import numpy as np; from PIL import Image; from scipy.ndimage import gaussian_filter; import os
N = 256; y, x = np.mgrid[0:N, 0:N]/N
def noise(b, st=(1, 1), s=0, lo=0): r = np.random.default_rng(s); f = np.fft.fft2(r.normal(size=(N, N))); ky = np.fft.fftfreq(N)[:, None]*N*st[0]; kx = np.fft.fftfreq(N)[None]*N*st[1]; k = np.hypot(kx, ky); k[0, 0] = 1; f *= k**(-b/2)*(k >= lo); f[0, 0] = 0; a = np.fft.ifft2(f).real; return a/a.std()
def fin(h, b): h = (h-h.min())/(np.ptp(h)+1e-9); gx = (np.roll(h, -1, 1)-np.roll(h, 1, 1))*b; gy = (np.roll(h, -1, 0)-np.roll(h, 1, 0))*b; l = np.sqrt(gx*gx+gy*gy+1); return np.dstack([-gx/l*.5+.5, -gy/l*.5+.5, h])
T = [np.dstack([np.full((N, N), .5)]*2+[np.full((N, N), .7)])]
u = (x*3+y*4) % 1; st = np.sqrt(np.clip(1-(u*2-1)**2, 0, 1)); T.append(fin(st+.10*np.sin((x*3-y*2)*2*np.pi*9)*st+.05*noise(1.2, s=1), 6))                       # rope
w = 30; a = np.sin(x*2*np.pi*w)*np.sign(np.sin(y*2*np.pi*w/2+1e-6)); b = np.sin(y*2*np.pi*w)*np.sign(np.sin(x*2*np.pi*w/2+1e-6)); T.append(fin(np.maximum(np.abs(np.sin(x*np.pi*w))*(((x*w).astype(int)+(y*w).astype(int)) % 2), np.abs(np.sin(y*np.pi*w))*(((x*w).astype(int)+(y*w).astype(int)+1) % 2))+.25*noise(2.4, s=2)*.5, 2.6))   # weave
c = np.random.default_rng(3).random((420, 2)); d1 = np.full((N, N), 9.); d2 = d1.copy()
for p in c: dx = np.abs(x-p[0]); dx = np.minimum(dx, 1-dx); dy = np.abs(y-p[1]); dy = np.minimum(dy, 1-dy); d = np.hypot(dx, dy); d2 = np.where(d < d1, d1, np.minimum(d2, d)); d1 = np.minimum(d1, d)
T.append(fin(np.clip((d2-d1)*60, 0, 1)**.6+.30*noise(2.6, s=4)*.5, 3.0))                                      # leather
c = np.random.default_rng(6).random((60, 2)); h = np.zeros((N, N))
for p in c: dx = np.abs(x-p[0]); dx = np.minimum(dx, 1-dx); dy = np.abs(y-p[1]); dy = np.minimum(dy, 1-dy); h = np.minimum(h, -.9+(np.hypot(dx, dy)/.085)**2)
T.append(fin(h+.12*noise(1.6, s=7)-.35*(np.abs(noise(2.2, (1, .15), 8)) < .05), 5))                             # beaten metal
T.append(fin(.6*noise(2.4, (1, .5), 9)*.5-1.1*np.clip(1-np.abs(noise(3, (.5, 1), 10))/.06, 0, 1)+.10*noise(1, s=11), 3.4))   # bone
T.append(fin(noise(1.7, (.16, 1), 12, 3)+.5*np.sin((y*6+.12*noise(3, s=13))*2*np.pi), 3.4)); T.append(fin(noise(1.4, (.07, 1), 14, 4), 3.4))    # locs, fur
im = Image.fromarray((np.vstack(T)*255).clip(0, 255).astype(np.uint8)); im.save('assets/trims.webp', quality=86, method=6); im.save('shots/trims.png'); print('trims', os.path.getsize('assets/trims.webp'))
