// Finding your friend's phone and opening a direct line to it.
// Neither phone knows where the other one is, so both watch the same public message boards. The board's name and the lock on
// every note come from the code in the link, so nobody else can read them. Once they've swapped addresses they talk directly.
// Some mobile networks refuse that, and then the button presses go through the boards instead: slower, but it plays.
import { schnorr } from '@noble/secp256k1';

export const NET = {
  // these tell each phone its own public address
  stun: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'],
  // optional: a relay for networks that refuse direct lines, like { urls: 'turn:…', username: '…', credential: '…' }
  relay: [],
  // public message boards. Any one of them working is enough
  nostr: ['wss://relay.primal.net', 'wss://relay.nostr.net', 'wss://relay.snort.social', 'wss://nostr.data.haus', 'wss://relay.ditto.pub', 'wss://soloco.nl', 'wss://no.str.cr'],
  mqtt: ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://test.mosquitto.org:8081/mqtt'],
  give: 9000, // how long to try for a direct line before going through the boards
  direct: true,
};
Object.assign(NET, globalThis.FP_NET); // the tests point it at their own boards

export const enc = new TextEncoder(), dec = new TextDecoder(), utf8 = s => enc.encode(s), hex = u => Array.from(u, b => b.toString(16).padStart(2, '0')).join(''), sleep = ms => new Promise(r => setTimeout(r, ms));
export const sha = async s => new Uint8Array(await crypto.subtle.digest('SHA-256', utf8(s))), rid = n => hex(crypto.getRandomValues(new Uint8Array(n)));
// codes a person can read out loud: no 0 or O, no 1, I or L
const ABC = '23456789ABCDEFGHJKMNPQRSTUVWXYZ'; export const newCode = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), b => ABC[b % 31]).join('');
export const tidy = s => { const t = String(s || '').toUpperCase().replace(/[^0-9A-Z]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1'); return t.length === 8 && [...t].every(c => ABC.includes(c)) ? t : ''; };
export const pretty = c => c.slice(0, 4) + '-' + c.slice(4);
// The boards turn away notes that look old, and computers with a slow clock write notes that look old. The page's own server knows the time
let skew = 0, asked = null; const clock = () => asked ??= (async () => { try { const a = Date.now(), r = await fetch('manifest.json', { method: 'HEAD', cache: 'no-store' }), d = Date.parse(r.headers.get('date')); if (d && Math.abs(d - a) > 5000) skew = d - a; } catch { /* the phone's own clock will do */ } })();
export const canLink = () => !!(window.WebSocket && window.crypto?.subtle);

// a socket that keeps itself connected
function socket(url, protocol, onOpen, onData) {
  let ws = null, timer = 0, tries = 0, stopped = false;
  const again = () => { if (!stopped) { clearTimeout(timer); timer = setTimeout(open, Math.min(20000, 800 * 2 ** tries++)); } };
  function open() {
    if (stopped) return; clearTimeout(timer); let me; try { me = protocol ? new WebSocket(url, protocol) : new WebSocket(url); } catch { return again(); }
    ws = me; me.binaryType = 'arraybuffer'; const slow = setTimeout(() => me.close(), 9000);
    me.onopen = () => { clearTimeout(slow); tries = 0; onOpen(me); }; me.onmessage = e => { if (me === ws) onData(e.data, me); }; me.onclose = () => { clearTimeout(slow); if (me === ws) again(); };
  }
  open();
  return { send(x) { if (ws && ws.readyState === 1) { ws.send(x); return true; } return false; }, fresh() { const o = ws; ws = null; tries = 0; if (o) try { o.close(); } catch { /* gone */ } open(); }, stop() { stopped = true; clearTimeout(timer); if (ws) try { ws.close(); } catch { /* gone */ } }, get on() { return !!ws && ws.readyState === 1; } };
}

// ---- board kind one: a nostr relay. Notes in this number range are passed along and never stored
function nostr(mine, theirs, onNote, onReady) {
  const { secretKey, publicKey } = schnorr.keygen(), who = hex(publicKey), kind = t => 20000 + parseInt(t.slice(0, 6), 16) % 10000, ask = JSON.stringify(['REQ', rid(6), { kinds: [kind(mine)], '#x': [mine] }]);
  const list = NET.nostr.map(url => socket(url, null, ws => { ws.send(ask); onReady(); }, d => { try { const m = JSON.parse(d); if (m[0] === 'EVENT') onNote(m[2].content); } catch { /* not for us */ } })), beat = setInterval(() => list.forEach(s => s.send(ask)), 50000);
  return { list, async post(content) { const at = Math.floor((Date.now() + skew) / 1000), tags = [['x', theirs]], k = kind(theirs), id = await sha(JSON.stringify([0, who, at, k, tags, content])), sig = hex(await schnorr.signAsync(id, secretKey)), note = JSON.stringify(['EVENT', { id: hex(id), pubkey: who, created_at: at, kind: k, tags, content, sig }]); list.forEach(s => s.send(note)); }, stop() { clearInterval(beat); list.forEach(s => s.stop()); } };
}

// ---- board kind two: an MQTT broker. Quick enough to carry a fight when it has to
function mqtt(mine, theirs, onNote, onRaw, onReady) {
  const inbox = 'fullpower/' + mine, outbox = 'fullpower/' + theirs, str = s => { const b = utf8(s); return [b.length >> 8, b.length & 255, ...b]; };
  const packet = (type, head, body = []) => { const len = []; let n = head.length + body.length; const all = n; do { const d = n % 128; n = Math.floor(n / 128); len.push(n ? d | 128 : d); } while (n); const p = new Uint8Array(1 + len.length + all); p[0] = type; p.set(len, 1); p.set(head, 1 + len.length); p.set(body, 1 + len.length + head.length); return p; };
  const head = str(outbox), list = NET.mqtt.map(url => {
    let buf = new Uint8Array(0); const q = { ready: false, ping: 999, asked: 0, heard: -1e9 };
    q.s = socket(url, 'mqtt', ws => { buf = new Uint8Array(0); q.ready = false; ws.send(packet(0x10, [...str('MQTT'), 4, 2, 0, 50, ...str('fp' + rid(9))])); }, (data, ws) => {
      const more = new Uint8Array(data); if (buf.length) { const a = new Uint8Array(buf.length + more.length); a.set(buf); a.set(more, buf.length); buf = a; } else buf = more;
      for (;;) {
        let i = 1, len = 0, mul = 1, b; do { if (i >= buf.length) return; b = buf[i++]; len += (b & 127) * mul; mul *= 128; } while (b & 128); if (buf.length < i + len) return; const type = buf[0] >> 4, body = buf.slice(i, i + len); buf = buf.slice(i + len);
        if (type === 2 && body[1] === 0) ws.send(packet(0x82, [0, 1, ...str(inbox), 0])); else if (type === 9) { q.ready = true; onReady(); ping(q); } else if (type === 13) q.ping = performance.now() - q.asked;
        else if (type === 3) { const p = body.subarray(2 + (body[0] << 8 | body[1])); if (p[0] === 2) onRaw(p.slice(1), q); else onNote(dec.decode(p), q); }
      }
    }); return q;
  });
  const ping = q => { q.asked = performance.now(); q.s.send(new Uint8Array([0xC0, 0])); }, beat = setInterval(() => list.forEach(ping), 20000);
  return {
    list, async post(content) { const p = packet(0x30, head, utf8(content)); list.forEach(q => q.s.send(p)); },
    // the two quickest boards we've lately heard them on
    raw(bytes) { const b = new Uint8Array(bytes.length + 1); b[0] = 2; b.set(bytes, 1); const p = packet(0x30, head, b), t = performance.now(), up = list.filter(q => q.ready && q.s.on), known = up.filter(q => t - q.heard < 6000).sort((x, y) => x.ping - y.ping); for (const q of known.length ? known.slice(0, 2) : up) q.s.send(p); },
    stop() { clearInterval(beat); list.forEach(q => q.s.stop()); },
  };
}

// both kinds of board at once, everything locked with the code
async function boards(code, host, { note, raw, ready }) {
  const names = await Promise.all(['a', 'b'].map(async s => hex((await sha('full power board ' + code + s)).slice(0, 20)))), [mine, theirs] = host ? names : [names[1], names[0]], key = await crypto.subtle.importKey('raw', await sha('full power key ' + code), 'AES-GCM', false, ['encrypt', 'decrypt']), seen = new Set(), order = [];
  const once = k => { if (seen.has(k)) return false; seen.add(k); order.push(k); if (order.length > 600) seen.delete(order.shift()); return true; };
  const lock = async b => { const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, b)), r = new Uint8Array(12 + c.length); r.set(iv); r.set(c, 12); return r; }, open = async r => new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: r.slice(0, 12) }, key, r.slice(12)));
  // the same note arrives from several boards; remember which boards they can be heard on
  const onNote = async (s, q) => { if (typeof s !== 'string' || s.length > 60000) return; const first = once(s.slice(0, 44)); if (!first && !q) return; try { const r = Uint8Array.from(atob(s), c => c.charCodeAt(0)), b = await open(r); if (q) q.heard = performance.now(); if (first) note(JSON.parse(dec.decode(b))); } catch { /* not ours */ } };
  const onRaw = async (r, q) => { if (r.length > 4000) return; try { const b = await open(r); q.heard = performance.now(); if (once(hex(r.subarray(0, 12)))) raw(b); } catch { /* not ours */ } };
  await Promise.race([clock(), sleep(1500)]); const N = nostr(mine, theirs, onNote, ready), Q = mqtt(mine, theirs, onNote, onRaw, ready);
  return { async post(m) { const r = await lock(utf8(JSON.stringify(m))); let s = ''; for (const c of r) s += String.fromCharCode(c); const t = btoa(s), now = performance.now(); await Promise.all([m.t === 'w' && Q.list.some(q => q.ready && now - q.heard < 12000) ? 0 : N.post(t), Q.post(t)]); }, async raw(b) { Q.raw(await lock(b)); }, get quick() { return Q.list.some(q => q.ready); }, fresh() { N.list.forEach(s => s.fresh()); Q.list.forEach(q => { q.ready = false; q.s.fresh(); }); }, stop() { N.stop(); Q.stop(); } };
}

