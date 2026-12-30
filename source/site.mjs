// Builds the hosted page: node site.mjs [folder]
// The same game as the one-file version, cut into pieces a browser can keep, plus what a phone needs to put it on the Home Screen.
import { build } from 'esbuild'; import fs from 'fs'; import path from 'path'; import { deflateSync } from 'fflate'; import { createHash } from 'crypto'; import { RULES } from './rules.mjs';
const OUT = process.argv[2] || 'dist/site', HOME = 'https://kerrtheinfluencer.github.io/full-power/', names = [], pk = { name: 'pack', setup(b) { b.onLoad({ filter: /assets\/.*\.(bin|webp|wasm|mp3)$/ }, a => { const n = path.basename(a.path); if (!names.includes(n)) names.push(n); return { contents: `export default globalThis.FILES(${JSON.stringify(n)})`, loader: 'js' }; }); } };
const opt = { bundle: true, format: 'iife', minify: true, write: false, target: ['es2020', 'safari15'], legalComments: 'none', logLevel: 'warning' }, pre = await build({ ...opt, entryPoints: ['src/unpack.js'] }), r = await build({ ...opt, entryPoints: ['src/main.js'], plugins: [pk], define: { ONLINE: 'true', RULES: RULES() } });
const head = [], parts = []; let off = 0; for (const n of names) { const b = fs.readFileSync('assets/' + n); head.push([n, off, b.length]); parts.push(b); off += b.length; } const H = Buffer.from(JSON.stringify(head)), L = Buffer.alloc(4); L.writeUInt32LE(H.length); const data = Buffer.from(deflateSync(Buffer.concat([L, H, ...parts]), { level: 9, mem: 12 })), js = Buffer.from(pre.outputFiles[0].text + '\n' + r.outputFiles[0].text), tag = b => createHash('sha256').update(b).digest('hex').slice(0, 10), vd = tag(data), vj = tag(js);
const b64 = f => fs.readFileSync(f).toString('base64'), fonts = [['Dela', 'dela-gothic-one-latin-400-normal', 400], ['Barlow', 'barlow-condensed-latin-700-normal', 700]].map(([n, f, w]) => `@font-face{font-family:${n};font-weight:${w};font-display:block;src:url(data:font/woff2;base64,${b64(`assets/fonts/${f}.woff2`)}) format("woff2")}`).join('\n');
const heads = [['anime', 'Goggles'], ['helm', 'Diver'], ['lion', 'Lion']].map(([k, t]) => `<label class="pic"><input type="radio" name="who" id="who-${k}" value="${k}"><span><img alt="${t}" src="data:image/webp;base64,${b64(`assets/art/${k}.webp`)}"></span></label>`).join(''), cast = [['volt', 'Kaizer Volt'], ['magma', 'Magmataur'], ['vorathul', 'Vorathul'], ['nyxara', 'Nyxara'], ['zarkaan', 'Zarkaan']].map(([k, t]) => `<label><input type="radio" name="cast" id="c-${k}" value="${k}"><span><img alt="${t}" src="data:image/webp;base64,${b64(`assets/art/f_${k}.webp`)}"></span></label>`).join('') + '<label id="c-any" hidden><input type="radio" name="cast" value="any"><span><b aria-label="Surprise me">?</b></span></label>';
const load = `(async()=>{const $=i=>document.getElementById(i),bad=()=>{const e=$('oops');e.textContent='The game didn’t finish downloading. Check your connection and reload the page.';e.hidden=false;$('load').hidden=true};try{const p=document.createElement('link');p.rel='preload';p.as='script';p.href='game.js?v=${vj}';document.head.append(p);const r=await fetch('data.bin?v=${vd}');if(!r.ok)throw 0;const all=${data.length},out=new Uint8Array(all);let n=0;const add=v=>{out.set(v,n);n+=v.length;const q=Math.min(96,Math.round(n/all*96));$('fill').style.width=q+'%';$('note').textContent='Loading '+q+'%'};if(r.body&&r.body.getReader){const d=r.body.getReader();for(;;){const x=await d.read();if(x.done)break;add(x.value)}}else add(new Uint8Array(await r.arrayBuffer()));if(n!==all)throw 0;window.PKB=out;const s=document.createElement('script');s.src=p.href;s.onerror=bad;s.onload=()=>{if('serviceWorker'in navigator)setTimeout(()=>navigator.serviceWorker.register('sw.js').catch(()=>{}),2500)};document.body.append(s)}catch(e){bad()}})()`;
let body = fs.readFileSync('src/page.html', 'utf8').replace(/<meta name="claude:[^>]*>\n/g, '').replace(/<script>window\.PK=[\s\S]*$/, ''); for (const [k, v] of Object.entries({ FONTS: fonts, HEADS: heads, CAST: cast, ART: '<picture><source media="(max-aspect-ratio:4/5)" srcset="art/tall.webp"><img id="art" alt="" src="art/wide.webp"></picture>' })) body = body.split(`{{${k}}}`).join(v);
const i = body.indexOf('</style>') + 8, say = 'Send them into space, out to sea or through the canyon. A 3D anime fighting game that runs in your browser.'; const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,viewport-fit=cover">
<meta name="description" content="${say}">
<meta name="theme-color" content="#170a12">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Full Power">
<link rel="manifest" href="manifest.json">
<link rel="icon" type="image/png" href="icon-64.png">
<link rel="apple-touch-icon" href="icon-180.png">
<meta property="og:type" content="website">
<meta property="og:title" content="Full Power">
<meta property="og:description" content="${say}">
<meta property="og:url" content="${HOME}">
<meta property="og:image" content="${HOME}art/card.jpg">
<meta name="twitter:card" content="summary_large_image">
${body.slice(0, i)}
</head>
<body>${body.slice(i)}<script>${load}</script>
</body>
</html>
`;
const put = (n, d) => { const f = path.join(OUT, n); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, d); }; put('index.html', html); put('game.js', js); put('data.bin', data); put('.nojekyll', ''); for (const n of ['wide.webp', 'tall.webp']) put('art/' + n, fs.readFileSync('assets/art/' + n)); for (const n of fs.readdirSync('site')) put(n === 'card.jpg' ? 'art/card.jpg' : n, fs.readFileSync('site/' + n));
put('manifest.json', JSON.stringify({ id: './', name: 'Full Power', short_name: 'Full Power', description: say, start_url: './', scope: './', display: 'fullscreen', display_override: ['fullscreen', 'standalone'], orientation: 'any', background_color: '#170a12', theme_color: '#170a12', categories: ['games'], icons: [{ src: 'icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'icon-512.png', sizes: '512x512', type: 'image/png' }, { src: 'icon-mask.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }] }, null, 2) + '\n');
// the page itself always comes fresh when there's a connection; the heavy files are kept until they change
put('sw.js', `// Keeps the game on the phone so it opens at once, and without a connection\nconst V = 'fp-${tag(Buffer.from(html))}', FILES = ['./', 'game.js?v=${vj}', 'data.bin?v=${vd}', 'manifest.json', 'icon-192.png', 'icon-180.png', 'art/wide.webp', 'art/tall.webp'];\nself.addEventListener('install', e => e.waitUntil((async () => { const c = await caches.open(V); for (const f of FILES) { const old = await caches.match(f); if (old && f.includes('?v=')) await c.put(f, old); else await c.add(new Request(f, { cache: f.includes('?v=') ? 'default' : 'reload' })); } await self.skipWaiting(); })()));\nself.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('fp-') && k !== V) await caches.delete(k); await self.clients.claim(); })()));\nself.addEventListener('fetch', e => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return; if (e.request.mode === 'navigate') { e.respondWith((async () => { const kept = await caches.match('./'), net = fetch(e.request.url, { cache: 'no-cache' }).then(r => { if (r.ok) caches.open(V).then(c => c.put('./', r.clone())).catch(() => {}); return r; }); if (!kept) return net; return Promise.race([net.catch(() => kept), new Promise(r => setTimeout(() => r(kept), 3500))]); })()); return; } e.respondWith((async () => await caches.match(e.request) || fetch(e.request))()); });\n`);
console.log('site', OUT, 'data', (data.length / 1048576).toFixed(2), 'MB, code', (js.length / 1048576).toFixed(2), 'MB, page', (html.length / 1024 | 0), 'KB', vj, vd);
