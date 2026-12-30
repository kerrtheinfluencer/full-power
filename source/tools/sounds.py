# Every effect in the game, cut out of real recordings and laid on top of each other: python3 tools/sounds.py -> assets/sounds.mp3 and assets/sounds.json
import sys, os, json, subprocess, numpy as np
from tape import *
S = {}                                   # name -> (samples, how loud the loudest tenth of a second is on a phone, loops?)
def put(n, db, loop=False): return lambda f: S.__setitem__(n, (f, db, loop))
# layers are balanced the way a phone plays them: Q sets how loud a small speaker plays a layer, F how loud a big one does
def Q(x, db): return level(x, db, win=.05)
def F(x, db): return level(x, db, win=.05, ph=False)
H = hitat

# ------------------------------------------------------------------ fists: a slap, something heavy closing behind it, a body, a drum underneath
SMACK = [('o_slap-1', .005, 1.0), ('r_chop', .031, .84), ('o_slap-1', .005, 1.2), ('r_chop', .031, 1.0), ('o_ground_slam-5', .005, 1.0), ('o_slap-1', .005, .84)]
BODY = [('r_bookClose', .028, .90), ('o_wood_chop-5', .022, .72), ('r_doorClose_4', .07, .95), ('r_bookClose', .028, .74), ('m_Thud-Heavy-Dirt', .556, 1.0), ('o_wood_chop-5', .022, .60)]
def hit(i, r=1.0, w=1.0):
    s, b = SMACK[i % 6], BODY[i % 6]; x = mix(Q(H(*s[:2], .2, s[2]*r, .010*w, .020*w), -16), Q(H(*b[:2], .22, b[2]*r, .030*w, .035*w), -14), Q(H('k_Punch_medium_001', .018, .3, (1.15, 1.3, 1.05, 1.22, .98, 1.1)[i % 6]*r, .05*w, .05*w), -15.5), F(H('p_vk', .012, .3, 1.25*r, .035*w, .045*w), -13.5))
    return sat(mix(x, (Q(cut(f'r_cloth{2+2*(i % 2)}', .05, .16, 1.1), -27), .004)), 1.5)
for i, r in enumerate((1.0, 1.05, .94, .97, 1.0, 1.08)): put(f'hit{i}', -15)(lambda i=i, r=r: air(hit(i, r), .10, .34))
def heavy(i, r=1.0):                     # the one that ends a run: something breaks
    bone = [('m_Wood-Crack', .154, .9), ('m_Wood-Crack', 1.36, .95), ('m_Wood-Crack', .48, .8)][i % 3]
    x = mix(Q(hit(i+1, .84*r, 1.7), -12.5), Q(H(*bone[:2], .16, bone[2]*r, .03, .03), -16), Q(H('m_Thud-Heavy-Dirt', .449, .5, .85*r, .06, .08), -14.5), F(H(['p_tenl1', 'p_tenl2', 'p_tenl3'][i % 3], .03, .5, .82*r, .05, .08), -12)); return sat(x, 1.8)
for i, r in enumerate((1.0, .93, 1.06)): put(f'heavy{i}', -12.5)(lambda i=i, r=r: air(heavy(i, r), .16, .7))
def swing(i, r, d):                      # an arm going past, sleeve and all
    return mix(Q(hp(cut('m_Whoosh-Stick', .06, .34, r), 170), -14), (Q(shape(cut('r_knifeSlice', .06, .26, .62*r), (0, 0), (.08, 1), (.3, 0)), -20), .02), (Q(cut(['r_cloth2', 'r_cloth4', 'r_cloth1'][i % 3], .03, .3, r), -20), .03))[:int(d*SR)]
for i, (r, d) in enumerate(((1.25, .24), (1.45, .21), (1.1, .27))): put(f'swing{i}', -27)(lambda i=i, r=r, d=d: fade(swing(i, r, d), .01, .06))
for i, (r, d) in enumerate(((.8, .42), (.7, .46))): put(f'heave{i}', -22)(lambda i=i, r=r, d=d: fade(mix(swing(i, r, d), (Q(shape(cut('w_whoosh-medium-hard', .05, .4, .9*r), (0, 0), (.12, 1), (.4, 0)), -17), 0)), .015, .1))
def smash(i, r=1.0):                     # the hit that sends them off: a gun going off outdoors, inside a punch
    shot = [('o_gunshot-1', 2.05), ('o_gunshot-1', 3.43), ('o_gunshot-1', 4.605)][i % 3][:2]; d = 1.2 if i % 3 < 2 else .17
    return sat(mix(Q(heavy(i, .88*r), -11), Q(H(*shot, d, .92*r), -13), Q(H('f_firework-2', .059, 1.4, .95*r, .12, .28), -12.5), Q(H('r_doorClose_1', .2, .4, .75*r), -14.5), F(H('p_bdrum3', .09, 1.2, 1.05*r, .10, .16), -11.5), F(H('p_bdf1', .09, 1.3, .52*r, .18, .22), -8.5), (Q(cut('m_Rubble-Debris-Crash', .3, 1.2, 1.1, .02, .6), -21), .05)), 1.9)
for i, r in enumerate((1.0, .93, 1.07)): put(f'smash{i}', -9.5)(lambda i=i, r=r: air(smash(i, r), .22, 1.7))
def block(i, r=1.0):                     # hitting something that won't move: hard wood, hard hands
    return sat(mix(Q(H('f_gavel-1', (.975, .005, 2.073)[i % 3], .3, 1.12*r, .03, .035), -13.5), Q(H('r_bookClose', .028, .2, 1.1*r, .02, .03), -15), Q(H('o_hammer-1', .005, .2, .8*r, .015, .025), -19), Q(H('p_brk2', .01, .5, .72*r, .012, .05), -23), F(H('p_tenh1', .02, .3, 1.05*r, .03, .04), -14.5)), 1.4)
