// WHAT ONE THING DOES TO ANOTHER. Water puts fire out and makes steam, and a lot of it at once goes off. Water on sand is a puddle, earth turned through a
// puddle is mud, cold makes either of them ice, and enough heat makes glass of the sand. Lightning runs through whatever's wet and goes to everybody
// standing in it, whoever sent it. People carry it with them: wet, burning, chilled until they're frozen, muddy, charged. Nobody's given an advantage here.
// Whoever has one has it because of what they're standing in, what they're covered with, and what they're made of.
use super::*;
pub const NG: usize = 14;
pub const P_WET: u8 = 1; pub const P_MUD: u8 = 2; pub const P_ICE: u8 = 3; pub const P_GLASS: u8 = 4; pub const P_HOT: u8 = 5;
// something lying on the ground: where, how wide, how wide it's getting, how much of it there is, and what's being mixed into it
#[derive(Clone, Copy)] #[repr(C)] pub struct Gp { pub p: P3, pub r: f32, pub to: f32, pub s: f32, pub mix: f32, pub age: f32, pub kind: u8, pub on: u8, pub own: u8, pub was: u8 }
pub const G1: Gp = Gp { p: O3, r: 0.0, to: 0.0, s: 0.0, mix: 0.0, age: 0.0, kind: 0, on: 0, own: 0, was: 0 };
// what happened, for the picture and the sound
pub const X_REACT: u32 = 90; pub const X_STANCE: u32 = 91; pub const X_TURN: u32 = 92;
pub const R_STEAM: usize = 1; pub const R_QUENCH: usize = 2; pub const R_LIVE: usize = 3; pub const R_SHOCK: usize = 4; pub const R_GROUND: usize = 5; pub const R_MUD: usize = 6; pub const R_FREEZE: usize = 7; pub const R_SHATTER: usize = 8; pub const R_MELT: usize = 9; pub const R_STORM: usize = 10; pub const R_SNUFF: usize = 11; pub const R_GLASS: usize = 12; pub const R_SHARDS: usize = 13; pub const R_CRUST: usize = 14; pub const R_ORB: usize = 15; pub const R_BACK: usize = 16; pub const R_HUSH: usize = 17; pub const R_WARP: usize = 18; pub const R_SMOTHER: usize = 19; pub const R_SHORT: usize = 20; pub const R_SKY: usize = 21; pub const R_THAW: usize = 22;
fn most(kind: u8) -> f32 { match kind { P_WET => 3.3, P_MUD => 3.3, P_ICE => 3.2, P_GLASS => 2.5, _ => 2.5 } }

impl El {
  pub fn react(&mut self, by: usize, what: usize, p: P3, size: f32, on: usize) { self.say(X_REACT, by.min(NB - 1), what, p, O3, size, on as f32); }
  fn foes(&self, a: usize, b: usize) -> bool { a >= NB || b >= NB || self.b[a].team != self.b[b].team }

