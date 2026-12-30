# Goes and gets every recording the sounds and the music are made from: python3 tools/fetch.py -> rec/*.wav
# tools/recordings.json says where each one lives and who made it. Needs ffmpeg
import json, os, subprocess, sys, tarfile, io, urllib.parse, urllib.request, concurrent.futures as cf
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = sys.argv[1] if len(sys.argv) > 1 else HERE+'/../rec'; os.makedirs(OUT, exist_ok=True); R = json.load(open(HERE+'/recordings.json'))['recordings']; want = {n: r['from'] for n, r in R.items() if not os.path.exists(f'{OUT}/{n}.wav')}
def grab(u):
    for k in range(4):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'full-power'}), timeout=120).read()
        except Exception as e: err = e
    raise err
def keep(n, b): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '-', '-ac', '1', '-ar', '44100', '-c:a', 'pcm_s16le', f'{OUT}/{n}.wav'], input=b, check=True)
packs = {}
for n, f in want.items():
    if f.startswith('npm:'): a, v = f[4:].rsplit('@', 1); v, p = v.split('/', 1); packs.setdefault((a, v), {}).setdefault('package/'+p, []).append(n)
for (a, v), files in packs.items():      # one download for each collection; only the files we use are ever opened
    t = tarfile.open(fileobj=io.BytesIO(grab(f"https://registry.npmjs.org/{a}/-/{a.split('/')[-1]}-{v}.tgz")))
    for p, names in files.items(): b = t.extractfile(p).read(); [keep(n, b) for n in names]
def one(q): n, f = q; o, r, p = f[4:].split('/', 2); keep(n, grab(f'https://raw.githubusercontent.com/{o}/{r}/master/{urllib.parse.quote(p)}')); return 1
with cf.ThreadPoolExecutor(8) as x: list(x.map(one, [(n, f) for n, f in want.items() if f.startswith('git:')]))
have = sum(os.path.exists(f'{OUT}/{n}.wav') for n in R); print(have, 'of', len(R), 'recordings in', os.path.relpath(OUT)); sys.exit(have != len(R))