for i, r in enumerate((1.0, 1.08, .92)): put(f'block{i}', -18)(lambda i=i, r=r: air(block(i, r), .10, .36))
@put('parry', -14.5)                     # caught it: a hammer on an anvil, and the blow stopped dead
def _(): return sat(mix(Q(H('p_anv3', .01, 1.6, .84, .35, .35), -15.5), Q(H('o_clang-2', .005, 1.6, 1.25, .25, .3), -14), Q(H('p_brk1', .01, .8, .9, .03, .1), -18), Q(block(1, 1.1), -15), F(H('p_tenl3', .03, .4, 1.0, .05, .07), -14)), 1.3)
@put('crush', -11.5)                     # their guard breaking
def _(): return air(sat(mix(Q(H('m_Glass-Break-Bottle', .513, 1.5, .8), -10.5), (Q(H('m_Glass-Break-Bottle', .513, 1.3, 1.1), -15), .035), Q(H('o_car_crash-1', .053, 1.2, 1.05, .16, .22), -13), Q(H('m_Wood-Crack', .154, .5, .8), -14.5), Q(heavy(0, .8), -12), F(H('p_bdf1', .09, .9, 1.1, .08, .12), -12)), 1.7), .16, 1.4)
@put('tell', -19)                        # a blade leaving its sheath: they're about to move
def _(): return indoors(mix(Q(shape(cut('r_drawKnife2', .03, .42, 1.12), (0, .2), (.05, 1), (.4, 1)), -14), (Q(shape(cut('r_drawKnife1', .02, .3, 1.35), (0, 0), (.06, 1), (.3, .6)), -17), .03)), .10, .55)

# ------------------------------------------------------------------ moving
def flame(t, d, r, hold, tau, n='f_matchstick-1'): return H(n, t, d, r, hold, tau)   # a match catching, slowed down until it's a furnace
def dash(i, r=1.0): return air(sat(mix(Q(H('k_footstep_snow_001', .008, .3, .8*r, .03, .04), -17), Q(flame(.03, .8, .5*r, .05, .12), -15), (Q(shape(cut('w_whoosh-medium-hard', .12, .42, r), (0, .6), (.05, 1), (.4, 0)), -15.5), 0), F(H('p_frame', .005, .4, 1.2*r, .04, .07), -16.5)), 1.3), .10, .62)
for i, r in enumerate((1.0, 1.12)): put(f'dash{i}', -18.5)(lambda i=i, r=r: dash(i, r))
def vanish(i, r=1.0):                    # gone in one place, there in another: the air closing, and a whip
    return air(mix((Q(cut('w_reverse-whoosh-short-strong', .27, .075, 1.0*r, .02, .004), -17), 0), (Q(H('o_whip-1', .01, .4, 1.15*r, .012, .035), -15), .062), (Q(H('r_cloth2', .07, .2, 1.3*r), -20), .066), (F(H('p_tenh2', .02, .2, 1.5*r, .015, .025), -18), .062)), .14, .5)
for i, r in enumerate((1.0, 1.13)): put(f'vanish{i}', -18)(lambda i=i, r=r: vanish(i, r))
@put('fly', -18)                         # taking off: the ground gives a kick, then it's all air
def _(): return air(mix(Q(H('f_firework-4', 1.575, .8, .8, .05, .12), -16), Q(flame(.03, 1.2, .42, .14, .3), -15), (Q(shape(cut('w_whoosh-slow-hard', .22, .8, .8), (0, 0), (.12, 1), (.8, 0)), -15), .02), Q(H('m_Thud-Heavy-Dirt', .449, .4, .8, .05, .08), -17), F(H('p_bdf2', .09, .8, 1.2, .06, .12), -15)), .12, 1.1)
@put('launch', -17)                      # somebody leaving very fast
def _(): return fade(mix(Q(shape(bend(rec('o_airplane-1')[int(1.0*SR):int(5.6*SR)], 3.6, 1.7), (0, 0), (.05, 1), (.35, .8), (1.5, 0)), -15), Q(shape(bend(rec('o_whoosh-3')[:int(3.2*SR)], 1.7, .8), (0, .2), (.12, 1), (1.4, 0)), -15.5), Q(shape(cut('w_faller-1s-strong', 0, .85, .75), (0, .6), (.08, 1), (1.1, 0)), -17))[:int(1.5*SR)], .01, .3)
@put('brake', -18.5)                     # heels in the dirt
def _(): return air(mix(Q(shape(cut('o_dig-1', 0, .7, .62), (0, 1), (.1, .9), (.5, .25), (.7, 0)), -16), Q(shape(even(cut('m_Rubble-Debris-Crash', .5, .6, 1.5)), (0, 1), (.25, .5), (.55, 0)), -16.5), Q(H('k_footstep_snow_002', .01, .37, .65), -18), F(H('p_frame', .005, .3, 1.0, .03, .05), -18)), .08, .62)
for i, (t, q) in enumerate(((.81, 0), (1.51, 3), (2.28, 1))): put(f'step{i}', -33)(lambda t=t, q=q: mix(Q(H('m_Footsteps-Grass-Boots', t+.02, .3, 1.0, .1, .08), -15), Q(H(f'k_footstep_snow_00{q}', .01, .3, 1.1, .08, .06), -16)))
for i, (n, t) in enumerate((('o_splash-1', .06), ('o_swim-1', .24))): put(f'wade{i}', -31)(lambda n=n, t=t: mix(Q(H(n, t, .34, .8, .08, .07), -15), (Q(cut('o_water_flow-2', 1.0, .3, 1.2, .02, .2), -21), 0)))

# ------------------------------------------------------------------ the world breaking
def boom(i, r=1.0):                      # into the ground
    return sat(mix(Q(H(*[('f_firework-1', 1.386), ('f_firework-4', 1.575), ('o_gunshot-1', 3.43)][i % 3], .9, .85*r), -13), Q(H('f_firework-3', .005, 1.7, .8*r, .2, .5), -12.5), Q(die(cut('s_explosionCrunch_002', 0, 1.2, .8*r), .32), -14), (Q(shape(cut('m_Rubble-Debris-Crash', .08, 1.8, .9*r), (0, .3), (.12, 1), (1.8, 0)), -14.5), .03), F(H('p_bdrum3', .09, 1.6, .85*r, .14, .24), -11.5), F(H('p_bdf1', .09, 1.7, .48*r, .28, .34), -8), Q(H('m_Thud-Heavy-Dirt', .449, .9, .7*r), -14.5)), 1.8)