  // ---- a blow with an element in it meets somebody: how much harder or softer it lands for what they're covered with, and what it leaves on them
  pub fn meet(&mut self, q: usize, by: usize, el: u8, guard: bool) -> f32 {
    let b = self.b[q]; if b.still == 1 { return 1.0; } let c = [b.p[0], b.p[1] + 1.1, b.p[2]]; let mut m = 1.0f32; let mut did = 0; let half = if guard { 0.5 } else { 1.0 }; let up = b.gr == 0 && b.p[1] - land(b.p[0], b.p[2]).max(0.0) > 1.1; let gale = l3(self.wind(c)) > 6.5;
    // ice round somebody goes when they're struck, and it goes into them
    if b.frz > 0.0 { let z = &mut self.b[q]; z.frz = 0.0; z.frc = 4.5; z.ice = 0.0; z.stun = z.stun.min(0.05); if el == FIRE || el == LAVA { z.wet = 0.7; m = 1.15; did = R_MELT; } else { m = match el { TONE => 1.55, EARTH => 1.40, _ => 1.22 }; did = R_SHATTER; } }
    let z = &mut self.b[q]; match el {
      WATER => { z.wet = (z.wet + 0.30 * half).min(1.0); z.mud = (z.mud - 0.25).max(0.0); if b.hot > 0.30 { z.hot = 0.0; if did == 0 { did = R_QUENCH; } } }
      FIRE => { let dry = 1.0 - 0.8 * b.wet; z.hot = (z.hot + 0.14 * half * dry * Self::skin(b.el)).min(1.0); z.mud = (z.mud - 0.4).max(0.0); if b.wet > 0.42 && did == 0 { m *= 1.0 - 0.28 * b.wet; z.wet = (b.wet - 0.40).max(0.0); did = R_STEAM; } else if did == 0 && (b.el == AIR || gale) { m *= 1.16; z.hot = (z.hot + 0.10 * half).min(1.0); did = R_STORM; } }
      LAVA => { let dry = 1.0 - 0.8 * b.wet; z.hot = (z.hot + 0.16 * half * dry * Self::skin(b.el)).min(1.0); z.mud = 0.0; if b.wet > 0.42 && did == 0 { m *= 1.0 - 0.25 * b.wet; z.wet = (b.wet - 0.45).max(0.0); did = R_CRUST; } }
      EARTH => { z.chg = 0.0; if b.wet > 0.34 && !up && b.el != WATER { z.mud = (z.mud + 0.65 * half).min(1.0); z.wet = (b.wet - 0.35).max(0.0); if did == 0 { did = R_MUD; } } if b.hot > 0.25 || b.el == FIRE { z.hot = 0.0; if b.el == FIRE && !guard { z.dmp = z.dmp.max(1.5); } if did == 0 { did = R_SMOTHER; } } }
      AIR => { z.wet = (z.wet - 0.22).max(0.0); if b.el == FIRE { z.fo = (z.fo + 30.0).min(1000.0); } else if b.hot > 0.30 { z.hot = (z.hot + 0.22 * half).min(1.0); m *= 1.18; if did == 0 { did = R_STORM; } } else if b.hot > 0.05 { z.hot = 0.0; if did == 0 { did = R_SNUFF; } } }
      BOLT => { z.chg = (z.chg + 0.30 * half).min(1.0); if b.el == EARTH && !up { m *= 0.76; z.chg = 0.0; if did == 0 { did = R_GROUND; } } else if b.mud > 0.3 { m *= 0.72; z.mud = (z.mud - 0.3).max(0.0); z.chg = 0.0; if did == 0 { did = R_GROUND; } } else if b.wet > 0.25 { m *= 1.0 + 0.34 * b.wet; if did == 0 { did = R_SHOCK; } } else if up { m *= 1.14; if did == 0 { did = R_SKY; } } }
      PULL => { z.wet = (z.wet - 0.15).max(0.0); if b.el == LAVA || b.hot > 0.45 { m *= 0.84; if did == 0 { did = R_BACK; } let a = &mut self.b[by]; a.hot = (a.hot + 0.22 * Self::skin(a.el)).min(1.0); } else if b.el == AIR && up { m *= 0.80; let z = &mut self.b[q]; z.bv = m3(z.bv, 0.55); } }
      TONE => { if b.el == AIR && (up || gale) { m *= 0.76; if did == 0 { did = R_HUSH; } } else if b.el == PULL && (b.r0 > 0.12 || guard || self.orb(q)) { m *= 0.78; if did == 0 { did = R_WARP; } } }
      _ => {} }
    if did > 0 { if self.b[q].rcd <= 0.0 { self.b[q].rcd = 0.75; self.react(by, did, c, 1.0, q); } else if m > 1.0 { m = 1.0 + (m - 1.0) * 0.5; } }
    if el == BOLT { self.live([b.p[0], b.p[1], b.p[2]], by, 0.55 * half, q); } if el == TONE { self.ring(c, 2.6, by); } if did == R_STEAM || did == R_CRUST { for k in 0..7 { let o = self.ball(0.5); self.put(M_STEAM, a3(c, o), [o[0] * 4.0, 2.0 + 0.3 * k as f32, o[2] * 4.0], 105.0, by as u8, 0, 1.2); } }
    m }
  // how much of the heat gets in
  pub fn skin(el: u8) -> f32 { match el { FIRE => 0.25, LAVA => 0.15, WATER => 0.75, EARTH => 0.8, _ => 1.0 } }
  // a stone in gravity's hold: sound goes round it
  pub fn bent(&self, k: usize, by: usize) -> bool { let h = self.k[k].held as usize; h > 0 && h != by + 1 && self.b[h - 1].el == PULL }
  // is there something going round them
  fn orb(&self, q: usize) -> bool { self.b[q].kh > 0 || self.b[q].nh > 20 }