// the one board everybody reads, for finding people. Nothing here is locked, so nothing private goes on it
export async function square(name, { note, ready }) {
  const t = hex((await sha('full power square ' + name)).slice(0, 20)); await Promise.race([clock(), sleep(1500)]); const N = nostr(t, t, note, ready), Q = mqtt(t, t, note, () => {}, ready);
  return { now: () => Date.now() + skew, get quick() { return Q.list.some(q => q.ready); }, post(s, wide) { Q.post(s); if (wide || !this.quick) N.post(s).catch(() => {}); }, stop() { N.stop(); Q.stop(); } };
}

const ME = (() => { try { return sessionStorage['fp.me'] || (sessionStorage['fp.me'] = rid(8)); } catch { return rid(8); } })();
// The line itself. on: { up(fresh, via), down(), say(note), bytes(data), busy() }
//   say(note) always gets there, in order, even across a dropped connection. send(bytes) is quick and may lose some
export class Line {
  constructor(code, host, on) { Object.assign(this, { code, host, on, up: false, via: '', pc: null, n: '', guest: '', loop: 0, tries: 0, dead: false, offer: null, answered: false, queue: [], early: [], heard: 0, sid: rid(6), them: '', out: 0, got: 0, box: [], hold: new Map(), last: new Map(), since: performance.now() }); this.timers = [setInterval(() => this.tick(), 500)]; this.woke = () => { if (document.visibilityState === 'visible' && !this.up && !this.dead) { this.room?.fresh(); if (!host) this.knock(); } }; document.addEventListener('visibilitychange', this.woke); this.net = () => { if (!this.dead && !this.up) this.room?.fresh(); }; addEventListener('online', this.net); this.begin(); }
  async begin() {
    this.room = await boards(this.code, this.host, { note: m => this.note(m), raw: b => { if (this.up && this.via === 'board') { this.heard = performance.now(); this.data(b); } }, ready: () => { clearTimeout(this.rt); this.rt = setTimeout(() => { if (!this.up && !this.pc) this.host ? this.post({ t: 'here' }) : this.hello(); }, this.said ? 700 : 30); this.said = true; } });
    if (this.dead) return this.room.stop(); if (!this.host) this.knock();
  }
  post(m) { return this.room?.post(m).catch(() => {}); }
  hello() { if (!this.up && !this.pc && !this.dead) this.post({ t: 'hello', g: ME, n: this.n, c: Date.now() }); }
  async knock() { const mine = ++this.loop; this.n = rid(4); let wait = 1300; while (mine === this.loop && !this.up && !this.dead) { if (document.visibilityState === 'visible') this.hello(); await sleep(wait); wait = Math.min(wait * 1.35, 7000); } }