for i, r in enumerate((1.0, .9, 1.1)): put(f'boom{i}', -11)(lambda i=i, r=r: air(boom(i, r), .22, 1.9))
def pop(i, r=1.0): return sat(mix(Q(H(*[('f_firework-1', .037), ('f_firework-4', .02)][i % 2], .5, r), -14), Q(H('o_gunshot-3', (.705, 1.42)[i % 2], .15, .8*r), -15), Q(H('f_firework-2', .059, .7, 1.2*r, .06, .10), -14), Q(H('m_Thud-Heavy-Dirt', .449, .6, 1.0*r, .15, .12), -16), F(H('p_tenl2', .03, .4, .9*r, .05, .08), -13.5)), 1.7)
for i, r in enumerate((1.0, 1.12)): put(f'pop{i}', -16)(lambda i=i, r=r: air(pop(i, r), .16, .75))
def splash(i, k=1.0): return mix(Q(H(*[('o_splash-2', .01), ('o_splash-5', .11), ('o_splash-2', .12)][i % 3], .6, 1/k), -14), (Q(shape(cut('o_splash-3', .3, 1.0*k, 1/k), (0, 0), (.06, 1), (1.0*k, 0)), -14.5), .01), Q(H('m_Thud-Heavy-Dirt', .449, .3, .8/k, .04, .06), -18), F(H('p_tenl1', .03, .4, 1/k, .04, .07), -16))
for i, k in enumerate((.85, 1.0, 1.25)): put(f'splash{i}', -17)(lambda i=i, k=k: fade(splash(i, k)[:int((.62+.2*i)*SR)], .001, .2))
@put('plunge', -11)                      # hitting the sea from the sky
def _(): return sat(mix(Q(H('f_firework-2', .059, 1.6, .7, .2, .4), -13), Q(H('o_gunshot-1', 2.05, 1.0, .7), -15), Q(splash(2, 1.5), -12.5), (Q(shape(cut('o_ocean_wave-3', .4, 1.8, .8), (0, 0), (.25, 1), (1.9, 0)), -12.5), .05), (Q(shape(cut('o_rain-2', 1, 1.6), (0, 0), (.5, 1), (1.6, 0)), -19), .6), F(H('p_bdf1', .09, 1.8, .48, .28, .34), -8.5)), 1.6)[:int(2.4*SR)]
@put('rock', -11.5)                      # straight through a butte
def _(): return sat(mix(Q(H('o_gunshot-1', 3.43, 1.1, .7), -14), Q(cut('m_Rubble-Debris-Crash', .06, 2.0, .95, .003, .8), -11), Q(lp(H('o_car_crash-1', .053, 1.2, .7), 2600), -13.5), Q(H('m_Thunder-Close-Strike', .657, .7, 1.1, .12, .2), -14), (Q(shape(cut('m_Rubble-Debris-Crash', .2, 1.5, 1.5), (0, 0), (.3, 1), (1.5, 0)), -15), .35), F(H('p_bdf1', .09, 1.5, .52, .22, .28), -9.5)), 1.7)[:int(1.95*SR)]
@put('cloud', -20)
def _(): return mix(Q(shape(lp(cut('o_ocean_wave-2', .1, 1.3, 1.2), 2400), (0, 0), (.3, 1), (1.3, 0)), -14), Q(shape(cut('w_whoosh-slow-medium', .1, .9, .8), (0, 0), (.3, 1), (.9, 0)), -16))

# ------------------------------------------------------------------ power: fire catching, not a beep
put('level1', -23)(lambda: air(mix(Q(flame(.03, .7, .62, .08, .14), -15), F(H('p_frame', .005, .4, 1.1, .05, .08), -17)), .08, .6))
put('level2', -20)(lambda: air(mix(Q(flame(.03, .9, .5, .12, .18), -15), (Q(H('o_whip-1', .01, .3, .7, .01, .04), -21), 0), F(H('p_tenh1', .02, .5, .9, .06, .10), -15.5)), .10, .8))
@put('level3', -14.5)                    # full power
def _(): return air(sat(mix(Q(H('f_firework-4', 1.575, 1.0, .75, .08, .2), -14.5), Q(flame(.03, 1.6, .36, .3, .4), -14), Q(H('p_cr2', .1, 1.6, .9, .2, .45), -20), (Q(cut('o_electric-1', .4, .7, .9, .05, .4), -22), .05), F(H('p_bdf1', .09, 1.4, 1.0, .12, .22), -13), Q(H('p_tenl1', .03, .7, .9), -17)), 1.4), .14, 1.6)
@put('over', -11.5)                      # past the limit
def _(): return sat(mix(Q(H('m_Thunder-Close-Strike', .657, 1.9, 1.05, .5, .4), -14), Q(H('f_firework-3', .005, 1.6, .75, .3, .4), -13), Q(flame(.03, 1.9, .3, .5, .5), -13.5), Q(hp(H('p_cr1', .013, 2.0, .85, .25, .5), 1800), -18), Q(H('p_gong1', .03, 2.0, .7, .5, .5), -19), Q(lp(roar('o_roar-1', .55), 950), -15), F(H('p_bdf1', .09, 1.9, .48, .35, .40), -8.5)), 1.6)[:int(2.1*SR)]
def bolt(i, r=1.0):                      # something thrown: a mortar going off, and fire tearing away
    return air(sat(mix(Q(H('f_firework-4', .02, .3, .85*r), -15), Q(H('o_gunshot-2', (.697, 1.41, 2.12)[i % 3], .12, .62*r, .02, .03), -16), Q(flame(.03, .5, .78*r, .05, .09), -15), (Q(shape(cut('w_whoosh-fast-hard', .07, .2, .7*r), (0, .5), (.03, 1), (.25, 0)), -17), .01), F(H('p_tenl2', .03, .3, 1.15*r, .03, .05), -15)), 1.5), .12, .5)
