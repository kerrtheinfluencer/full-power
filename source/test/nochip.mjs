// What the page says when the browser refuses WebGL 2: node test/nochip.mjs
import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('playwright'); import { server } from './serve.mjs';
const b = await chromium.launch(); let bad = 0;
for (const [why, want] of [['Web page caused context loss and was blocked', /crashed.*two minutes/], ['Disabled', /graphics acceleration/], [null, /too old/]]) {
  const p = await b.newPage({ viewport: { width: 393, height: 780 } }); await p.addInitScript(why => { globalThis.FP_NET = { nostr: [], mqtt: [] }; if (!why) delete window.WebGL2RenderingContext; HTMLCanvasElement.prototype.getContext = function () { const e = new Event('webglcontextcreationerror'); e.statusMessage = why || ''; this.dispatchEvent(e); return null; }; }, why);
  await p.goto('http://localhost:8123/full-power/'); let t = ''; for (let i = 0; i < 200 && !want.test(t); i++) { await p.waitForTimeout(150); t = await p.evaluate(() => document.body.innerText); } const ok = want.test(t); if (!ok) bad++; console.log(ok ? 'ok ' : 'BAD', why, '|', t.replace(/\s+/g, ' ').slice(-170)); await p.close();
}
await b.close(); server.close(); process.exit(bad ? 1 : 0);