  peer() {
    this.drop(); const pc = this.pc = new RTCPeerConnection({ iceServers: [...NET.stun.length ? [{ urls: NET.stun }] : [], ...NET.relay], bundlePolicy: 'max-bundle' }), talk = pc.createDataChannel('talk', { negotiated: true, id: 0 }), fast = pc.createDataChannel('fast', { negotiated: true, id: 1, ordered: false, maxRetransmits: 0 }), mine = () => this.pc === pc && !this.dead; talk.binaryType = fast.binaryType = 'arraybuffer';
    Object.assign(this, { talk, fast, offer: null, answered: false, queue: [], started: performance.now() }); let open = 0; talk.onopen = fast.onopen = () => { if (++open === 2 && mine()) this.rise('direct'); }; talk.onclose = fast.onclose = () => { if (mine()) this.fall(); };
    talk.onmessage = e => { if (mine()) { this.heard = performance.now(); try { this.wire(JSON.parse(e.data)); } catch { /* garbled */ } } }; fast.onmessage = e => { if (mine()) { this.heard = performance.now(); this.data(new Uint8Array(e.data)); } };
    pc.onicecandidate = e => { if (mine() && e.candidate) { this.queue.push(e.candidate.toJSON()); this.flush(); } }; pc.onconnectionstatechange = pc.oniceconnectionstatechange = () => { if (mine() && (pc.connectionState === 'failed' || pc.iceConnectionState === 'failed')) this.fall(); }; return pc;
  }
  drop() { const pc = this.pc; this.pc = this.talk = this.fast = null; if (pc) try { pc.close(); } catch { /* gone */ } }
  flush() { if (this.ft) return; this.ft = setTimeout(() => { this.ft = 0; if (this.pc && this.queue.length && (this.offer || this.answered)) this.post({ t: 'ice', n: this.n, c: this.queue.splice(0) }); }, 200); }
  ice(l) { for (const c of l) if (this.pc?.remoteDescription) this.pc.addIceCandidate(c).catch(() => {}); else this.early.push(c); }
  async gathered(pc) { const until = performance.now() + 500; while (pc.iceGatheringState !== 'complete' && performance.now() < until) await sleep(50); }
  // some browsers have direct lines switched off, and a few only admit it when you try
  direct() { if (NET.direct && window.RTCPeerConnection && this.able === undefined) try { new RTCPeerConnection().close(); this.able = true; } catch { this.able = false; } return NET.direct && !!this.able; }