for i, r in enumerate((1.0, 1.1, .91)): put(f'bolt{i}', -18)(lambda i=i, r=r: bolt(i, r))
@put('beamon', -11.5)
def _(): return sat(mix(Q(H('m_Thunder-Close-Strike', .657, 1.2, 1.2, .2, .25), -14), Q(H('f_firework-2', .059, 1.3, .8, .2, .3), -12.5), Q(H('o_gunshot-1', 3.43, .9, .8), -14), Q(flame(.03, 1.3, .32, .35, .35), -13.5), (Q(cut('o_electric-1', 1.0, .9, .8, .02, .5), -18.5), .01), F(H('p_bdf1', .09, 1.4, .52, .24, .28), -9)), 1.8)[:int(1.5*SR)]
@put('clash', -11)
def _(): return air(sat(mix(Q(H('o_clang-2', .005, 1.0, .75, .10, .14), -14), Q(hp(H('p_cr1', .013, 1.8, 1.0, .2, .4), 1800), -16.5), Q(H('o_gunshot-1', 2.05, 1.1, .85), -13), Q(H('o_car_crash-1', .053, 1.0, .8, .2, .2), -14.5), Q(H('f_firework-3', .005, 1.3, .85, .2, .3), -13), F(H('p_bdf1', .09, 1.4, .54, .24, .26), -9)), 1.8), .16, 1.7)
def horn(n, d, r=1.0, a=.05, b=.35, t=.02): return fade(cut(n, t, d, r), a, b)
@put('ready', -20)                       # the finishing move is ready: two drums and a horn, far off
def _(): return air(mix(F(H('p_tenl3', .03, .9, .85), -15), (F(H('p_bdf1', .09, 1.2, .95, .2, .25), -13), .17), (Q(shape(horn('hn_50', 1.15), (0, .3), (.2, 1), (.6, .8), (1.15, 0)), -16.5), .17), (Q(shape(horn('hn_43', 1.15, .94), (0, .3), (.2, 1), (.6, .8), (1.15, 0)), -18), .17), (Q(shape(cut('p_sus', .0, 1.2), (0, 0), (.35, 1), (1.2, 0)), -23), .1)), .16, 1.5)
@put('ring', -21)                        # you can leave for somewhere new: a gong, touched
def _(): return fade(mix(Q(H('p_gong3', .02, 1.5, 1.35), -16), (Q(shape(cut('w_whoosh-slow-soft', .1, .9, .9), (0, 0), (.35, 1), (.9, 0)), -20), 0))[:int(1.3*SR)], .001, .5)
@put('home', -20)                        # their own ground under them
def _(): return air(mix(F(H('p_bdf2', .09, 1.2, .9, .25, .25), -14), (F(H('p_tenl1', .03, .8, .8), -16), .19), (Q(flame(.03, 1.0, .4, .2, .25), -17), .19), (Q(shape(horn('tl_41', 1.1, .94), (0, .2), (.25, 1), (.6, .7), (1.1, 0)), -17.5), .19)), .12, 1.4)

# ------------------------------------------------------------------ voices: beasts, slowed down until they're the size of these
def low(x, f): return lp(x, f, 2)
def roar(n, r, t=0.0, d=9.0): return quiet_lines(cut(n, t, d, r, .03, .3), 700) if n.startswith('o_roar') else cut(n, t, d, r, .03, .3)
def beast(*l): return mix(*[(Q(low(roar(n, r, t, d), f), db), at) for n, r, t, d, f, db, at in l])
@put('roar0', -15)                       # Volt: a throat full of storm
def _(): return air(sat(mix(beast(('o_zombie-1', .62, .05, 1.6, 3000, -14, 0), ('o_roar-1', .85, 0, 1.6, 1900, -14, .02), ('o_zombie-2', .72, 0, 1.5, 2800, -16, .04)), (Q(shape(cut('o_electric-1', .5, 1.5), (0, 0), (.4, 1), (1.5, 0)), -19), 0), (Q(H('m_Thunder-Close-Strike', .657, 1.2, 1.3, .3, .3), -20), .1)), 1.8), .16, 1.7)
@put('roar1', -13.5)                     # Magmataur: a bull the size of a house
def _(): return air(sat(mix(beast(('f_pig-2', .34, 0, 1.6, 2600, -13, 0), ('o_roar-1', .5, 0, 1.7, 1500, -13.5, 0), ('o_zombie-4', .34, 0, 1.6, 1500, -15.5, .05)), (Q(shape(cut('m_Rubble-Debris-Crash', .2, 1.4, .7), (0, 0), (.3, 1), (1.4, 0)), -20), .1), (Q(flame(.03, 1.4, .3, .5, .4), -19), .05)), 2.0), .16, 1.8)
@put('roar2', -16)                       # Vorathul: breathing in what's left of the light
def _(): return sat(mix((Q(back(low(roar('o_zombie-2', .42, 0, 1.4), 2200)), -15), 0), (Q(back(low(roar('f_pig-4', .32, .05, 1.4), 2600)), -16), 0), (Q(shape(cut('o_breath-3', 1.3, 1.5, .42), (0, 0), (1.1, 1), (1.45, 0)), -16), 0), (Q(low(roar('o_roar-3', .5, 0, .9), 1500), -15), 1.1)), 1.6)[:int(1.8*SR)]
@put('roar3', -16)                       # Nyxara: something very large, under the water, singing
def _(): return air(sat(mix(beast(('o_horse-1', .36, .3, 1.7, 2600, -14, 0), ('o_cat-1', .32, .05, 1.6, 2200, -16.5, .1), ('o_zombie-3', .45, 0, 1.3, 2000, -17, .05)), (Q(shape(cut('o_water_flow-2', 2, 1.7, .8), (0, 0), (.5, 1), (1.7, 0)), -20), 0)), 1.5), .3, 1.9)
@put('roar4', -15)                       # Zarkaan: stone grinding on stone
def _(): return air(sat(mix((Q(shape(low(cut('o_sawing-1', 0, 1.6, .3), 2400), (0, 0), (.25, 1), (1.3, .7), (1.6, 0)), -16), 0), beast(('o_zombie-4', .4, 0, 1.5, 1800, -14.5, 0), ('f_pig-5', .36, .5, 1.5, 1500, -16, .05)), (Q(cut('o_ice-2', .4, 1.2, .8, .01, .3), -18), .05), (Q(shape(cut('m_Rubble-Debris-Crash', .15, 1.5, .6), (0, 0), (.2, 1), (1.5, 0)), -17), 0)), 1.7), .16, 1.8)

# ------------------------------------------------------------------ the finishing moves, scored beat by beat to the picture. Times are where the engine puts them
def arcs(d, s, rate=26, k=1.0):          # electricity: one real spark after another, over the buzz of a tube that won't light
    g = R(s); n = int(d*rate); at = np.sort(g.uniform(0, d, n)); y = mix(np.zeros(int(d*SR)), *[(H('m_Spark-Zap-Short', .021, .15, g.uniform(.55, 1.5)*k), t, g.uniform(.15, 1)**1.5) for t in at]); m = np.repeat(g.random(int(d*40)+2) > .45, int(SR/40)+1)[:int(d*SR)].astype(float); m = lp(m, 90, 1)
    return mix(Q(y, -15), Q(hp(grain('m_Detail-Tube-Buzz', 1, 18, d, 1.0*k, .4, s), 130)*m, -20), Q(cut('o_electric-1', g.uniform(0, 1.2), min(d, 1.6), .8*k), -20))[:int(d*SR)]
