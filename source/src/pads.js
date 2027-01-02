// Every controller. Known ones are read by where the button sits, odd ones by what we know of their wiring,
// and anything else learns its buttons by asking the player to press them.
const SONY = /054c|sony|playstation|ps[2345]\b|dual ?shock|dual ?sense|^wireless controller/i, NIN = /057e|nintendo|switch|joy-?con|pro controller|snes|famicom|n64/i, XB = /045e|xbox|x-box|xinput/i, OLD = /0079|0810|081f|12bd|0e8f|usb ?gamepad|usb joystick|dragonrise|twin usb/i;
const POS = { xbox: ['A', 'B', 'X', 'Y', 'LB', 'RB', 'LT', 'RT', 'View', 'Menu', 'left stick', 'right stick'], sony: ['Cross', 'Circle', 'Square', 'Triangle', 'L1', 'R1', 'L2', 'R2', 'Share', 'Options', 'L3', 'R3'], nin: ['B', 'A', 'Y', 'X', 'L', 'R', 'ZL', 'ZR', 'Minus', 'Plus', 'left stick', 'right stick'] };
export const ACTS = [['hit', 1, 'Hit'], ['blast', 2, 'Blast'], ['dash', 4, 'Dash'], ['guard', 8, 'Guard'], ['ult', 16, 'Ultimate']];
// flying: the right stick, or up and down on the D-pad when the left stick is doing the steering
const RISE = { up: ['a3-', 12], down: ['a3+', 13] };
// a button is a number; a trigger that reports itself as an axis is "a5+" or "a5-"
const STD = { hit: [2], blast: [3], dash: [0], guard: [1, 7], fist: [5], ult: [4, 6], start: [9] };
const RAW = p => {
  const n = p.buttons.length, a = p.axes.length, id = p.id; if (p.mapping === 'standard') return STD;
  if (SONY.test(id)) return a >= 10 ? { hit: [0], dash: [1], guard: [2, 7], fist: [5], blast: [3], ult: [4, 6], start: [9] } : { dash: [0], guard: [1, 7], fist: [5], blast: [2], hit: [3], ult: [4, 6], start: [9] };
  if (NIN.test(id)) return { dash: [0], guard: [1, 7], fist: [5], hit: [2], blast: [3], ult: [4, 6], start: [9] };
  if (XB.test(id) && n <= 11) return { hit: [2], blast: [3], dash: [0], guard: [1, 'a5+'], fist: [5], ult: [4, 'a2+'], start: [7] };
  if (OLD.test(id)) return { blast: [0], guard: [1, 7], fist: [5], dash: [2], hit: [3], ult: [4, 6], start: [9] };
  return n < 8 ? { hit: [0], dash: [1], blast: [2], guard: [3], ult: [4], start: [n - 1] } : STD;
};
const dead = v => Math.abs(v) < .24 ? 0 : v;

