// How close does a small picture made big come to the real thing? The same fight painted three ways: full size, small the old way, small through Clear: node test/clear.mjs
import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('playwright'); import fs from 'fs'; import { execFileSync } from 'child_process';
const OW = 1280, OH = 590, K = +process.argv[2] || .5, b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); let errs = 0; fs.mkdirSync('shots', { recursive: true });
const shot = async (name, q, k) => { const p = await b.newPage({ viewport: { width: OW, height: OH } }); p.on('pageerror', e => { errs++; console.log('[error]', e.stack.slice(0, 500)); }); p.on('console', m => { if (m.type() === 'error' && errs++ < 4) console.log('[page]', (m.text().match(/ERROR: [^\n]*/g) || [m.text().slice(0, 500)]).slice(0, 5).join(' | ')); });
  await p.addInitScript(() => { let s = 7; Math.random = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }); await p.goto('about:blank'); await p.setContent('<!doctype html><body></body>'); await p.addScriptTag({ path: 'dist/dev5.js' });
  await p.evaluate(([W, H, k, q]) => window.boot(W, H, { reflect: .3, cloudScale: .3, cloudSteps: 24, grain: 0, ...q }, ['volt', 'nyxara']).then(() => { g.G.size(W * k, H * k, W, H); g.G.post.uGrain.value = 0; }), [OW, OH, k, q]);
  for (const [tag, pre, js] of [['still', 50, '[0,0]'], ['moving', 26, 't<400?[P(0,1,.4),P(0,-1,0)]:[0,0]'], ['fire', 40, '[P(1,0,0),P(8,0,0)]']]) { await p.evaluate(([pre, js]) => { let s = 7; Math.random = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; window.open_([{ el: 1, team: 0, x: -84, z: 30 }, { el: 2, team: 1, x: -76, z: 32 }], { x: -82, z: 30, seed: 5, noIntro: true }); const f = new Function('t', 'P', 'return ' + js); for (let i = 0; i < pre; i++) g.frame(1 / 60, () => f(i, packE)); g.G.r.getContext().finish(); }, [pre, js]); await p.screenshot({ path: `shots/clear_${tag}_${name}.png`, timeout: 200000 }); } await p.close(); };
await shot('full', { msaa: 4 }, 1); await shot('old', { msaa: 4 }, K); await shot('new', { clear: 1 }, K); await b.close();
console.log(execFileSync('python3', ['-I', '-c', `
from PIL import Image; import math
import numpy as np
for t in ('still','moving','fire'):
    a=np.asarray(Image.open('shots/clear_%s_full.png'%t).convert('RGB')).astype(float); r=[]
    for n in ('old','new'):
        b=np.asarray(Image.open('shots/clear_%s_%s.png'%(t,n)).convert('RGB')).astype(float); d=((a-b)**2).mean(); ga=np.abs(np.diff(a.mean(2),axis=1)).mean(); gb=np.abs(np.diff(b.mean(2),axis=1)).mean(); r.append('%s %.2f dB detail %.0f%%'%(n,10*math.log10(65025/d),gb/ga*100))
    print(t.ljust(7),' | '.join(r))
`]).toString()); console.log(errs ? 'WRONG' : 'all good'); process.exit(errs ? 1 : 0);