def hush(r=1.0, turn=.86):               # everything stops, the camera's on their face
    c = back(cut('p_cr1', .013, turn-.1, 1.0, .001, .3)); return mix(F(H('p_bdf1', .09, 1.6, .50*r, .22, .30), -9.5), Q(H('p_tenl1', .03, .9, .62*r), -15.5), Q(H('p_gong1', .03, 1.3, .55*r, .15, .35), -18), (Q(grow(c, 1.5), -19), .06))
def swell(n, end, d, r=1.0, p=2.0): x = cut(n, 0, 9, r); k = int(np.argmax(np.convolve(np.abs(x), np.ones(2205)/2205, 'same'))); i = max(0, k-int(d*SR)); y = x[i:k]; return (y*np.linspace(0, 1, len(y))**(p-1), end-len(y)/SR)   # a cymbal roll that arrives on time
def brass(notes, d, a=.35, z=.25, n='tl'):    # held notes, opening up
    pick = lambda k: min((m for m in ((41, 46, 50, 53) if n == 'tl' else (43, 46, 50, 53, 57, 60))), key=lambda m: abs(m-k)); return mix(*[shape(cut(f'{n}_{pick(k)}', .05, d, 2**((k-pick(k))/12), .05, .15), (0, .15), (a, .7), (d-z, 1), (d, 0)) for k in notes])
def score(d, *l, still=None): x = fade(sat(mix(np.zeros(int(d*SR)), *l), 1.6)[:int(d*SR)], .001, .03); return x if still is None else fit(fade(x[:int(still*SR)], .001, .006), d)   # still: the moment it all goes silent
@put('ult0', -11.5)
def _():                                 # Volt rides the lightning up, pulls a spear out of the dark, and comes back down with it
    return score(4.22, Q(hush(1.1), -12), (Q(grow(arcs(.7, 11), 1.5), -17), .16), (Q(H('m_Thunder-Close-Strike', .657, 2.2, 1.0, .32, .20), -10), .857), (Q(H('o_gunshot-1', 2.05, 1.0, .9), -13), .857), (Q(fade(cut('p_gong3', 1.0, 2.2, .62), .3, .5), -24), 1.2),
        (Q(grow(arcs(1.05, 12, 34, 1.1), 1.2), -15), 1.50), (Q((s := swell('p_sw1', 2.52, 1.1))[0], -16), s[1]), (Q(brass((40, 47, 52), 1.1), -17), 1.42), (Q(shape(cut('r_drawKnife2', .03, .4, .8), (0, .6), (.05, 1), (.4, .4)), -14), 2.49), (Q(H('p_brk1', .01, .9, .8, .06, .16), -17), 2.5), (Q(H('m_Thunder-Mid-Crack-Rumble', .95, .8, 1.1, .1, .2), -16), 2.5),
        (Q(shape(cut('o_whoosh-3', 0, 1.1, 1.1), (0, .2), (.9, 1), (1.05, .4)), -13.5), 3.12), (Q(shape(bend(rec('o_airplane-1')[int(4*SR):int(8*SR)], 1.6, 4.6), (0, .1), (.85, 1), (1.1, .5)), -13), 3.13), (Q(grow(arcs(.62, 13, 40)), -15), 3.55), (Q(shape(cut('m_Bed-Storm-Rain-Thunder', 2.8, .7, 1.2), (0, .1), (.6, 1)), -14), 3.52))
@put('ult1', -11.5)
def _():                                 # Magmataur puts his fist in the ground, the crack runs, the ground opens, and a sun comes down
    run = [(Q(H('m_Wood-Crack', (.154, 1.36, .48)[i % 3], .2, .62+.03*i), -17+.6*i), 1.17+.72*(1-(1-i/9)**.75)) for i in range(9)]
    return score(4.24, Q(hush(.9), -12), (Q(low(roar('f_pig-2', .32, 0, .9), 2200), -17), .15), (Q(boom(0, .85), -10.5), 1.095), *run, (Q(shape(grain('m_Rubble-Debris-Crash', .1, .9, .8, 1.0, .12, 3), (0, .3), (.7, 1)), -14), 1.16), (Q(boom(1, .9), -10.5), 1.91), (Q(H('m_Thunder-Close-Strike', .657, 1.2, .8, .2, .3), -14), 1.91),
        (Q(shape(grain('f_matchstick-1', .12, .9, 1.55, .32, .3, 4), (0, .35), (1.4, 1), (1.55, .9)), -12), 1.93), (Q(shape(grain('o_airplane-1', 1, 12, 1.55, 1.7, .4, 5), (0, .2), (1.5, 1)), -14), 1.93), (Q(brass((29, 36, 41), 1.5), -14), 1.95), (Q((s := swell('p_sw2', 3.43, 1.4))[0], -18), s[1]),
        (Q(shape(cut('w_faller-1s-strong', 0, .8, .55), (0, .5), (.1, 1), (.8, .8)), -14), 3.43), (Q(shape(grain('f_matchstick-1', .12, .9, .8, .26, .3, 6), (0, .6), (.7, 1)), -11.5), 3.43), (Q(shape(bend(rec('o_airplane-1')[int(1*SR):int(4*SR)], 3.8, 2.0), (0, .5), (.7, 1)), -12.5), 3.43))
@put('ult2', -11.5)
def _():                                 # Vorathul opens a hole in the sky; everything leans toward it; and then nothing at all
    g = R(31); fly = [(Q(H('m_Thud-Heavy-Dirt', (.449, .556, 1.165)[i % 3], .3, g.uniform(.7, 1.3), .03, .05), -24+i*.55), 1.2+2.15*(i/14)**.8) for i in range(14)]
    return score(3.95, Q(hush(.8), -12.5), (Q(grow(back(H('m_Thunder-Close-Strike', .657, .75, 1.0)), 1.2), -15), .11), (Q(H('p_gong1', .03, 2.0, .42, .5, .5), -13), .862), (Q(lp(boom(0, .62), 900), -12), .862),
        (Q(grow(grain('m_Wind-Gust-Corridor', 2.5, 7, 2.5, 1.6, .4, 7), 1.6, .04), -12), .925), (Q(grow(back(cut('o_ocean_wave-3', .1, 2.45, .8, .05, .02)), 1.6, .04), -13), .99), (Q(grow(back(low(roar('o_zombie-2', .36, 0, 2.2), 1700)), 1.6, .04), -15), 1.2), (Q(grow(cut('p_dids', 2, 2.5, .8, .3, .01), 1.6, .04), -16), .925), *[q for q in fly if q[1] < 3.33], (Q((s := swell('p_sw2', 3.425, 1.6))[0], -15), s[1]), still=3.43)