  // ---- what people are covered with, and what that does
  pub fn carry(&mut self, i: usize, press: u32) { let mut b = self.b[i]; if b.ko > 0 || b.still == 1 { b.frz = 0.0; self.b[i] = b; return; }
    b.mud = (b.mud - D * 0.11).max(0.0); b.ice = (b.ice - D * 0.15).max(0.0); b.chg = (b.chg - D * 0.09).max(0.0); for c in [&mut b.dmp, &mut b.rcd, &mut b.slk, &mut b.frc] { *c = (*c - D).max(0.0); }
    if b.el == WATER && b.wet < 0.30 { b.wet = (b.wet + D * 0.16).min(0.30); } let c = [b.p[0], b.p[1] + 1.1, b.p[2]]; let by = (b.lastby as usize).min(NB - 1);
    // a fire that's been rained on
    if (b.el == FIRE || b.el == LAVA) && b.wet > 0.52 && b.dmp < 0.2 { b.dmp = 1.5; b.wet -= 0.36; b.fo = (b.fo - 28.0).max(0.0); if b.rcd <= 0.0 { b.rcd = 0.8; self.react(by, if b.el == FIRE { R_QUENCH } else { R_CRUST }, c, 1.0, i); } }
    // wet, with a charge on them: it all lets go at once
    if b.wet > 0.55 && b.chg > 0.42 && b.el != BOLT { b.chg = 0.0; b.jq += 21000.0; b.stun = b.stun.max(0.22); if b.rcd <= 0.0 { b.rcd = 0.8; self.react(by, R_SHORT, c, 1.0, i); } }
    if b.ice >= 1.0 && b.frc <= 0.0 && b.frz <= 0.0 && b.inv <= 0.0 && b.st != GREAT { b.ice = 0.0; b.frz = 1.05; b.stun = 1.05; b.hot = 0.0; if b.gr == 1 { b.st = REEL; } else { b.st = FALL; } b.t = 0.0; b.r0 = 0.0; b.v = [b.v[0] * 0.2, b.v[1].min(0.0), b.v[2] * 0.2]; self.b[i] = b; self.drop_all(i); b = self.b[i]; self.react(by, R_FREEZE, c, 1.0, i); }
    // struggling gets them out of it sooner
    if b.frz > 0.0 { let n = press.count_ones() as f32; b.frz -= D + 0.055 * n.min(2.0); b.stun = b.frz.max(0.02); if b.gr == 1 { b.v[0] *= 0.8; b.v[2] *= 0.8; } if b.frz <= 0.0 || b.hot > 0.28 { b.frz = 0.0; b.frc = 4.5; b.stun = 0.0; b.wet = b.wet.max(0.5); self.react(i, R_THAW, c, 0.5, i); } }
    self.b[i] = b; }

