import { LORDS, LORDER } from './lords.js';
// The words and the running order of the element game: where fights happen, the ten stages, and the story.
// what kind of old seal answers to whom: water, fire, earth, air, lightning, lava, gravity, sound
export const SPOT_OF = [0, 1, 2, 3, 4, 1, 2, 2];
export const JOBS = [
  { job: 'Fill the dry basins', word: 'Basin', done: 'It’s full!', need: 60, how: 'Throw water into the basins until they’re full.' },
  { job: 'Light the cold braziers', word: 'Brazier', done: 'It’s lit!', need: 3.2, how: 'Throw fire at the braziers until they catch. Leave one half lit and it goes out.' },
  { job: 'Break the sealed stones', word: 'Stone', done: 'It’s broken!', need: 5, how: 'Hit the sealed stones as hard as you can.' },
  { job: 'Turn the dead towers', word: 'Tower', done: 'It’s turning!', need: 2.4, how: 'Send wind through the towers until they spin.' },
  { job: 'Charge the dead rods', word: 'Rod', done: 'It’s live!', need: 1.8, how: 'Strike the rods with lightning until they glow.' },
];
const NIGHT = { sun: 20, night: .85, moon: .09, maz: 250, mel: 20 }, STORM = { sun: 30, cover: 1.1, rain: 1, mood: [.24, .30, .46, .92] };
// dx, dz: which way they face each other. r: how far out the seals stand. g: how hard the ground pulls, 9.81 is ours
export const PLACES = {
  shore: { name: 'Lake shore', say: 'There’s a lake to one side, so watch who gets there first.', x: -68, z: 40, dx: 0, dz: 1, look: {} },
  dusk: { name: 'Pillars at dusk', say: 'Dry ground between the pillars.', x: 122, z: 40, dx: -1, dz: 0, look: { sun: 8, az: 40 } },
  night: { name: 'Moonlit hollow', say: 'It’s dark, and anything that burns lights up the sand.', x: -118, z: 24, dx: 0, dz: 1, look: NIGHT },
  storm: { name: 'Storm', say: 'Everyone’s soaked, so fire struggles and lightning loves it.', x: -86, z: 48, dx: 0, dz: 1, look: STORM, rules: { rain: 1, wx: 5 } },
  gale: { name: 'Gale on the dunes', say: 'The wind bends everything you throw.', x: -300, z: -250, dx: 1, dz: 0, look: { sun: 16, az: 190 }, rules: { wx: 8, wz: 4 } },
  moon: { name: 'Broken gravity', say: 'Everything weighs a third of what it should.', x: -310, z: -255, dx: 0, dz: 1, look: { sun: 5, az: 205, cover: .3 }, rules: { g: 3.7 } },
};
export const PLACE_IDS = Object.keys(PLACES);
export const STAGES = [
  { who: ['ignarok'], at: 'shore', lv: 1, hp: 800, pow: .8 },
  { who: ['kragmoor'], at: 'dusk', lv: 1, hp: 850, pow: .85 },
  { who: ['maelara'], at: 'shore', lv: 1, hp: 1000, pow: 1 },
  { who: ['caelyx'], at: 'gale', lv: 2, hp: 850, pow: .8 },
  { who: ['vulkhar'], at: 'night', lv: 2, hp: 830, pow: .72 },
  { who: ['keraunox'], at: 'storm', lv: 2, hp: 850, pow: .72 },
  { who: ['ignarok', 'caelyx'], at: 'dusk', lv: 1, hp: 560, pow: .65, name: 'Two at once', say: 'Ignarok and Caelyx together. Wind feeds a fire, so split them up.' },
  { who: ['resonyx'], at: 'night', lv: 2, hp: 1000, pow: .95 },
  { who: ['oblivraan'], at: 'moon', lv: 3, hp: 950, pow: .80 },
  { who: [], waves: 'all', most: 1, at: 'dusk', lv: 2, hp: 210, pow: .58, face: 'resonyx', name: 'All eight', say: 'Echoes of every master, one after another. The last one is you, and nobody heals you in between.' },
];
export const CHAPTERS = [
  { name: 'What the Ground Kept', say: 'There were nine masters once. The ninth had no element of its own, so it learned everyone else’s, and it learned them by taking them. The other eight broke it, and buried it under this canyon. Tonight the ground is moving.' },
  { name: 'The Last Furnace', say: 'Kragmoor walks beside you now. North of the lake there is a light that isn’t the sun, and it has a voice you know.' },
  { name: 'Heaven Falls', say: 'The Ninth can’t climb out while the old seals hold, so it is tearing at the sky instead. The storm hasn’t moved in three days.' },
  { name: 'The Broken Moon', say: 'Beyond the dunes, stones have started to float. Something out there is teaching the ground to let go.' },
  { name: 'The Ninth', say: 'Four masters are free. The others stopped answering. Under the pillars, something is practising their voices.' },
];
// boss and pal are lists: the first one who isn't you. goal words are the engine's own. need scales how much a seal takes
export const STORY = [
  { ch: 0, name: 'Echoes', at: 'dusk', say: 'Shapes are climbing out of the sand, and they fight like people you know. They aren’t people.', task: 'Put down three echoes', goal: 'FOES', most: 1, waves: ['ignarok', 'caelyx', 'kragmoor'], lv: 1, hp: 240, pow: .6, done: 'They fell apart into sand. Every one of them was looking at the same place before it went.' },
  { ch: 0, name: 'The Old Seals', at: 'shore', say: 'Three seals stand around the grave. They answer to {move}, and they’ve gone quiet.', task: '{job}, and don’t let the echoes stop you', goal: 'SPOTS', spots: 3, most: 1, waves: ['maelara', 'keraunox'], lv: 1, hp: 260, pow: .6, done: 'The ground stops shaking. For a moment you can hear something breathing under it.' },
  { ch: 0, name: 'The Mountain That Rose', at: 'dusk', say: '{boss} was guarding this grave. Now something else is looking out through those eyes.', task: 'Beat {boss}', boss: ['kragmoor', 'vulkhar'], lv: 1, bhp: 900, bpow: .8, done: '“It was in my head,” says {boss}. “It knows all of us. It’s only missing you.”' },
  { ch: 1, name: 'Hold the Line', at: 'night', say: 'They’ve stopped coming one at a time.', task: 'Stay standing for a minute, with {pal} beside you', goal: 'HOLD ENDLESS', until: 60, most: 2, pal: ['kragmoor', 'vulkhar'], waves: ['ignarok', 'vulkhar', 'resonyx', 'ignarok'], lv: 1, hp: 260, pow: .65, done: 'The last of them runs. They have never run before.' },
  { ch: 1, name: 'The Heart', at: 'night', say: 'The seals all feed one heart, and the heart keeps the grave shut. The echoes want it out.', task: 'Keep the heart beating until all five echoes are down', goal: 'FOES HEART', heart: 1200, most: 2, pal: ['kragmoor', 'vulkhar'], waves: ['vulkhar', 'ignarok', 'caelyx', 'ignarok', 'keraunox'], lv: 1, hp: 270, pow: .65, done: 'The heart slows down, steadies, and carries on.' },
  { ch: 1, name: 'Fire That Would Not Die', at: 'night', say: '{boss} hasn’t slept since the ground opened. Everything for a mile around is ash.', task: 'Beat {boss}', boss: ['ignarok', 'maelara'], lv: 2, bhp: 900, bpow: .74, done: 'The fire goes down to a coal, and somebody you know looks up out of it.' },
  { ch: 2, name: 'Under the Storm', at: 'storm', say: 'More seals, out in the rain, and the rain wants them silent.', task: '{job} before the storm closes', goal: 'SPOTS LIMIT', until: 100, spots: 3, most: 1, pal: ['ignarok', 'kragmoor'], waves: ['keraunox', 'maelara', 'caelyx'], lv: 1, hp: 260, pow: .65, done: 'The clouds tear open for one second. There’s a shape in there, and it’s holding on.' },
  { ch: 2, name: 'Two Voices', at: 'storm', say: 'It has started sending them in pairs that suit each other. Water first, then lightning.', task: 'Beat both pairs, with {pal} beside you', goal: 'FOES', most: 2, pal: ['ignarok', 'kragmoor'], waves: ['maelara', 'keraunox', 'caelyx', 'resonyx'], lv: 2, hp: 330, pow: .7, done: '“It’s learning from us,” {pal} says. “Every time we win.”' },
  { ch: 2, name: 'The Caged Storm', at: 'storm', say: '{boss} went up into the clouds to stop this. The clouds kept what went in.', task: 'Beat {boss}', boss: ['keraunox', 'caelyx'], lv: 2, bhp: 950, bpow: .76, done: 'The rain stops all at once. Three days of it hits the ground, and then there’s sky.' },
  { ch: 3, name: 'Light Feet', at: 'moon', say: 'Out here nothing weighs what it should. Throw softer than you think.', task: 'Put down four echoes, two at a time', goal: 'FOES', most: 2, pal: ['keraunox', 'ignarok'], waves: ['oblivraan', 'caelyx', 'resonyx', 'oblivraan'], lv: 2, hp: 320, pow: .7, done: 'They don’t fall when they’re beaten. They drift.' },
  { ch: 3, name: 'What Holds It Down', at: 'moon', say: 'This is the second heart. It’s the only thing still pulling the right way.', task: 'Keep the heart beating for seventy seconds', goal: 'HOLD HEART ENDLESS', until: 70, heart: 1000, most: 2, pal: ['keraunox', 'ignarok'], waves: ['oblivraan', 'kragmoor', 'vulkhar', 'caelyx'], lv: 2, hp: 300, pow: .7, done: 'Every stone in the air comes down at the same time.' },
  { ch: 3, name: 'Where All Things Fall', at: 'moon', say: '{boss} was the first to say the Ninth should be broken, and the first one it came back for.', task: 'Beat {boss}', boss: ['oblivraan', 'resonyx'], lv: 3, bhp: 1000, bpow: .82, done: '“I can feel where it is,” says {boss}. “It’s directly underneath us. It always was.”' },
  { ch: 4, name: 'Every Voice at Once', at: 'dusk', say: 'It isn’t hiding any more. It sends everything it has.', task: 'Put down eight echoes, with {pal} beside you', goal: 'FOES', most: 2, pal: ['oblivraan', 'keraunox'], waves: 'all', lv: 2, hp: 280, pow: .7, done: 'Eight of them, and the last one had your hands.' },
  { ch: 4, name: 'The Last Seal', at: 'dusk', say: 'Four seals and one heart are left. When this is done there won’t be another chance to do it.', task: '{job} and keep the heart beating', goal: 'SPOTS HEART', spots: 4, heart: 1000, most: 2, pal: ['oblivraan', 'keraunox'], waves: ['resonyx', 'vulkhar', 'kragmoor', 'keraunox', 'ignarok', 'caelyx'], lv: 2, hp: 280, pow: .7, done: 'The grave is sealed, with the Ninth on this side of it.' },
  { ch: 4, name: 'The One That Learned', at: 'night', ninth: 1, say: 'Mnemorath. It has no face, no body and no element. It has only what it took, and it’s going to use all of it.', task: 'Beat Mnemorath in every shape it knows', goal: 'FOES', most: 1, waves: ['kragmoor', 'ignarok', 'keraunox', 'oblivraan', 'me'], lv: 2, hp: 260, pow: .64 },
];
export const END = 'It came at you wearing your own face, and that was its mistake. You’re the only one here who has fought {name} before. The canyon is quiet. Eight masters stand around a grave with nothing in it, and for the first time none of them is guarding anything.';