@put('ult3', -11.5)
def _():                                 # Nyxara puts the sun out, draws the sea back, and lets it go
    return score(4.28, Q(hush(1.0), -12), (Q(H('p_gong3', .02, 2.2, .7, .4, .5), -14), .862), (Q(low(roar('o_horse-1', .30, .3, 1.5), 1800), -17), .9), (Q(H('p_bdf2', .09, 1.4, .7, .2, .3), -14), .862),
        (Q(grow(back(cut('o_ocean_wave-2', .4, 1.0, 1.1, .02, .2)), 1, .2), -14), 1.55), (Q(shape(grain('o_dig-1', .02, .5, .9, .6, .12, 8), (0, .1), (.8, 1), (.9, 0)), -19), 1.62), (Q(shape(cut('o_water_flow-3', 1, 1.0, 1.3), (0, .2), (.8, 1), (1, 0)), -17), 1.55),
        (Q(shape(cut('o_ocean_wave-4', 0, 1.95, .42, .2, .02), (0, .1), (1.8, 1)), -11), 2.33), (Q(shape(grain('o_ocean_wave-3', .7, 1.9, 1.95, .55, .4, 9), (0, .05), (1.9, 1)), -11.5), 2.33), (Q(shape(cut('m_Bed-Storm-Rain-Thunder', 3, 1.95, 1.0), (0, .1), (1.9, 1)), -14), 2.33), (Q(brass((38, 45, 50, 53), 1.8, 1.0, .1, 'hn'), -16), 2.45), (Q((s := swell('p_sw2', 4.26, 1.6))[0], -16), s[1]))
@put('ult4', -11.5)
def _():                                 # Zarkaan sends the crystal after them, it closes, there's a silence, and he knocks
    g = R(41); ICE = [('o_ice-2', .43), ('o_ice-3', .42), ('o_ice-4', .15), ('o_ice-1', .44)]; run = [(Q(H(*ICE[i % 4], .35, .8+.05*i, .04, .06), -18+.7*i), 1.03+.55*(1-(1-i/9)**.7)) for i in range(9)]
    beat = lambda r=1.0: sat(H('p_bdf1', .09, .4, 1.15*r, .04, .06), 2.5); hearts = [(F(beat(1+.04*(i % 2)), -16-(i % 2)*2), t) for i, t in enumerate((1.95, 2.13, 2.42, 2.60))]
    return score(4.32, Q(hush(.95), -12), (Q(boom(0, .95), -11), .995), *run, (Q(H('m_Door-Metal-Slam', .07, 1.0, .75), -12), 1.66), (Q(H('m_Glass-Break-Bottle', .513, 1.2, .7), -14), 1.66), (Q(heavy(0, .7), -11.5), 1.66), (Q(H('o_ice-1', .44, .8, .8), -13), 1.665), (Q(fade(cut('m_Bed-Room-Tone', 10, 2.0, 1.0), .2, .3), -36), 1.8), *hearts, (Q(boom(2, .9), -12), 2.695), (Q(cut('w_reverse-whoosh-short-strong', 0, .4, .85, .02, .003), -14), 3.9))
FLAME = lambda d, s=20: grain('f_matchstick-1', .12, .9, d, .34, .3, s)
def end(i, d, r, *l):                    # the last word
    k = int(d*SR); return sat(mix(Q(H('o_gunshot-1', 3.43, 1.1, .62*r), -10.5), Q(H('f_firework-3', .005, 2.4, .62*r, .4, .8), -9), Q(H('m_Thunder-Close-Strike', .657, 2.6, .8*r, .5, .7), -9.5), Q(die(cut('s_explosionCrunch_001', 0, 1.35, .62*r), .45), -10.5), (Q(shape(cut('m_Rubble-Debris-Crash', .08, 2.6, .75), (0, .2), (.3, 1), (2.6, 0)), -12.5), .12), Q(hp(H('p_cr1', .013, 2.4, .7, .3, .7), 2000), -18), F(H('p_bdrum3', .09, 2.4, .68*r, .22, .42), -9), F(H('p_bdf1', .09, 2.6, .44*r, .50, .55), -5.5), Q(H('p_tenl1', .03, 1.0, .6), -13), *l)[:k], 1.9)
put('nova0', -8)(lambda: air(end(0, 2.8, 1.05, (Q(H('m_Thunder-Close-Strike', .657, 2.6, 1.15, .6, .7), -10), .02), (Q(die(arcs(1.6, 21, 30), .5), -15), .06)), .2, 2.8))
put('nova1', -8)(lambda: air(end(1, 2.8, .95, (Q(die(FLAME(2.6), .8), -11), .04), (Q(boom(1, .8), -11), .16)), .2, 2.8))
put('nova2', -8)(lambda: add(Q(cut('w_reverse-whoosh-short-strong', .22, .12, 1.0, .01, .002), -13), end(2, 2.6, .88, (Q(H('p_gong1', .03, 2.5, .5, .5, .8), -14), 0), (Q(lp(boom(0, .55), 700), -11), .05)), .12)[:int(2.75*SR)])
put('nova3', -8)(lambda: end(3, 2.9, 1.0, (Q(splash(2, 1.9), -10), .01), (Q(shape(cut('o_ocean_wave-3', .7, 2.6, .55), (0, 0), (.3, 1), (2.6, 0)), -10), .05), (Q(shape(cut('o_rain-2', 1, 2.0), (0, 0), (.9, 1), (2, 0)), -17), .8)))
put('nova4', -8)(lambda: air(end(4, 2.7, 1.0, (Q(H('m_Glass-Break-Bottle', .513, 1.7, .62), -12), 0), (Q(H('o_ice-2', .43, 1.2, .7), -13), .02), (Q(H('m_Glass-Break-Bottle', .513, 1.7, 1.0), -17), .22), (Q(H('o_car_crash-1', .053, 1.3, .9), -15), .03)), .2, 2.7))
@put('tomb', -14)                        # a fist on the crystal
def _(): return air(sat(mix(Q(heavy(2, .95), -14), Q(H('o_ice-3', .42, .5, .9, .06, .08), -15), Q(H('f_gavel-1', .975, .4, .7), -15.5), (Q(H('m_Glass-Break-Bottle', .8, .7, 1.1), -24), .02)), 1.5), .2, .95)
@put('wrong', -12.5)                     # it was a copy: Nyxara's mirage bursting
def _(): return sat(mix(Q(splash(1, 1.1), -13), Q(pop(0, .95), -13), (Q(H('m_Glass-Break-Bottle', .513, 1.2, 1.2), -19), .01), (Q(shape(cut('o_ocean_wave-2', .5, .9, 1.4), (0, 0), (.1, 1), (.9, 0)), -17), .02)), 1.4)[:int(1.15*SR)]
@put('mirror', -16)
def _(): return indoors(mix(Q(H('m_Glass-Break-Bottle', .513, .9, 1.45, .03, .10), -16), Q(H('o_ice-4', .15, .4, 1.3, .03, .07), -17), (Q(cut('m_Glass-Break-Bottle', .75, .6, 1.1, .01, .3), -22), .03)), .10, .8)
@put('well', -13.5)                      # the gravity well opening
def _(): return add(Q(back(H('m_Thunder-Close-Strike', .657, .16, 1.3)), -17), sat(mix(Q(lp(boom(1, .6), 1200), -12.5), Q(H('p_gong1', .03, 1.5, .5, .25, .4), -15), Q(shape(grain('m_Wind-Gust-Corridor', 2.5, 7, 1.4, 1.3, .3, 33), (0, 1), (1.4, 0)), -15)), 1.5), .16)[:int(1.5*SR)]