  // ---- what lies on the ground
  pub fn patch(&self, p: P3, pad: f32) -> usize { let mut at = usize::MAX; let mut best = pad; for q in 0..NG { let z = &self.gp[q]; if z.on == 0 { continue; } let l = hl(s3(z.p, p)) - z.r; if l < best { best = l; at = q; } } at }
  // some more of something comes down here
  pub fn pour(&mut self, kind: u8, p: P3, amt: f32, own: u8) { if wet_at(p[0], p[2]) > 0 { return; } let g = land(p[0], p[2]); if p[1] > g + 1.3 { return; } let at = self.patch(p, 0.55); let by = own as usize;
    if at < NG { let mut z = self.gp[at]; let c = [z.p[0], z.p[1] + 0.3, z.p[2]]; let mut say = 0; match (z.kind, kind) {
        (a, b) if a == b => { z.to = (z.to + amt * 0.55).min(most(a)); z.s = (z.s + amt).min(1.0); let k = (amt * 0.5).min(0.2); z.p = [z.p[0] + (p[0] - z.p[0]) * k, z.p[1], z.p[2] + (p[2] - z.p[2]) * k]; z.p[1] = land(z.p[0], z.p[2]); if a == P_HOT { z.mix += amt * if by < NB && self.b[by].el == LAVA { 0.12 } else { 1.0 }; if z.mix > 1.1 && slope(z.p[0], z.p[2])[1] > 0.86 { z.kind = P_GLASS; z.s = 1.0; z.to = z.r.max(1.3); z.mix = 0.0; z.age = 0.0; say = R_GLASS; } } }
        (P_WET, P_ICE) => { z.mix += amt; if z.mix > 0.22 { z.kind = P_ICE; z.mix = 0.0; z.s = z.s.max(0.8); z.age = 0.0; z.to = z.to.max(1.6); say = R_FREEZE; } }
        (P_MUD, P_ICE) => { z.mix += amt; if z.mix > 0.35 { z.kind = P_ICE; z.mix = 0.0; z.age = 0.0; say = R_FREEZE; } }
        (P_ICE, P_WET) | (P_MUD, P_WET) => { z.to = (z.to + amt * 0.4).min(most(z.kind)); z.s = (z.s + amt * 0.5).min(1.0); }
        (P_ICE, P_HOT) => { z.mix += amt; if z.mix > 0.30 { z.kind = P_WET; z.mix = 0.0; z.s = 0.8; z.age = 0.0; say = R_MELT; } }
        (P_WET, P_HOT) | (P_MUD, P_HOT) => { z.s -= amt * 0.8; if self.frame % 3 == 0 { let o = self.ball(z.r * 0.6); let v = [0.0, 2.4, 0.0]; self.put(M_STEAM, [c[0] + o[0], c[1], c[2] + o[2]], v, 100.0, own, 0, 1.0); } if z.s <= 0.0 { z.on = 0; if z.kind == P_WET { say = R_STEAM; } } }
        (P_HOT, P_WET) => { z.s -= amt * 1.5; if z.s <= 0.0 { z.kind = P_WET; z.s = 0.25; z.to = 0.9; z.mix = 0.0; z.age = 0.0; say = R_STEAM; } }
        (P_HOT, P_ICE) => { z.kind = P_WET; z.s = 0.4; z.mix = 0.0; z.age = 0.0; }
        _ => {} } self.gp[at] = z; if say > 0 { self.react(by, say, c, 0.6, 9); } return; }
    if amt < 0.004 || slope(p[0], p[2])[1] < 0.80 { return; } let mut to = 0; let mut low = 1e9; for q in 0..NG { let z = &self.gp[q]; if z.on == 0 { to = q; break; } if z.s < low { low = z.s; to = q; } }
    self.gp[to] = Gp { p: [p[0], g, p[2]], r: 0.15, to: (0.55 + amt).min(most(kind)), s: amt.min(1.0), mix: if kind == P_HOT { amt } else { 0.0 }, age: 0.0, kind, on: 1, own, was: kind }; }
  // the earth turned over here: if it was wet, it's mud
  pub fn soil(&mut self, p: P3, r: f32, by: usize) { for q in 0..NG { let z = self.gp[q]; if z.on == 1 && z.kind == P_WET && hl(s3(z.p, p)) < z.r + r { let y = &mut self.gp[q]; y.kind = P_MUD; y.s = y.s.max(0.75); y.to = (y.to * 1.15).min(most(P_MUD)); y.age = 0.0; y.mix = 0.0; y.own = by as u8; self.react(by, R_MUD, [z.p[0], z.p[1] + 0.3, z.p[2]], 0.7, 9); } } }
  // a note, or a great blow: ice and glass on the ground don't stand for it. What they turn into goes up, and after whoever's in the way
  pub fn ring(&mut self, c: P3, reach: f32, by: usize) { for q in 0..NG { let z = self.gp[q]; if z.on == 0 || (z.kind != P_ICE && z.kind != P_GLASS) || l3(s3(z.p, c)) > reach + z.r { continue; } self.gp[q].on = 0; let kind = if z.kind == P_ICE { K_ICE } else { K_CRYSTAL }; let aim = if by < NB { self.at(self.b[by].tgt).0 } else { z.p }; let n = n3([aim[0] - z.p[0], 0.0, aim[2] - z.p[2]]);
      for k in 0..5 { let a = k as f32 * 1.2566 + self.rnd(); let (s, co) = a.sin_cos(); let rr = z.r * 0.55; let p = [z.p[0] + co * rr, z.p[1] + 0.35, z.p[2] + s * rr]; let v = [co * 3.0 + n[0] * 9.0, 7.5 + 2.0 * self.rnd(), s * 3.0 + n[2] * 9.0]; let at = self.stone(kind, p, v, 0.20, by as u8, 0); if at < NK { self.k[at].age = 0.7; } }
      for w in 0..NB { let o = self.b[w]; if o.on == 1 && o.ko == 0 && o.gr == 1 && hl(s3(o.p, z.p)) < z.r + 0.4 && self.foes(w, by) { let t = &mut self.b[w]; t.jq += 24000.0 * if t.st == WARD { 0.35 } else { 1.0 }; t.j = a3(t.j, [0.0, 15000.0, 0.0]); t.lastby = by as u8; } } self.react(by, R_SHARDS, [z.p[0], z.p[1] + 0.4, z.p[2]], z.r, 9); } }
  // lightning in water goes to everybody standing in it
  pub fn live(&mut self, p: P3, by: usize, k: f32, skip: usize) { if k < 0.05 || self.rxl > 0.6 { return; } let sea = wet_at(p[0], p[2]) > 0 && p[1] < 0.5; let at = if sea { NG } else { let a = self.patch(p, 0.0); if a < NG && self.gp[a].kind == P_WET && self.gp[a].s > 0.2 && p[1] - self.gp[a].p[1] < 1.0 { a } else { return; } }; let mut any = false; let mut all = 0u32; if at < NG { all = 1 << at; for _ in 0..4 { let was = all; for q in 0..NG { if all >> q & 1 == 1 || self.gp[q].on == 0 || self.gp[q].kind != P_WET { continue; } for w in 0..NG { if all >> w & 1 == 1 && hl(s3(self.gp[q].p, self.gp[w].p)) < self.gp[q].r + self.gp[w].r + 0.3 { all |= 1 << q; break; } } } if all == was { break; } } }
    for w in 0..NB { let o = self.b[w]; if o.on == 0 || o.ko == 2 || w == skip || o.still == 1 || o.inv > 0.0 { continue; } let inn = if sea { wet_at(o.p[0], o.p[2]) > 0 && o.p[1] < 0.35 && hl(s3(o.p, p)) < 12.0 } else { o.gr == 1 && (0..NG).any(|q| all >> q & 1 == 1 && hl(s3(o.p, self.gp[q].p)) < self.gp[q].r) }; if !inn { continue; } any = true;
      let f = k * if w == by { 0.45 } else if !self.foes(w, by) { 0.35 } else { 1.0 } * if o.el == BOLT { 0.6 } else { 1.0 }; let to = [o.p[0], o.p[1] + 0.9, o.p[2]]; self.say(X_ARC, by, if w == by { 9 } else { w }, p, to, 0.5 * k + 0.2, 1.0); let t = &mut self.b[w]; t.jq += 26000.0 * f; t.chg = (t.chg + 0.2 * f).min(1.0); if w != by { t.stun = t.stun.max(0.22 * f); t.lastby = by as u8; } }
    if any && self.rxl <= 0.0 { self.rxl = 0.9; self.react(by, R_LIVE, [p[0], p[1].max(0.1) + 0.2, p[2]], if sea { 3.0 } else { self.gp[at].r }, 9); } }
  // and where it goes into dry sand it leaves a skin of glass
  pub fn fused(&mut self, p: P3, k: f32, by: usize) { if wet_at(p[0], p[2]) > 0 || p[1] > land(p[0], p[2]) + 1.4 { return; } let a = self.patch(p, 0.0); if a < NG { if self.gp[a].kind == P_WET { self.live(p, by, k, 9); } return; } if k > 0.62 { self.pour(P_HOT, [p[0], land(p[0], p[2]), p[2]], 0.9, by as u8); let a = self.patch(p, 0.3); if a < NG && self.gp[a].kind == P_HOT { self.gp[a].mix += 0.5; } } }
  // a great deal of water turned to steam at once
  pub fn burst(&mut self, c: P3, by: usize, k: f32) { self.bang(c, 5.5, 17.0 * k); for w in 0..NB { let o = self.b[w]; if o.on == 0 || o.ko == 2 || o.still == 1 { continue; } let e = s3([o.p[0], o.p[1] + 0.9, o.p[2]], c); let l = l3(e); if l > 3.8 { continue; } let f = k * (1.0 - l / 4.6) * if o.st == WARD { 0.35 } else { 1.0 }; let n = n3([e[0], 0.0, e[2]]); let t = &mut self.b[w]; t.j = a3(t.j, m3(a3(n, [0.0, 0.5, 0.0]), 26000.0 * f)); if self.foes(w, by) { let t = &mut self.b[w]; t.jq += 13000.0 * f; t.lastby = by as u8; } } self.react(by, R_STEAM, c, 1.6 * k, 9); }