  // notes left on the boards
  async note(m) {
    if (this.dead || !m || typeof m !== 'object') return;
    if (m.t === 'w' && this.up && this.via === 'board') { this.heard = performance.now(); return this.wire(m.m); } if (m.t === 'gone') { if (this.host ? m.g === this.guest : true) this.on.gone?.(); return; }
    if (this.host) {
      if (m.t === 'hello') {
        // some boards also hand out notes from a few minutes ago, newest first: never go back to an older one from the same phone
        if (m.c < this.last.get(m.g)) return; this.last.set(m.g, m.c); if (this.up && m.g !== this.guest) return this.post({ t: 'busy', g: m.g, n: m.n }); if (this.pc && m.n === this.n) { if (this.offer && !this.answered && performance.now() - this.offered > 2500) { this.offered = performance.now(); this.post(this.offer); } return; } if (this.pc && !this.up && m.g !== this.guest && performance.now() - this.started < (this.answered ? 15000 : 4000)) return; if (this.up && m.n === this.n) return;
        if (this.up) this.fall(true); this.n = m.n; this.guest = m.g; if (!this.direct()) return this.post({ t: 'offer', n: m.n, g: m.g, none: 1 }); const pc = this.peer(); await pc.setLocalDescription(await pc.createOffer()); await this.gathered(pc); if (this.pc !== pc) return; this.queue = []; this.offer = { t: 'offer', n: m.n, g: m.g, sdp: pc.localDescription.sdp }; this.offered = performance.now(); this.post(this.offer);
      } else if (m.n !== this.n) return; else if (m.t === 'answer' && this.pc && !this.answered) { this.answered = true; await this.pc.setRemoteDescription({ type: 'answer', sdp: m.sdp }).catch(() => this.fall()); this.ice(this.early.splice(0)); this.flush(); }
      else if (m.t === 'ice') this.ice(m.c); else if (m.t === 'board') { this.drop(); this.post({ t: 'board', n: this.n }); if (!this.up) this.rise('board'); }
      return;
    }
    if (m.t === 'here') { if (this.pc && !this.up && performance.now() - this.started > 3000) { this.drop(); this.knock(); } else this.hello(); return; } if (m.t === 'busy') { if (m.g === ME && m.n === this.n && !this.up) this.on.busy?.(); return; } if (m.n !== this.n) return; if (m.t === 'ice') return this.ice(m.c); if (m.t === 'board') { if (!this.up) { this.drop(); this.rise('board'); } return; } if (m.t !== 'offer' || this.pc || this.up || m.g !== ME) return;
    if (m.none || !this.direct()) return this.board(); const pc = this.peer(), n = this.n; try { await pc.setRemoteDescription({ type: 'offer', sdp: m.sdp }); this.ice(this.early.splice(0)); await pc.setLocalDescription(await pc.createAnswer()); } catch { return this.fall(); } await this.gathered(pc); if (this.pc !== pc) return; this.queue = []; this.answered = true; const a = { t: 'answer', n, sdp: pc.localDescription.sdp }; this.post(a); setTimeout(() => { if (this.pc === pc && !this.up) this.post(a); }, 3500);
  }
  // no direct line: ask to carry on through the boards
  board() { if (this.up || this.dead || this.host) return; this.drop(); this.asking = performance.now(); this.post({ t: 'board', n: this.n }); }