export class Pads {
  constructor(store) { this.store = store; this.i = null; this.maps = new Map(); this.prev = {}; this.now = { x: 0, y: 0, b: 0 }; this.blocked = false; this.seen = false; try { if ('gamepadInputEmulation' in navigator) navigator.gamepadInputEmulation = 'gamepad'; } catch { /* not a console */ } }
  list() { try { const g = navigator.getGamepads ? [...navigator.getGamepads()] : []; this.blocked = false; return g.filter(p => p && p.connected !== false && (p.buttons.length > 1 || p.axes.length > 1)); } catch { this.blocked = true; return []; } }
  key(p) { return 'pad-' + p.id.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 60); }
  map(p) { const k = this.key(p); if (!this.maps.has(k)) { let m = null; try { m = JSON.parse(this.store.get(k, 'null')); } catch { /* old or broken */ } this.maps.set(k, m); } return this.maps.get(k) || RAW(p); }
  mine() { const p = this.pad; return !!p && !!this.maps.get(this.key(p)); }
  save(m) { const p = this.pad; if (!p) return; const k = this.key(p); this.maps.set(k, m); this.store.set(k, m ? JSON.stringify(m) : 'null'); }
  val(p, k) { if (k == null) return 0; if (typeof k === 'number') { const b = p.buttons[k]; return b ? (typeof b === 'object' ? Math.max(b.value || 0, b.pressed ? 1 : 0) : b) : 0; } const v = p.axes[+k.slice(1, -1)] || 0; return Math.max(0, k.endsWith('-') ? -v : v); }
  any(p, l) { for (const k of l || []) if (this.val(p, k) > (typeof k === 'number' ? .30 : .45)) return true; return false; }
  stick(p, m) {
    let x = 0, y = 0; if (m.right) { x = (this.any(p, m.right) ? 1 : 0) - (this.any(p, m.left) ? 1 : 0); y = (this.any(p, m.up) ? 1 : 0) - (this.any(p, m.down) ? 1 : 0); const ax = m.right[0], ay = m.up[0]; if (typeof ax === 'string') x = dead((p.axes[+ax.slice(1, -1)] || 0) * (ax.endsWith('-') ? -1 : 1)); if (typeof ay === 'string') y = dead((p.axes[+ay.slice(1, -1)] || 0) * (ay.endsWith('-') ? -1 : 1)); return [x, y]; }
    const a = p.axes, X = a[0] || 0, Y = a[1] || 0; if (Math.hypot(X, Y) > .24) { x = X; y = -Y; }
    if (p.mapping === 'standard') { x += this.val(p, 15) - this.val(p, 14); if (p.axes.length < 2) y += this.val(p, 12) - this.val(p, 13); }
    else { if (a.length >= 10 && a[9] != null && a[9] >= -1.01 && a[9] <= 1.01 && this.hat !== false) { const h = Math.round((a[9] + 1) * 3.5), r = h * Math.PI / 4; if (this.hatRest || a[9] !== 0) { x += Math.sin(r); y += Math.cos(r); } } else if (a.length >= 10 && a[9] > 1.05) this.hatRest = true; if (a.length === 8) { x += dead(a[6] || 0); y -= dead(a[7] || 0); } if (p.buttons.length >= 16) { x += this.val(p, 15) - this.val(p, 14); y += this.val(p, 12) - this.val(p, 13); } }
    return [Math.max(-1, Math.min(1, x)), Math.max(-1, Math.min(1, y))];
  }
  // called every frame: follows whichever controller was touched last
  poll(t) {
    const L = this.list(); let best = null; for (const p of L) { const m = this.map(p), s = this.stick(p, m); let hot = Math.hypot(...s) > .5; if (!hot) for (const b of p.buttons) if ((typeof b === 'object' ? b.value || +b.pressed : b) > .5) { hot = true; break; } if (hot) { best = p; if (p.index === this.i) break; } }
    if (best) { this.i = best.index; this.seen = true; } const p = L.find(q => q.index === this.i) || null; this.pad = p; const o = { x: 0, y: 0, rx: 0, ry: 0, dy: 0, b: 0, start: false, ok: false, back: false, hot: !!best }; if (p) { const m = this.map(p); [o.x, o.y] = this.stick(p, m); if (p.mapping === 'standard' && p.axes.length > 3) { o.rx = Math.abs(p.axes[2]) > .2 ? p.axes[2] : 0; o.ry = Math.abs(p.axes[3]) > .2 ? -p.axes[3] : 0; } for (const [k, bit] of ACTS) if (this.any(p, m[k])) o.b |= bit; if (m.fist && this.any(p, m.fist)) o.b |= 128; if (p.mapping === 'standard' && p.axes.length > 1 && !m.right) { if (this.any(p, RISE.up)) o.b |= 32; else if (this.any(p, RISE.down)) o.b |= 64; } else if (m.fly) { if (this.any(p, m.fly)) o.b |= 32; else if (this.any(p, m.drop)) o.b |= 64; } o.dy = p.mapping === 'standard' ? this.val(p, 12) - this.val(p, 13) : 0; o.start = this.any(p, m.start); const nin = NIN.test(p.id) && p.mapping === 'standard', c = this.maps.get(this.key(p)); o.ok = c ? !!(o.b & 1) || !!(o.b & 4) : p.mapping === 'standard' ? this.any(p, [nin ? 1 : 0]) : !!(o.b & 4); o.back = c ? !!(o.b & 8) : p.mapping === 'standard' ? this.any(p, [nin ? 0 : 1]) : !!(o.b & 8); }
    const q = this.prev; o.startNow = o.start && !q.start; o.okNow = o.ok && !q.ok; o.backNow = o.back && !q.back; const oy = o.y || o.dy || 0, d = Math.abs(o.x) > .55 || Math.abs(oy) > .55 ? Math.abs(o.x) > Math.abs(oy) ? (o.x > 0 ? 'right' : 'left') : oy > 0 ? 'up' : 'down' : null; o.dir = null; if (d !== this.d) { this.d = d; this.dt = t + 360; o.dir = d; } else if (d && t > this.dt) { this.dt = t + 130; o.dir = d; } this.prev = o; return this.now = o;
  }
  // what's printed on the button
  kind() { const id = this.pad?.id || ''; return SONY.test(id) ? 'sony' : NIN.test(id) ? 'nin' : 'xbox'; }
  name(act) { const p = this.pad; if (!p) return ''; const k = (this.map(p)[act] || [])[0]; if (typeof k !== 'number') return k ? 'the ' + act + ' button' : ''; const R = p.mapping === 'standard' ? null : RAW(p); if (!R) return POS[this.kind()][k] || 'button ' + (k + 1); for (const a in R) if (R[a][0] === k && STD[a] && !OLD.test(p.id) && (SONY.test(p.id) || NIN.test(p.id) || XB.test(p.id))) return POS[this.kind()][STD[a][0]]; return 'button ' + (k + 1); }
  rumble(strong, weak, ms) { const p = this.pad; if (!p) return; try { const v = p.vibrationActuator; if (v?.playEffect) v.playEffect('dual-rumble', { startDelay: 0, duration: ms, strongMagnitude: Math.min(1, strong), weakMagnitude: Math.min(1, weak) })?.catch?.(() => {}); else p.hapticActuators?.[0]?.pulse?.(Math.min(1, strong), ms); } catch { /* this one doesn't shake */ } }
  // learning: remember how it looks at rest, then report the first thing that moves
  rest() { const p = this.pad || this.list()[0]; if (!p) return null; return { i: p.index, b: p.buttons.map(b => typeof b === 'object' ? b.value || +b.pressed : b), a: [...p.axes] }; }
  moved(r) { const p = this.list().find(q => q.index === r.i); if (!p) return null; for (let i = 0; i < p.buttons.length; i++) { const b = p.buttons[i], v = typeof b === 'object' ? b.value || +b.pressed : b; if (v > .55 && r.b[i] < .3) return i; } for (let i = 0; i < p.axes.length; i++) { const d = p.axes[i] - (r.a[i] > 1.05 ? 0 : r.a[i]); if (Math.abs(p.axes[i]) <= 1.05 && Math.abs(d) > .62 && r.a[i] <= 1.05) return `a${i}${d > 0 ? '+' : '-'}`; } return null; }
  quiet(r) { const p = this.list().find(q => q.index === r.i); return !p || (!p.buttons.some((b, i) => (typeof b === 'object' ? b.value || +b.pressed : b) > .3 && r.b[i] < .3) && !p.axes.some((v, i) => Math.abs(v - r.a[i]) > .35 && Math.abs(v) <= 1.05)); }
}