  // every step: what lies about spreads, dries and cools, and does what it does to whoever's on it
  pub fn lie(&mut self) { self.rxt = (self.rxt - D).max(0.0); self.rxl = (self.rxl - D).max(0.0); if self.stm > 13.0 && self.rxt <= 0.0 { self.rxt = 1.5; let c = self.stp; let by = self.sty as usize; let k = (0.55 + self.stm * 0.012).min(1.15); self.stm = 0.0; self.burst(c, by, k); } self.stm *= 0.90;
    for q in 0..NG { let mut z = self.gp[q]; if z.on == 0 { continue; } z.age += D; z.r += (z.to - z.r) * 0.07; z.s -= D * match z.kind { P_WET => 0.050 - 0.04 * self.rain, P_MUD => 0.055, P_ICE => 0.060, P_GLASS => 0.035, _ => 0.24 }; let u = l3(self.wind([z.p[0], z.p[1] + 0.8, z.p[2]])); if u > 5.0 { z.s -= D * (u - 5.0) * match z.kind { P_WET => 0.020, P_HOT => 0.060, _ => 0.0 }; } if z.s <= 0.0 || wet_at(z.p[0], z.p[2]) > 0 { z.on = 0; self.gp[q] = z; continue; } z.p[1] = land(z.p[0], z.p[2]); self.gp[q] = z;
      for w in 0..NB { let o = self.b[w]; if o.on == 0 || o.ko > 0 || o.still == 1 || o.gr == 0 || o.p[1] - z.p[1] > 1.1 || hl(s3(o.p, z.p)) > z.r * 0.92 { continue; } let t = &mut self.b[w]; match z.kind { P_WET => { if t.wet < 0.42 { t.wet += D * 0.9; } } P_MUD => { if o.el != EARTH { t.mud = (t.mud + D * 1.7).min(0.85); } } P_ICE => { if o.el != WATER { t.slk = 0.12; } if t.ice < 0.35 && o.el != WATER { t.ice += D * 0.3; } } P_HOT => { if self.foes(w, z.own as usize) { let t = &mut self.b[w]; t.hot = (t.hot + D * 0.85 * Self::skin(o.el) * z.s * (1.0 - 0.8 * o.wet)).min(0.8); if (z.own as usize) < NB { t.lastby = z.own; } } } _ => {} } } } }

