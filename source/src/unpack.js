import { inflateSync } from 'fflate';
// the page carries the game's data as text; turn it back into files
let all = null; const open = () => { let a = window.PKB; if (a) window.PKB = null; else { const t = window.PK.join(''); window.PK.length = 0; const s = atob(t), n = s.length; a = new Uint8Array(n); for (let i = 0; i < n; i++) a[i] = s.charCodeAt(i); } const b = inflateSync(a), h = new DataView(b.buffer, b.byteOffset).getUint32(0, true); const L = JSON.parse(new TextDecoder().decode(b.subarray(4, 4 + h))); all = {}; for (const [k, o, l] of L) all[k] = b.slice(4 + h + o, 4 + h + o + l); };
globalThis.FILES = n => { if (!all) open(); return all[n]; };