# ------------------------------------------------------------------ calls
@put('fight', -12)                       # a drum, a gong, go
def _(): return sat(mix(Q(H('p_gong1', .03, 2.6, 1.033, .9, .6), -14), Q(H('p_cr2', .1, 1.8, 1.0, .3, .5), -20), Q(H('p_tenl1', .03, 1.0, .85), -14), F(H('p_bdf1', .09, 1.8, .55, .3, .35), -9), (Q(H('p_tenl2', .03, .7, 1.0), -17), -.0)), 1.4)[:int(2.2*SR)]
@put('ko', -8.5)                         # the last one. Time stops, then it all comes down
def _(): return sat(mix(Q(smash(1, .8), -9), Q(H('f_firework-3', .005, 2.6, .6, .4, .8), -10), Q(H('m_Thunder-Close-Strike', .657, 2.7, .7, .5, .8), -11), Q(H('p_gong1', .03, 2.8, .62, .8, .8), -14), Q(hp(H('p_cr1', .013, 2.6, .7, .4, .8), 2000), -18), (Q(shape(cut('m_Rubble-Debris-Crash', .08, 2.6, .7), (0, .2), (.4, 1), (2.6, 0)), -14), .15), F(H('p_bdrum3', .09, 2.6, .66, .25, .5), -9.5), F(H('p_bdf1', .09, 2.8, .44, .55, .60), -6)), 1.8)[:int(2.9*SR)]
@put('brace', -18)                       # here it comes: hold on
def _(): return mix(Q(H('p_tenh1', .02, .4, 1.2, .04, .06), -15), (Q(H('p_tenh2', .02, .4, 1.25, .05, .07), -14.5), .11), (Q(shape(cut('r_drawKnife1', .02, .28, 1.2), (0, .3), (.06, 1), (.28, .3)), -18), .02))
put('tap', -27)(lambda: H('o_lever-1', .012, .13, 1.15, .04, .03)); put('back', -28)(lambda: H('o_lever-2', .012, .14, .9, .04, .03))
put('pick', -23)(lambda: mix(Q(H('r_metalLatch', .035, .22, .95), -18), Q(H('p_tenh3', .02, .4, 1.15, .04, .07), -15)))
put('go', -17)(lambda: air(mix(Q(H('p_tenl1', .03, .8, .9), -15), F(H('p_bdf1', .09, 1.2, 1.0, .15, .2), -13), Q(H('p_cr2', .1, 1.0, 1.05, .10, .25), -20), Q(H('r_doorClose_3', .28, .4, .8), -17)), .12, 1.1))

# ------------------------------------------------------------------ what they're made of, in every punch
for i in range(2): put(f'zap{i}', -20)(lambda i=i: mix(Q(H('m_Spark-Zap-Short', .021, .16, .85+.2*i), -15), (Q(die(arcs(.24, 61+i, 60, 1.1), .07), -17), .01)))
put('ember', -20)(lambda: mix(Q(flame(.03, .34, .8, .04, .08), -15), (Q(cut('o_campfire-2', 1.72, .3, 1.1, .002, .1), -20), .02)))
put('gulp', -20)(lambda: mix(Q(back(H('m_Thunder-Close-Strike', .657, .11, 1.2)), -17), (Q(lp(H('f_firework-4', 1.575, .3, .6, .05, .06), 1400), -14.5), .09)))
put('spray', -20)(lambda: mix(Q(H('o_splash-5', .11, .34, 1.2, .05, .08), -15), Q(H('o_splash-1', .06, .2, 1.0), -18)))
put('chip', -20)(lambda: mix(Q(H('o_ice-3', .42, .3, 1.25, .03, .05), -15), (Q(H('m_Glass-Break-Bottle', .9, .3, 1.3), -21), .01)))
# and what comes out of them when it lands
def voice(n, r, t, d, f, puff=None): return lambda: fade(sat(mix(Q(low(cut(n, t, d, r, .012, .12), f), -15), *([(Q(shape(cut(puff[0], puff[1], d, puff[2], .008, .1), (0, 1), (d*.4, .6), (d, 0)), puff[3]), 0)] if puff else [])), 1.5), .008, .1)   # a growl, with the air going out of them on top
for n, v in dict(
    ow0=('o_zombie-1', .80, .22, .42, 3200, ('o_breath-2', .05, .9, -17)), ow1=('f_pig-2', .36, .02, .48, 2200, ('o_breath-3', .1, .6, -20)), ow2=('f_pig-4', .34, .04, .48, 2000, ('o_breath-3', 1.36, .55, -18)), ow3=('o_zombie-3', .85, .02, .40, 3000, ('o_breath-2', .05, 1.05, -15)), ow4=('o_zombie-4', .46, 0, .5, 2000),
    ha0=('o_zombie-1', .95, .78, .40, 3400, ('o_breath-1', .03, .95, -15.5)), ha1=('o_roar-4', .62, .02, .5, 2200, ('o_breath-1', .03, .6, -18)), ha2=('o_zombie-2', .5, .05, .46, 2000, ('o_breath-3', .1, .7, -16)), ha3=('o_zombie-3', 1.0, .1, .38, 3400, ('o_breath-1', .03, 1.1, -14.5)), ha4=('o_zombie-4', .40, .28, .5, 1700, ('o_breath-3', 2.55, .5, -20))).items(): put(n, -19)(voice(*v))