  // gravity has no favourites: whatever's loose nearby comes too, stones first. Some of it's still burning
  pub fn gather(&mut self, i: usize) { let b = self.b[i]; let me = i as u8; let hd = me + 1; let c = b.c; if b.fo < 2.0 { return; } let mut got = 0; if self.frame % 4 == 0 && b.kh < 8 { let mut best = 4.6; let mut at = NK; for q in 0..NK { let r = &self.k[q]; if r.on == 0 || r.held > 0 || r.up == 2 || r.r > 0.95 || (r.own == me && r.age < 1.2) { continue; } let l = l3(s3(r.p, c)); if l < best { best = l; at = q; } } if at < NK { let kh = self.b[i].kh; let r = &mut self.k[at]; r.held = hd; r.up = 0; r.a = kh; r.led = 0; if r.own != me { got += 40; } r.own = me; self.b[i].kh += 1; } }
    if b.nh < 130 { let mut heat = 0.0; for p in 0..NP { let k = self.kd[p]; if k == 0 || self.held[p] > 0 || k == M_ION || k == M_AIR || k == M_STEAM { continue; } if l3(s3(self.x[p], c)) < 2.5 { if k == M_LAVA || k == M_FIRE { if self.own[p] != me { heat += if k == M_LAVA { 0.014 } else { 0.003 }; } continue; } if self.own[p] != me { got += 1; } self.held[p] = hd; self.own[p] = me; } } if heat > 0.0 { let t = &mut self.b[i]; t.hot = (t.hot + heat).min(1.0); if t.rcd <= 0.0 && t.hot > 0.35 { t.rcd = 1.2; self.react(i, R_BACK, c, 0.8, i); } } }
    if got > 20 && self.b[i].rcd <= 0.0 { self.b[i].rcd = 1.2; self.react(i, R_ORB, c, 1.0, i); } }
  // a twister with fire in it is a fire twister, and it belongs to whoever's turning it
  pub fn feed(&mut self, i: usize, c: P3) { let me = i as u8; let mut n = 0; for p in 0..NP { if self.kd[p] == M_FIRE && self.held[p] == 0 { let e = s3(self.x[p], c); if hl(e) < 3.4 && e[1] > -0.5 && e[1] < 9.0 { n += 1; self.own[p] = me; self.life[p] = self.life[p].max(0.25); } } } let a = self.patch(c, 1.0); if a < NG && self.gp[a].kind == P_HOT { n += 10; self.gp[a].s = (self.gp[a].s + D * 0.3).min(1.0); } for q in 0..NB { let o = self.b[q]; if o.on == 1 && q != i && hl(s3(o.p, c)) < 2.6 && o.hot > 0.25 { n += 10; } } if n >= 9 { self.b[i].b0 = 70; } if self.b[i].b0 == 0 { return; } self.b[i].b0 -= 1;
    for q in 0..3 { let a = self.frame as f32 * 0.37 + q as f32 * 2.094; let (s, co) = a.sin_cos(); let u = self.rnd(); let y = u * u * 5.0; let rr = 0.5 + 0.28 * y; self.put(M_FIRE, [c[0] + co * rr, c[1] + 0.3 + y, c[2] + s * rr], [-s * 9.0 - co * 4.0, 2.0, co * 9.0 - s * 4.0], 1250.0, me, 0, 0.7); } if self.rxl <= 0.0 { self.rxl = 1.1; self.react(i, R_STORM, [c[0], c[1] + 1.5, c[2]], 1.6, 9); } }

