// the invitation screens on every shape of screen: node test/lobby.mjs
import { createRequire } from 'module'; const require = createRequire(import.meta.url); const { chromium } = require('playwright'); import { server } from './serve.mjs'; import { boards } from './boards.mjs'; import { execSync } from 'child_process';
const B = boards(), SZ = [[320, 568], [568, 320], [393, 700], [852, 330], [360, 780], [768, 1024], [1366, 768], [500, 500]], b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), c = await b.newContext({ viewport: { width: 393, height: 700 }, hasTouch: true, isMobile: true }), p = await c.newPage(); let errs = 0; p.on('pageerror', e => { if (errs++ < 5) console.log('[error]', e.stack.slice(0, 600)); });
await p.addInitScript(n => { globalThis.FP_NET = n; }, B.net); await p.goto('http://localhost:8123/full-power/'); await p.waitForSelector('#menu:not([hidden])', { timeout: 200000 });
const check = () => p.evaluate(() => { const W = innerWidth, H = innerHeight, R = [...document.querySelectorAll('button,#qr,h1,h2,#cIn,.code,#panel p')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 1 && !e.closest('[hidden]') && getComputedStyle(e).visibility !== 'hidden' && !e.closest('#pad,#hud'); }).map(e => [e, e.getBoundingClientRect()]), bad = []; for (const [e, r] of R) if (r.left < -1 || r.top < -1 || r.right > W + 1 || r.bottom > H + 1) bad.push(`${e.id || e.textContent.slice(0, 20)} off (${r.left | 0},${r.top | 0},${r.right | 0},${r.bottom | 0})`); const I = R.filter(([e]) => !e.matches('h1')); for (let i = 0; i < I.length; i++) for (let j = i + 1; j < I.length; j++) { const a = I[i][1], q = I[j][1], x = Math.min(a.right, q.right) - Math.max(a.left, q.left), y = Math.min(a.bottom, q.bottom) - Math.max(a.top, q.top); if (x > 3 && y > 6) bad.push(`${I[i][0].id || I[i][0].textContent.slice(0, 14)} on ${I[j][0].id || I[j][0].textContent.slice(0, 14)}`); } return bad; });
const S = { title: () => {}, invite: () => document.querySelector('#friend').click(), enter: () => document.querySelector('#iCode').click(), typed: () => { document.querySelector('#cIn').value = 'abc'; document.querySelector('#cJoin').click(); }, join: () => { document.querySelector('#cIn').value = 'abcd-efgh'; document.querySelector('#cJoin').click(); } }; let ok = 0, n = 0;
for (const k in S) { await p.evaluate(`(${S[k]})()`); await p.waitForTimeout(500); for (const [w, h] of SZ) { await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(350); const bad = await check(); n++; bad.length ? console.log(k, `${w}x${h}`, bad.slice(0, 4).join('; ')) : ok++; await p.screenshot({ path: `/tmp/lb_${k}_${w}x${h}.png` }); } }
console.log('fine', ok, 'of', n, 'errors', errs, 'in the address', await p.evaluate(() => location.hash)); await b.close(); B.stop(); server.close();
execSync(`python3 - <<'E'
from PIL import Image
SZ=${JSON.stringify(SZ)}; K=${JSON.stringify(Object.keys(S))}; h=250; rows=[]
for k in K:
    ims=[Image.open(f'tmp/lb_{k}_{a}x{b}.png').convert('RGB') for a,b in SZ]; ims=[i.resize((int(i.size[0]*h/i.size[1]),h),Image.LANCZOS) for i in ims]; W=Image.new('RGB',(sum(i.size[0]+4 for i in ims),h+4)); x=0
    for i in ims: W.paste(i,(x,0)); x+=i.size[0]+4
    rows.append(W)
W=Image.new('RGB',(max(r.size[0] for r in rows),sum(r.size[1] for r in rows))); y=0
for r in rows: W.paste(r,(0,y)); y+=r.size[1]
W.save('tmp/lobby.jpg',quality=86)
E`); process.exit(0);