# ------------------------------------------------------------------ sounds that never stop, only rise and fall
@put('wind', -20, True)
def _(): d = 3.4; return loop(even(mix(Q(hp(cut('m_Wind-Gust-Corridor', 9, d+.4), 140), -15), Q(cut('m_Bed-Wind', 5, d+.4, .7), -21), Q(cut('o_wind-4', 3, d+.4), -20))), d)
@put('aura', -20, True)                  # power pouring off them: a fire with the wind behind it
def _(): d = 3.0; return loop(even(mix(Q(grain('f_matchstick-1', .12, .9, d+.4, .42, .22, 50), -15), Q(hp(grain('o_airplane-1', 1, 12, d+.4, 1.5, .4, 51), 90), -18), Q(cut('o_campfire-2', .1, d+.4), -23)), .5, .6), d)
@put('charge', -18, True)                # winding up
def _(): d = 2.6; return loop(even(sat(mix(Q(hp(grain('o_airplane-1', 1, 12, d+.4, 2.4, .3, 52), 110), -15), Q(grain('f_matchstick-1', .12, .9, d+.4, .55, .2, 53), -16), Q(arcs(d+.4, 54, 24), -19)), 1.6), .3), d)
@put('beam', -16, True)
def _(): d = 2.8; return loop(even(sat(mix(Q(grain('o_water_flow-2', .3, 8, d+.4, .8, .4, 55), -15), Q(grain('s_explosionCrunch_002', .05, .95, d+.4, .75, .2, 56), -13.5), Q(grain('f_matchstick-1', .12, .9, d+.4, .3, .3, 57), -14), Q(grain('m_Thunder-Close-Strike', .7, 1.6, d+.4, .9, .3, 58), -14)), 2.4), .25), d)
@put('pull', -17, True)                  # the gravity well, dragging
def _(): d = 2.4; t = T(d+.4); x = mix(Q(grain('m_Mid-Train-Rumble-Loop', 11, 40, d+.4, 1.3, .4, 59), -15), Q(grain('m_Wind-Gust-Corridor', 2.5, 7, d+.4, 1.8, .35, 60), -15), Q(grain('o_ocean_wave-3', .7, 1.9, d+.4, .6, .3, 61), -17))[:len(t)]; return loop(even(x)*(.62+.38*np.sin(2*np.pi*3/d*t)), d)
@put('void', -36, True)                  # where there's no air: a gong that was struck a long time ago
def _(): d = 4.0; return loop(even(mix(Q(cut('p_gong3', 3, d+.8, .5, .01, .01), -15), Q(cut('p_dids', 3, d+.8, .5, .01, .01), -20)), .4, 1), d, .7)

# ------------------------------------------------------------------ finishing
def soften(x, k): n = len(x); X = np.fft.rfft(x, 2*n); f = np.fft.rfftfreq(2*n, 1/SR); return np.fft.irfft(X*10**(-k*np.log2(np.maximum(f, 1800)/1800)/20), 2*n)[:n]
def trim(x, db=-38):                     # stop once a phone couldn't play what's left
    y = np.abs(phone(x)); m = np.maximum.accumulate(y[::-1])[::-1]; i = np.nonzero(m > y.max()*10**(db/20))[0][-1]; return fade(x[:min(len(x), i+int(.03*SR))], .0004, .09)
def tame(x, room=10.5):                  # the first thousandth of a second of a real bang is all spike: press it down until the rest can be heard
    top = 10**((loud(x)+room)/20); y = ss.resample_poly(x, 4, 1); k = .6*top; a = np.abs(y); y = np.where(a > k, np.sign(y)*(k+(top-k)*np.tanh((a-k)/(top-k))), y); return ss.resample_poly(y, 1, 4)[:len(x)]
RING = ('parry', 'crush', 'tell', 'mirror', 'chip', 'tomb', 'ready', 'ring', 'home', 'fight', 'pick', 'go', 'void', 'ow', 'ha', 'roar')   # these are meant to ring, or to have a voice
def make(n):
    f, db, lp_ = S[n]; x = hp(f(), 38, 2); x = x if n.startswith(RING) else quiet_lines(x); x = soften(x, .8); x = x if lp_ else trim(x); assert np.isfinite(x).all(), n
    for _ in range(2): x = tame(level(x, db))
    return level(x, db)

# ------------------------------------------------------------------ all of it in one small file
# Browsers disagree by a few hundredths of a second about where an mp3 begins, so there's a click near the start to measure from, and nothing else until well after it
def pack(q=5, rate=44100):
    out = [np.zeros(int(.60*SR))]; out[0][int(.05*SR)] = .95; at = len(out[0]); J = {}
    for n in S:
        x = make(n); lo = S[n][2]; g = np.abs(x).max()/.84; x = x/g; pre = int(.07*SR) if lo else int(.03*SR); y = np.concatenate([x[-pre:], x, x[:pre]]) if lo else np.concatenate([np.zeros(pre), x, np.zeros(int(.012*SR))]); J[n] = [round((at+pre)/SR, 5), round(len(x)/SR, 5), round(float(g), 4)]+([1] if lo else []); out.append(y); at += len(y)
    x = np.concatenate(out+[np.zeros(int(.1*SR))]); raw = (np.clip(x, -1, 1)*32767).astype('<i2').tobytes(); here = os.path.dirname(os.path.abspath(__file__))+'/../assets/'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', '-ar', str(rate), '-c:a', 'libmp3lame', '-q:a', str(q), '-map_metadata', '-1', here+'sounds.mp3'], input=raw, check=True)
    json.dump({'click': .05, 'at': J}, open(here+'sounds.json', 'w'), separators=(',', ':')); print(len(S), 'sounds', round(at/SR, 1), 's', os.path.getsize(here+'sounds.mp3')//1024, 'KB'); return x
if __name__ == '__main__': pack(*(int(a) for a in sys.argv[1:3]))
