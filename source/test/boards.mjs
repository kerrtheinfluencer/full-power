// Pretend message boards for the tests: one nostr relay and one MQTT broker, as strict as the real ones about what they accept
import { WebSocketServer } from 'ws'; import { schnorr } from '@noble/secp256k1'; import { createHash } from 'crypto';
const un = h => Uint8Array.from(h.match(/../g) || [], x => parseInt(x, 16));
export function boards({ nostr = 9101, mqtt = 9102, lag = 0, lose = 0 } = {}) {
  const past = [], log = { notes: 0, old: 0, bad: [], raw: 0, conns: 0, bytes: 0 }, late = f => lag ? setTimeout(f, lag * (.7 + Math.random() * .6)) : f(); let shut = false;
  const N = new WebSocketServer({ port: nostr }); N.on('connection', ws => {
    if (shut) return ws.close(); log.conns++; const subs = new Map(); ws.subs = subs; ws.on('message', async d => {
      let m; try { m = JSON.parse(d); } catch { log.bad.push('not json'); return; } if (m[0] === 'REQ') { subs.set(m[1], m[2]); const f = m[2]; for (const e of [...past].reverse()) if (Date.now() - e.when < 300000 && f.kinds.includes(e.kind) && e.tags.some(t => t[0] === 'x' && f['#x'].includes(t[1]))) { const { when, ...q } = e; void when; ws.send(JSON.stringify(['EVENT', m[1], q])); log.old++; } ws.send(JSON.stringify(['EOSE', m[1]])); return; } if (m[0] !== 'EVENT') return; const e = m[1], id = createHash('sha256').update(JSON.stringify([0, e.pubkey, e.created_at, e.kind, e.tags, e.content])).digest('hex'); let why = '';
      if (id !== e.id) why = 'wrong id'; else if (!await schnorr.verifyAsync(un(e.sig), un(e.id), un(e.pubkey))) why = 'bad signature'; else if (e.kind < 20000 || e.kind > 29999) why = 'would be stored'; else if (Math.abs(e.created_at - Date.now() / 1000) > 60) why = 'wrong time'; ws.send(JSON.stringify(['OK', e.id, !why, why])); if (why) { log.bad.push(why); return; } log.notes++; log.bytes += d.length; past.push({ ...e, when: Date.now() }); if (past.length > 500) past.shift();
      late(() => { for (const c of N.clients) if (c.readyState === 1) for (const [s, f] of c.subs) if (f.kinds.includes(e.kind) && e.tags.some(t => t[0] === 'x' && f['#x'].includes(t[1]))) c.send(JSON.stringify(['EVENT', s, e])); });
    });
  });
  const Q = new WebSocketServer({ port: mqtt, handleProtocols: p => p.has('mqtt') ? 'mqtt' : false }); Q.on('connection', ws => {
    if (shut) return ws.close(); log.conns++; ws.topics = new Set(); let on = false, buf = Buffer.alloc(0); ws.on('message', d => {
      buf = Buffer.concat([buf, d]); for (;;) { let i = 1, len = 0, mul = 1, b; do { if (i >= buf.length) return; b = buf[i++]; len += (b & 127) * mul; mul *= 128; } while (b & 128); if (buf.length < i + len) return; const type = buf[0] >> 4, fl = buf[0] & 15, all = buf.subarray(0, i + len), body = buf.subarray(i, i + len); buf = buf.subarray(i + len); const str = o => body.subarray(o + 2, o + 2 + body.readUInt16BE(o)).toString();
        if (type === 1) { const id = str(10); if (str(0) !== 'MQTT' || body[6] !== 4 || !/^[0-9a-zA-Z]{1,23}$/.test(id)) { log.bad.push('bad connect ' + id); ws.close(); return; } on = true; ws.send(Buffer.from([0x20, 2, 0, 0])); }
        else if (!on) { log.bad.push('spoke before connecting'); ws.close(); return; } else if (type === 8) { if (fl !== 2) { log.bad.push('bad subscribe'); ws.close(); return; } ws.topics.add(str(2)); ws.send(Buffer.from([0x90, 3, body[0], body[1], 0])); }
        else if (type === 3) { log.raw++; log.bytes += all.length; const t = str(0), copy = Buffer.from(all); if (Math.random() < lose) continue; late(() => { for (const c of Q.clients) if (c.readyState === 1 && c.topics?.has(t)) c.send(copy); }); } else if (type === 12) ws.send(Buffer.from([0xD0, 0])); }
    });
  });
  return { log, net: { nostr: [`ws://localhost:${nostr}`], mqtt: [`ws://localhost:${mqtt}/mqtt`], stun: [], relay: [] }, down() { shut = true; for (const S of [N, Q]) for (const c of S.clients) c.terminate(); }, up() { shut = false; }, stop() { N.close(); Q.close(); for (const S of [N, Q]) for (const c of S.clients) c.terminate(); } };
}