  // ---- sent flying, and the moment that stretches: time enough to go after them, or for them to get ready for it
  pub fn flight(&mut self, v: usize, go: f32) { let b = self.b[v]; let by = b.lastby as usize; if by >= NB || by == v || b.ko > 0 || b.hp <= 0.0 || b.still == 1 || go < 17.0 || self.lcd > 0.0 || self.lcn == 1 || self.phase != 1 || (self.b[by].ai > 0 && b.ai > 0) { return; } if matches!(self.b[by].nx, 1 | 5) { self.b[by].nx = 0; } self.lcv = v as u8; self.lcb = by as u8; self.lct = 0; self.lck = 1; self.lca = 0; self.lcd = 1.5; }
  // they've just sent somebody flying and could go after them
  pub fn threw(&self, i: usize) -> bool { self.lcv < 255 && self.lcb as usize == i && self.lck == 1 }
  pub fn sent(&self, i: usize) -> bool { self.lcv < 255 && self.lcb as usize == i && self.lck == 1 && self.lct > 12 && self.b[i].tgt == self.lcv }
  pub fn pace(&mut self) -> u32 { self.lcd = (self.lcd - D).max(0.0); if self.lcv == 255 { return 1; } let v = self.b[self.lcv as usize]; let a = self.b[self.lcb as usize]; if v.hs > 0.0 { return 1; } self.lct += 1; let t = self.lct; if v.st != FALL || v.ko > 0 || a.ko > 0 || t > 60 { self.lcv = 255; self.lck = 0; return 2; }
    if self.lck < 2 && a.st == SLIP && a.home == 1 { self.lck = 2; self.lca = t; } if self.lck == 2 { let l = l3(s3(v.p, a.p)); if a.st == JAB { self.lck = 4; return 1; } if a.st != SLIP { self.lck = 3; self.lca = t; return 3; } return if l < 9.0 { 3 } else { 2 }; }
    // there, an arm's length away, and both of them know it
    if self.lck == 3 { if a.st == JAB { self.lck = 4; return 1; } return if t - self.lca < 9 { 4 } else { 1 }; } if self.lck == 4 { return if v.cnt > 0.0 { 2 } else { 1 }; }
    let short = self.goal != 0; if a.st == REEL || a.st == FALL { return 1; } match t { 0..=6 => 1, 7..=9 => 2, 10..=12 => 3, 13..=24 => if short { if t < 19 { 4 } else { 2 } } else { 5 }, 25..=27 => 3, 28..=30 => 2, _ => 1 } }
  // whoever came after them finds them waiting
  pub fn turn(&mut self, i: usize, by: usize) { let (p, q) = (self.b[i].p, self.b[by].p); let n = n3([q[0] - p[0], 0.0, q[2] - p[2]]); { let b = &mut self.b[i]; b.st = IDLE; b.t = 0.0; b.stun = 0.0; b.flung = 0.0; b.cnt = 0.0; b.inv = 0.45; b.jug = 0; b.v = [0.0, 2.0, 0.0]; b.full = (b.full + 90.0).min(1000.0); b.fo = (b.fo + 200.0).min(1000.0); b.hs = 0.14; b.yaw = n[0].atan2(n[2]); } { let z = &mut self.b[by]; z.st = REEL; z.t = 0.0; z.stun = 0.95; z.took = 3; z.nx = 0; z.hs = 0.16; z.hitq = 1; z.v = a3(m3(n, 9.0), [0.0, 3.0, 0.0]); z.gr = 0; z.p[1] += 0.05; } self.drop_all(by); self.lcv = 255; self.lck = 0; self.say(X_TURN, i, by, [(p[0] + q[0]) * 0.5, p[1] + 1.1, (p[2] + q[2]) * 0.5], n, 1.0, 0.0); }
}
