// How sharp the picture is, decided by how the phone is coping. It looks at how many pictures really arrive in a second, not at a wobble here and there.
// When it's too few the picture gets smaller, but only for as long as that helps: if going down to less than half the dots changes nothing, the size was never the trouble,
// so the sharp picture comes straight back and the extras go instead, one at a time. A sudden stumble gives way at once and is forgotten as quickly.
export class Pace {
  constructor({ tiers, touch, tier, k, lite = () => 0, extras = () => {} }) { Object.assign(this, { T: tiers, tier, k, lite, extras, up: touch ? 2 : 3, goal: 16.7, cool: 90, n: 0, sum: 0, good: 0, top: 1, raised: 0, from: null, steps: 0, hold: 0, crash: null, burnt: 0, lifts: 0, vain: 0, calm: 0, odd: 0 }); }
  px(k = this.k, t = this.tier) { return (this.T[t].max * k) ** 2; }
  // one picture took this long. Says whether the size has changed
  tick(ms) {
    if (ms > 1500) { this.n = this.sum = 0; return false; }
    // one long gap is something being loaded, not a picture being painted. It says nothing about how big the picture ought to be
    if (ms > 100) { if (++this.odd < 4) return false; } else this.odd = 0; if (this.cool > 0) { this.cool -= Math.max(1, ms / 16.7); this.n = this.sum = 0; return false; } this.n++; this.sum += ms; if (this.n < 50 && (this.sum < 900 || this.n < 4)) return false;
    const m = this.sum / this.n, k0 = this.k, t0 = this.tier, L = this.lite(); this.n = this.sum = 0; const set = (k, t) => { this.k = k; this.tier = t; };
    if (m > this.goal * 1.17) {
      this.good = this.calm = 0; const low = !this.tier && this.k < .60; if (this.raised) { this.top = this.k - .05; this.raised = 0; }
      if (m > 70) { if (!low && this.burnt < 2) this.crash = [this.k, this.tier]; if (low && L < 3) { this.extras(L + 1); this.cool = 20; } set(low ? .50 : .58, 0); this.from = null; this.hold = 0; }
      else if (this.hold > 0 && !(m > this.goal * 2.2 && this.goal < 20)) { this.hold--; if (L < 3 && m > this.goal * 1.25) { this.extras(L + 1); this.cool = 20; } else if (this.goal < 20 && m > 30 && m < 36) { if (!this.probe) { this.probe = [this.k, this.tier]; set(.55, 0); this.hold += 2; } else { this.goal = 33.4; set(...this.probe); this.probe = null; } } } // stuck at half speed: one look at the very smallest. If even that's no faster the screen itself is running slow (battery saver), and the sharp picture stays
      else if (!this.tier && this.k <= .88 && m < 26 && this.goal < 20) { if (L < 3) { this.extras(L + 1); this.cool = 20; } this.from = null; } // 40 to 50 a second and already on the smallest setting: a blur wouldn't be worth the few it might buy. The extras go instead
      else {
        if (!this.from) { this.from = [this.k, this.tier, m]; this.steps = 0; } else if (this.steps >= 2 && this.px() < this.px(this.from[0], this.from[1]) * .42) { if (this.from[2] / m < 1.10) { const [a, b] = this.from; set(a, b); this.from = null; this.hold = 14 * 3 ** this.vain++; if (L < 3) this.extras(L + 1); this.cool = 14; return true; } this.from = [this.k, this.tier, m]; this.steps = 0; }
        this.steps++; const k = this.k - (m > 40 ? .16 : m > 24 ? .10 : .07); if (k < .52) { if (this.tier > 0) set(.74, this.tier - 1); else { set(.50, 0); if (low && L < 3) { this.extras(L + 1); this.cool = 20; } } } else this.k = k; }
    } else {
      if (this.probe) { this.probe = null; this.hold = 0; this.top = 1; } if (this.hold > 0) this.hold--; if (this.crash) { if (++this.good > 2) { set(Math.max(.58, this.crash[0] - .1), this.crash[1]); this.crash = null; this.burnt++; this.raised = 1; this.good = 0; this.from = null; } }   // a passing stumble: straight back to nearly where it was
      else { this.from = null; this.good++; if (++this.calm > 20) { this.calm = 0; this.top = Math.min(1, this.top + .12); } if (this.raised && this.good > 3) this.raised = 0; if (L && this.good > 5 && this.lifts < 3) { this.extras(L - 1); this.lifts++; this.good = 0; this.raised = 1; } else if (this.good > 4) { if (this.k < this.top - .03) this.k = Math.min(1, this.k + .06); else if (this.tier < this.up && this.top >= 1) set(.78, this.tier + 1); if (this.k !== k0 || this.tier !== t0) { this.raised = 1; this.good = 0; } } }
    }
    if (this.k === k0 && this.tier === t0) return false; this.cool = Math.max(this.cool, 14); return true;
  }
}
// The quick half of the same job. Sixty a second means every picture on time, not sixty on average, so this one watches for single late ones. It can change how many dots are painted
// from one picture to the next for nothing (see dial in gfx.js), so it gives way the moment two come late together, and takes it back a little at a time while nothing is late. It remembers
// where the trouble began and stays under it, for longer each time, or it would stumble over the same step every few seconds. And if painting less doesn't help, painting was never the
// trouble: it puts the picture back and leaves the rest to Pace
export class Gov {
  constructor(set, floor = .70) { Object.assign(this, { set, floor, s: 1, late: [], n: 0, ok: 0, top: 1, hold: 0, fails: 0, wait: 0, low: 0, off: 0 }); }
  put(s) { s = Math.max(this.floor, Math.min(1, s)); if (Math.abs(s - this.s) < .004) return; this.s = s; this.set(s); }
  clear() { this.late.length = 0; this.ok = 0; this.wait = 20; }
  // one picture took this long, and this is how long it should have taken
  tick(ms, goal) {
    this.n++; if (ms > 100) { this.clear(); return; } if (this.off > 0) { if (--this.off === 0) this.clear(); return; } if (this.wait > 0) { this.wait--; return; }
    if (this.hold > 0 && --this.hold === 0) this.top = Math.min(1, this.top + .08);
    if (ms > goal * 1.35) { this.ok = 0; this.late.push(this.n); while (this.late.length && this.late[0] < this.n - 30) this.late.shift(); if (this.late.length < 2) return; const all = this.late.length; this.late.length = 0;
      if (this.s <= this.floor + .005) { if (++this.low > 3) { this.low = 0; this.off = 1500; this.put(1); } return; } // as small as it goes and still late: not our doing
      this.top = Math.max(this.floor, this.s - .03); this.hold = Math.min(5400, 700 * 2 ** Math.min(3, this.fails++)); this.put(this.s * (ms > goal * 1.9 || all > 2 ? .90 : .94)); this.wait = 6; return; }
    if (++this.ok > 45) { this.ok = 0; this.low = 0; if (this.s < this.top - .005) this.put(Math.min(this.top, this.s + .025)); else if (this.hold === 0 && this.top < 1) this.hold = 300; if (this.fails && this.n % 3600 < 46) this.fails--; }
  }
}
