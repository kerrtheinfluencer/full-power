// The crash recorder. Some graphics drivers fall over on one particular drawing step and take the whole picture with them, and afterwards the chip can't be asked what happened.
// So this keeps note of which step is being drawn. It asks the chip "all well?" the first few times each step is used, which is when drivers choke, and after every step once there's been a crash on this device
const DULL = /^(uToon|tNz|uSun|uCam|uSea|uTime|uNight|tSky|tTrans|uLP|uLC|uShM|uShOn|uFt|uFtR|tShad|uMood|uFogIn|projectionMatrix|viewMatrix|modelMatrix)$/;
export function record(gl, all) {
  const src = new WeakMap(), of = new WeakMap(), B = { n: 0, bad: null, last: null, lastAt: 0, t0: performance.now() }; let cur = null;
  const name = q => { if (!q) return 'none'; const t = q.s.join('\n'), u = [...new Set([...t.matchAll(/uniform\s+(?:highp\s+|mediump\s+|lowp\s+)?\w+\s+([^;]+);/g)].flatMap(m => m[1].split(',').map(x => x.trim().replace(/\[.*/, ''))))].filter(x => !DULL.test(x)); return `${t.length} ${u.slice(0, 5).join(' ')}`; };
  const on = (k, f) => { const o = gl[k]; gl[k] = function (...a) { return f(a, () => o.apply(gl, a)); }; };
  on('shaderSource', (a, go) => { src.set(a[0], a[1]); return go(); }); on('attachShader', (a, go) => { const q = of.get(a[0]) || { s: [], n: 0 }; q.s.push(src.get(a[1]) || ''); of.set(a[0], q); return go(); }); on('useProgram', (a, go) => { cur = a[0] ? of.get(a[0]) : null; return go(); });
  const seen = k => (a, go) => { const r = go(); B.n++; if (cur && !B.bad && (all || cur.n < 3)) { if (!cur.n++) { B.last = cur; B.lastAt = performance.now(); } const e = gl.getError(); if (e) B.bad = { q: cur, e, k, n: B.n, c: a.filter(x => typeof x === 'number').join('.'), first: cur.n <= 1, at: performance.now() }; } return r; };
  for (const k of ['drawArrays', 'drawElements', 'drawArraysInstanced', 'drawElementsInstanced']) on(k, seen(k));
  // one line that can be read off a photo
  B.tell = () => { const s = t => ((t - B.t0) / 1000).toFixed(1); return `${s(performance.now())}s step ${B.n}. ${B.bad ? `Failed: ${name(B.bad.q)} (${B.bad.e}, ${B.bad.k} ${B.bad.c}${B.bad.first ? ', first use' : ''}, ${s(B.bad.at)}s)` : `Nothing failed first. Drawing: ${name(cur)}`}. Newest: ${name(B.last)} at ${s(B.lastAt)}s`; };
  return B;
}
