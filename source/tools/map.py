# The Caribbean as seen from space: R = distance to the coast, G = high ground, B = shallow banks (public-domain Natural Earth coastlines)
import json, numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import distance_transform_edt as edt, gaussian_filter
LON0, LAT0 = -77.70, 17.875; W, H = 1024, 1024; SPAN = 1150.0    # km each way
def xy(lon, lat): return (lon-LON0)*np.cos(np.radians(LAT0))*111.32, -(lat-LAT0)*110.7
SS = 3; im = Image.new('L', (W*SS, H*SS), 0); dr = ImageDraw.Draw(im)
def px(c):
    x, z = xy(np.array([p[0] for p in c]), np.array([p[1] for p in c])); return list(zip((x/SPAN*.5+.5)*W*SS, (z/SPAN*.5+.5)*H*SS))
for fn in ('ne_10m_land', 'ne_10m_minor_islands'):
    for ft in json.load(open(f'tmp/geo/{fn}.json'))['features']:
        g = ft['geometry']; polys = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
        for p in polys:
            a = np.array(p[0]); 
            if a[:, 0].max() < -100 or a[:, 0].min() > -55 or a[:, 1].max() < 4 or a[:, 1].min() > 32: continue
            dr.polygon(px(p[0]), fill=255)
            for h in p[1:]: dr.polygon(px(h), fill=0)
m = np.asarray(im) > 127; km = 2*SPAN/(W*SS); d = (edt(m)-edt(~m))*km
d = d[SS//2::SS, SS//2::SS]
R = np.clip(np.sign(d)*np.sqrt(np.abs(d)/80)*0.5+0.5, 0, 1)
z, x = np.mgrid[0:H, 0:W]; X = (x+.5)/W*2*SPAN-SPAN; Z = (z+.5)/H*2*SPAN-SPAN
hill = np.zeros((H, W))
def blob(lon, lat, a, b, ang, h):
    cx, cz = xy(lon, lat); c, s = np.cos(np.radians(ang)), np.sin(np.radians(ang)); u = (X-cx)*c-(Z-cz)*s; v = (X-cx)*s+(Z-cz)*c; return h*np.exp(-(u/a)**2-(v/b)**2)
for b in ((-76.58, 18.05, 24, 9, -20, 1), (-77.6, 18.2, 40, 16, 0, .45), (-77.35, 18.1, 30, 12, 0, .4), (-76.6, 20.0, 60, 12, 0, .9), (-75.2, 20.2, 50, 16, 0, .6), (-71.0, 19.0, 110, 34, -28, 1), (-72.3, 18.4, 70, 14, -8, .9), (-73.9, 18.4, 40, 14, 0, .8), (-79.8, 21.95, 34, 12, 0, .5), (-83.6, 22.6, 46, 9, 30, .4), (-72.8, 19.6, 60, 18, -20, .7), (-86, 14.8, 150, 60, 0, .8), (-84, 10.0, 90, 40, -40, .9), (-73.6, 10.8, 40, 30, 0, 1)): hill += blob(*b)
G = np.clip(hill, 0, 1)*np.clip(d/12, 0, 1)
bank = np.zeros((H, W))
for b in ((-78.4, 23.4, 210, 70, -52, 1), (-79.2, 24.8, 70, 50, 0, 1), (-77.6, 24.6, 60, 46, -60, .8), (-78.5, 26.9, 120, 34, -12, 1), (-78.0, 17.0, 78, 34, -10, 1), (-76.0, 17.4, 22, 16, 0, .7), (-82.5, 22.3, 95, 32, 0, 1), (-79.0, 21.0, 90, 26, -36, 1), (-81.2, 21.75, 70, 22, 0, .6), (-80.0, 23.7, 34, 26, 0, .9), (-81.0, 24.9, 90, 26, 22, .7), (-83.0, 16.0, 130, 60, -20, .6), (-80.3, 16.5, 40, 26, 0, .5), (-72.0, 21.6, 50, 26, 0, .8), (-88, 17.2, 26, 90, 0, .7)): bank = np.maximum(bank, blob(*b))
rng = np.random.default_rng(2); n = gaussian_filter(rng.normal(size=(H, W)), 5); n /= n.std(); bank = np.clip((bank-.30+n*.07)/.32, 0, 1); shelf = np.clip(1+d/9, 0, 1)*.55; B = np.maximum(bank, shelf)*(d < 1.5)
im = Image.fromarray((np.dstack([R, G, B])*255).round().astype(np.uint8)); im.save('assets/map.webp', quality=90, method=6); im.save('shots/map.png'); import os; print('map', os.path.getsize('assets/map.webp'), 'coast at centre km', d[H//2, W//2], [round(float(d[H//2+k, W//2]), 1) for k in (-8, -4, -2, 0, 2, 4)])