  rise(via) { this.up = true; this.via = via; this.tries = 0; this.loop++; this.asking = 0; this.heard = this.hiAt = performance.now(); this.greeted = false; this.wrap({ t: 'hi', s: this.sid, a: this.got }); }
  fall(quiet) { const was = this.up; this.up = false; this.via = ''; this.drop(); this.early = []; if (this.dead) return; if (was) { this.on.down?.(); if (!quiet) this.room?.fresh(); } else this.tries++; if (!this.host) { if (!was && this.tries >= 1 && this.room?.quick) return this.board(); setTimeout(() => { if (!this.up && !this.pc && !this.dead) this.knock(); }, was ? 200 : 1200); } else if (!quiet) setTimeout(() => { if (!this.up && !this.pc) this.post({ t: 'here' }); }, 300); }
  tick() {
    if (this.dead) return; const t = performance.now(); if (this.up) { const q = t - this.heard; if (q > (this.via === 'board' ? 14000 : 5000)) return this.fall(); if (q > 2000 && t - (this.pt || 0) > 1000) { this.pt = t; this.wrap({ t: 'ping' }); } if (!this.greeted) this.greet(t); this.push(); return; }
    if (this.pc && t - this.started > NET.give) { if (this.host) { if (t - this.started > NET.give + 9000) this.fall(); } else this.fall(); } if (this.asking && t - this.asking > 2500) { this.asking = t; this.post({ t: 'board', n: this.n }); if (++this.asks > 6) { this.asks = 0; this.asking = 0; this.knock(); } } else if (!this.asking) this.asks = 0;
  }

