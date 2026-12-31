// Playing people you don't know, as you meet it on the screen: who's online, finding a fight, being challenged, and what
// happens when somebody walks off. hall.js does the finding. main.js lends its panels, buttons and the match itself through C.
import { Hall, nameOf, NAMES } from './hall.js';

const TITLE = { main: 'Full Power', el: 'Elements' }, DOING = ['In the menu', 'Looking for a fight', 'Fighting', 'Playing alone'], RANK = [1, 0, 3, 2], PICK = 30, now = () => performance.now();
export function makeMeet(C) {
  const { $, keep, snd, show, note } = C, panel = $('panel'), ring = $('ring'), pill = $('seek'), num = k => Math.max(0, +keep.get(k, 0) | 0);
  let name = +keep.get('name', -1), g = 'main', wanted = false, met = 0, asked = null, first = 0, nap = 0; if (!(name >= 0 && name < NAMES)) keep.set('name', name = Math.random() * NAMES | 0);
  const hall = new Hall({ rules: C.rules, name, on: { people: () => draw(), found: f => found(f), fell: () => fail(true), ring: (p, w) => rung(p, w), unring: () => { ring.hidden = true; }, no: (p, w) => no(p, w) } }); hall.calls = keep.get('calls', '1') === '1';
  const M = { hall, get g() { return g; } };

  // ---- who's about
  const many = n => `${n} online now`, count = () => { const n = hall.count, l = hall.looking, e = $('oNow'); if ($('onN').textContent !== many(n)) { $('onN').textContent = many(n); $('hOnN').textContent = n > 1 ? many(n) : 'Fight anyone, anywhere'; } if (!e || panel.hidden) return; const early = now() - first < 9000, t = !hall.met ? early ? 'Checking who’s online' : 'Can’t reach the other players. Check your connection' : n < 2 ? early && now() - first < 3000 ? 'Checking who’s online' : 'Just you right now' : many(n) + (l ? `, ${l} looking for a fight` : ''); if (e.textContent !== t) e.textContent = t; const h = $('oHint'); if (h) { const w = n < 2 ? 'Fight the computer while we keep looking. When somebody turns up, you’ll go straight to them.' : l ? '' : 'Nobody else is looking yet. Challenge somebody, or fight the computer until somebody turns up.'; if (h.textContent !== w) h.textContent = w; } };
  // changed in place, and only when something is different, so a row never moves out from under a thumb for nothing
  const draw = () => {
    count(); const U = $('folk'); if (!U || panel.hidden) return; const L = [...hall.people.values()].sort((a, b) => RANK[a.s] - RANK[b.s] || (a.id < b.id ? -1 : 1)).slice(0, 40), can = p => p.v === C.rules && p.o && (p.s === 0 || p.s === 1), sig = L.map(p => [p.id, p.s, p.g, p.n, can(p)].join()).join(';'); if (U.dataset.sig === sig) return; U.dataset.sig = sig; const f = U.querySelector('.fc')?.dataset.id;
    U.innerHTML = L.map(p => `<li><b>${p.name}</b><span>${p.v !== C.rules ? 'Has another version' : p.s === 1 ? `${DOING[1]} in ${TITLE[p.g]}` : DOING[p.s]}</span>${can(p) ? `<button class="btn sm" data-id="${p.id}">Challenge</button>` : ''}</li>`).join(''); U.hidden = !L.length; for (const b of U.querySelectorAll('button')) { b.onclick = () => dare(b.dataset.id); if (f && b.dataset.id === f) C.focus(b); }
  };
  const FOLK = '<ul id="folk" hidden></ul>';
  // the first screen: two games to look for a fight in, your name, and everybody else
  M.open = () => {
    if (hall.want) return look(); C.clear(); asked = null; first ||= now(); const w = num('o-w'), l = num('o-l');
    show(`<h2 class="big">Play online</h2><p class="say2 live"><i></i><span id="oNow"></span></p><div class="ways mid"><button class="btn go" id="oMain">Full Power<small>Find a fight</small></button><button class="btn el" id="oEl">Elements<small>Find a fight</small></button></div><div class="who"><p class="say2">You’re <b id="oMe">${nameOf(name)}</b>${w + l ? `. Won ${w}, lost ${l}` : ''}</p><button class="btn sm" id="oName">New name</button><label class="sw"><input type="checkbox" id="oCalls"${hall.calls ? ' checked' : ''}>Allow challenges</label></div><div class="row"><button class="btn" id="cBack">Back</button></div>${FOLK}<p class="fine">Fights run straight between the two devices, so the other player’s device can see your internet address.</p>`);
    $('oMain').onclick = () => M.find('main'); $('oEl').onclick = () => M.find('el'); $('cBack').onclick = () => { snd.tap(); C.toTitle(); }; $('oName').onclick = () => { snd.tap(); keep.set('name', name = Math.random() * NAMES | 0); hall.rename(name); $('oMe').textContent = nameOf(name); }; $('oCalls').onchange = e => { hall.calls = e.target.checked; keep.set('calls', hall.calls ? 1 : 0); hall.beat(); }; draw();
  };
  // looking. Both games are ready to play before anybody is told so, so nobody waits on somebody else's download
  M.find = async w => { snd.start(); snd.tap(); g = w; if (w === 'el' ? !await C.enter() : (C.drop(), false)) return; if (C.match) return; wanted = true; hall.seek(w); look(); };
  const look = () => {
    C.clear(); asked = null; C.wake(true); show(`<h2 class="big">Looking</h2><p class="wait">Looking for a fight in ${TITLE[g]}</p><p class="say2 live"><i></i><span id="oNow"></span></p><p class="say2" id="oHint"></p><div class="row"><button class="btn go" id="oBot">Fight the computer</button><button class="btn" id="cBack">Stop looking</button></div>${FOLK}`); $('oBot').onclick = () => { snd.tap(); C.practise(g); }; $('cBack').onclick = () => { snd.tap(); M.quit(); M.open(); }; draw();
  };
  M.quit = () => { wanted = false; hall.calm(); badge(); };
  // challenging one person: which game, then wait for them to answer
  const dare = id => {
    const p = hall.people.get(id); if (!p) return; snd.tap(); if (hall.want) return ask(p, g); if (p.s === 1) return ask(p, p.g);
    show(`<h2 class="big">Challenge</h2><p class="say2">Fight ${p.name} in which game?</p><div class="ways mid"><button class="btn go" id="oMain">Full Power</button><button class="btn el" id="oEl">Elements</button></div><div class="row"><button class="btn" id="cBack">Back</button></div>`); $('oMain').onclick = () => ask(p, 'main'); $('oEl').onclick = () => ask(p, 'el'); $('cBack').onclick = () => { snd.tap(); M.open(); };
  };
  const ask = async (p, w) => {
    snd.tap(); g = w; if (w === 'el' && !await C.enter()) return; if (C.match) return; if (!hall.call(p.id, w)) { note(`${p.name} just left`); return M.open(); } asked = p;
    C.clear(); show(`<h2 class="big">${p.name}</h2><p class="wait">Waiting for an answer</p><div class="row"><button class="btn" id="cBack">Cancel</button></div>`); $('cBack').onclick = () => { snd.tap(); hall.uncall(); M.open(); };
  };
  const no = (p, w) => { note(w === 'later' ? `${p.name} said not now` : w === 'busy' ? `${p.name} is busy` : w === 'old' ? `${p.name} has another version` : w === 'left' ? `${p.name} left` : `${p.name} didn’t answer`); if (asked) M.open(); };
  // being challenged. It never interrupts a fight
  const rung = (p, w) => { if (C.mode === 'fight' || C.match || C.mode === 'load') return hall.answer(false, true); snd.pick(); C.still(700); ring.innerHTML = `<p><b>${p.name}</b> wants to fight you in ${TITLE[w]}</p><div class="row"><button class="btn go" id="rYes">Accept</button><button class="btn" id="rNo">Not now</button></div>`; ring.hidden = false; $('rYes').onclick = () => { snd.start(); snd.tap(); hall.answer(true); }; $('rNo').onclick = () => { snd.tap(); hall.answer(false); }; if (C.dev !== 'touch') C.focus($('rYes')); };

  // ---- somebody to fight. From here on it's an ordinary match, only with a name on it
  const found = f => {
    if (C.match) return hall.free(); g = f.g; met = now(); asked = null; ring.hidden = true; badge(); snd.pick(); C.still(500); const busy = C.mode === 'fight' && !C.ended, who = { id: f.who.id, name: f.who.name };
    if (busy) note(`Found ${who.name}`); else { C.clear(); show(`<h2 class="big">${who.name}</h2><p class="wait">Connecting</p><div class="row"><button class="btn" id="cBack">Cancel</button></div>`); $('cBack').onclick = () => { snd.tap(); wanted = false; C.leave(); M.open(); }; } C.open(f, who);
  };
  // they said yes and then couldn't be reached
  const fail = quiet => { const m = C.match, busy = C.mode === 'fight' && !C.ended; if (!m?.peer || m.met) return; if (!quiet) { note(`Couldn’t reach ${m.peer.name}`); hall.free(true); } C.leave(); if (wanted) { hall.seek(g); if (!busy) look(); } else if (!busy) M.open(); };
  M.met = () => { met = 0; wanted = false; ring.hidden = true; const m = C.match; m.fresh = 1; };
  // the match is over, however it ended
  M.over = () => { met = 0; hall.free(); if (hall.s === 2) hall.set(0); };
  // they left, or their line went dead. mid: there was a fight on, so it counts
  M.left = (who, mid) => { if (mid) M.score(true); C.over(); show(`<h2 class="big">${who} left</h2>${mid ? '<p class="say2">That one’s yours.</p>' : ''}<div class="row"><button class="btn go" id="iNew">Find another fight</button><button class="btn" id="cBack">Menu</button></div>`); $('iNew').onclick = () => M.find(g); $('cBack').onclick = () => { snd.tap(); C.toTitle(); }; };
  M.score = won => keep.set(won ? 'o-w' : 'o-l', num(won ? 'o-w' : 'o-l') + 1);

  // the reminder that we're still looking while you do something else
  const badge = () => { const on = !!hall.want && !(!panel.hidden && $('oBot')) && !C.match; if (pill.hidden === on) pill.hidden = !on; pill.classList.toggle('in', C.mode === 'fight' && !C.halted() && !C.ended); }; pill.onclick = () => { snd.tap(); C.stopFight(); look(); };
  // called with every picture, but there's only something to do a few times a second
  let next = 0; M.tick = t => {
    if (t < next) return; next = t + 200; badge(); count(); const m = C.match, want = m ? 2 : hall.want ? 1 : C.mode === 'fight' ? 3 : 0; hall.hush = C.mode === 'fight'; if (hall.s !== want && !hall.lock && want !== 1) hall.set(want);
    if (!m?.peer) return; if (!m.met) { if (met && t - met > 30000) fail(); return; } const quick = !$('pick').hidden && C.mode === 'pick', D = C.duel;
    if (!m.up) { if (t - m.lostAt > 14000) m.stop('left'); return; } if (D && !C.ended && D.held > 15) return m.stop('left');
    // half a minute to choose, so nobody is kept waiting by somebody who put their phone down
    if (quick && !m.mine) { m.pickAt ||= t; const n = Math.ceil(PICK - (t - m.pickAt) / 1000), e = $('pNext'); if (n <= 0) { m.pickAt = 0; e.click(); } else if (e.textContent !== `Ready ${n}`) e.textContent = `Ready ${n}`; } else m.pickAt = 0;
    if (m.mine && !m.theirs) { m.mineAt ||= t; if (t - m.mineAt > (g === 'el' ? 75000 : 45000)) m.stop('left'); } else m.mineAt = 0;
  };

  // only count somebody who's looking at the game
  const awake = () => { clearTimeout(nap); if (document.visibilityState === 'visible') { if (hall.open) hall.beat(true); else { first = now(); hall.start(); } } else nap = setTimeout(() => { if (!C.match) hall.stop(); }, 5000); };
  document.addEventListener('visibilitychange', awake); addEventListener('pagehide', () => hall.stop()); addEventListener('pageshow', e => { if (e.persisted) awake(); }); first = now(); hall.start(); draw(); return M;
}