// ------------------------------------------------------------------ fitting it all round whoever's been picked
const cap = s => s[0].toUpperCase() + s.slice(1), F = { FOES: 1, SPOTS: 2, HOLD: 4, HEART: 8, LIMIT: 16, ENDLESS: 32 };
export const stageFor = (i, my) => { const q = STAGES[i], P = PLACES[q.at], L = q.who.map(id => id === my ? 'echo' : id), D = L.map(id => LORDS[id === 'echo' ? my : id]); return { ...q, P, L, face: q.face || (L[0] === 'echo' ? my : L[0]), name: q.name || (L[0] === 'echo' ? 'Your own echo' : D[0].name), say: q.say || (L[0] === 'echo' ? `It knows everything you know. ${P.say}` : `${cap(D[0].title)}. ${P.say}`) }; };
// a mission fits whoever you've picked: the seals answer to your element, and nobody fights beside or against themselves by mistake
export const missionFor = (i, my) => { const q = STORY[i], D = LORDS[my], other = L => L.find(id => id !== my), J = JOBS[SPOT_OF[D.el]], boss = q.boss && other(q.boss), pal = q.pal && other(q.pal), W = { move: D.move.toLowerCase(), boss: boss ? LORDS[boss].name : '', pal: pal ? LORDS[pal].name : '', job: J.job, name: D.name }, f = s => s.replace(/\{(\w+)\}/g, (_, k) => W[k]); return { ...q, c: CHAPTERS[q.ch], boss, pal, P: PLACES[q.at], name: f(q.name), say: f(q.say), task: f(q.task), done: q.done && f(q.done) }; };
// two friends side by side: nobody else stands in for anybody, whoever they face is built for two, and the seals answer to one of them or the other in turn
export const pairPlan = (i, my, theirs) => { const p = questPlan(i, my), M = p.M, boss = M.boss && [...STORY[i].boss, 'maelara', 'caelyx'].find(id => id !== my && id !== theirs), K = [my, theirs].map(id => SPOT_OF[LORDS[id].el]); if (boss && boss !== M.boss) for (const k of ['say', 'task', 'done']) if (M[k]) M[k] = M[k].replaceAll(LORDS[M.boss].name, LORDS[boss].name); const who = [{ id: my, team: 0 }, { id: theirs, team: 0 }]; if (boss) who.push({ id: boss, team: 1, ai: Math.min(3, (M.lv ?? 2) + 1), hp: (M.bhp ?? 1000) * 1.7, pow: M.bpow ?? 1 }); for (const k of ['say', 'task']) if (M.pal) M[k] = M[k].replaceAll(LORDS[M.pal].name, 'your friend'); return { ...p, M: { ...M, boss }, who, job: p.job && { ...p.job, most: Math.min(M.heart ? 1 : 2, (M.most || 1) + 1), kinds: K, waves: p.job.waves?.map(w => ({ ...w, hp: w.hp * 1.15 })) } }; };
const waves = (q, my) => (q.waves === 'all' ? LORDER.filter(k => k !== my).concat(my) : q.waves).map(id => ({ id: id === 'me' ? my : id, lv: q.lv ?? 1, echo: 1, hp: q.hp ?? 300, pow: q.pow ?? .7 }));
export const climbPlan = (i, my) => { const T = stageFor(i, my); return { kind: 'up', i, P: T.P, who: [{ id: my, team: 0 }, ...T.L.map(id => ({ id: id === 'echo' ? my : id, team: 1, ai: T.lv, hp: T.hp, pow: T.pow, echo: id === 'echo' ? 1 : 0 }))], job: T.waves && { goal: F.FOES, most: T.most || 1, waves: waves(T, my) } }; };
export const questPlan = (i, my) => {
  const M = missionFor(i, my), k = SPOT_OF[LORDS[my].el], who = [{ id: my, team: 0 }]; if (M.pal) who.push({ id: M.pal, team: 0, ai: 2, hp: 900 }); if (M.boss) who.push({ id: M.boss, team: 1, ai: M.lv ?? 2, hp: M.bhp ?? 1000, pow: M.bpow ?? 1 });
  return { kind: 'tale', i, M, P: M.P, who, job: M.goal ? { goal: M.goal.split(' ').reduce((a, w) => a | F[w], 0), until: M.until, most: M.most || 1, waves: M.waves && waves(M, my), spots: M.spots, need: JOBS[k].need, kind: k, heart: M.heart } : null };
};
// where everybody stands: two sides facing each other, the seals in an arc on the far side, the heart between
export const layout = o => {
  const P = o.P, seat = (i, team) => { const s = team ? 1 : -1, k = o.who.filter((w, j) => w && w.team === team && j < i).length, n = o.who.filter(w => w && w.team === team).length, q = (k - (n - 1) / 2) * 3.4; return { x: P.x + s * 5.5 * P.dx - q * P.dz, z: P.z + s * 5.5 * P.dz + q * P.dx }; }, a0 = Math.atan2(P.dz, P.dx), J = o.job;
  return { seed: o.seed, me: o.me || 0, x: P.x, z: P.z, look: P.look, rules: P.rules, who: o.who.map((w, i) => w && { ...w, ...seat(i, w.team) }), job: J && { ...J, spots: J.spots && Array.from({ length: J.spots }, (_, i) => { const a = a0 + (P.turn || 0) + (i / (J.spots - 1) - .5) * (P.arc || 2.4), r = P.r || 13; const kind = J.kinds ? J.kinds[i % 2] : J.kind; return { kind, x: P.x + Math.cos(a) * r, z: P.z + Math.sin(a) * r, need: JOBS[kind].need }; }), heart: J.heart && { x: P.x + 2.5 * P.dx, z: P.z + 2.5 * P.dz, hp: J.heart } } };
};