  // ---- what the two ends say to each other once connected
  // no hello from them yet, so ask for one. Notes can go missing on the boards, or arrive in the wrong order
  greet(t = performance.now()) { if (t - this.hiAt < 900) return; this.hiAt = t; this.wrap({ t: 'hi', s: this.sid, a: this.got, r: 1 }); }
  wrap(m) { if (this.via === 'board') return this.post({ t: 'w', m }); try { if (this.talk?.readyState === 'open') this.talk.send(JSON.stringify(m)); } catch { /* closing */ } }
  wire(m) {
    if (m.t === 'ping') return this.wrap({ t: 'pong' }); if (m.t === 'hi') { this.greeted = true; const fresh = m.s !== this.them; if (fresh) { this.them = m.s; this.got = 0; this.out = 0; this.box = []; this.hold.clear(); if (m.a) this.wrap({ t: 'hi', s: this.sid, a: 0 }); } else { this.box = this.box.filter(x => x.q > m.a); this.box.forEach(x => { x.at = 0; }); } const k = this.them + this.via + this.n; if (m.r && this.said_ === k) this.wrap({ t: 'hi', s: this.sid, a: this.got }); if (this.said_ !== k) { this.said_ = k; this.wrap({ t: 'hi', s: this.sid, a: this.got }); this.on.up?.(fresh, this.via); this.push(); } return; }
    if (m.t === 'ack') { this.box = this.box.filter(x => x.q > m.a); return; } if (m.t !== 'say') return; /* from somebody who hasn't said hello: don't take it, or the hello would wipe it out after they'd been told it arrived. They'll send it again */ if (m.s && m.s !== this.them) return this.greet(); this.box = this.box.filter(x => x.q > m.a); if (m.q === this.got + 1) { this.got = m.q; const l = [m.m]; while (this.hold.has(this.got + 1)) { l.push(this.hold.get(++this.got)); this.hold.delete(this.got); } this.wrap({ t: 'ack', a: this.got }); for (const x of l) this.on.say?.(x); } else { if (m.q > this.got && this.hold.size < 99) this.hold.set(m.q, m.m); this.wrap({ t: 'ack', a: this.got }); }
  }
  say(m) { this.box.push({ q: ++this.out, m, at: 0 }); this.push(); }
  push() { if (!this.up) return; const t = performance.now(), again = this.via === 'board' ? 900 : 2500; for (const x of this.box) if (!x.at || t - x.at > again) { x.at = t; this.wrap({ t: 'say', s: this.sid, q: x.q, a: this.got, m: x.m }); } }
  data(b) { this.on.bytes?.(b); }
  send(b) { if (!this.up) return; if (this.via === 'board') return void this.room.raw(b); const f = this.fast; if (f?.readyState === 'open' && f.bufferedAmount < 4000) try { f.send(b); } catch { /* closing */ } }
  close() { if (this.dead) return; this.wrap({ t: 'say', s: this.sid, q: this.out + 1, a: this.got, m: { t: 'bye' } }); this.post({ t: 'gone', g: ME }); this.dead = true; this.loop++; this.timers.forEach(clearInterval); document.removeEventListener('visibilitychange', this.woke); removeEventListener('online', this.net); const pc = this.pc, r = this.room; setTimeout(() => { try { pc?.close(); } catch { /* gone */ } r?.stop(); }, 700); }
}
