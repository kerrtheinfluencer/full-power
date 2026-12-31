# Full Power

A 3D anime fighting game that runs in any web browser: phone, tablet, computer, headset or console.

**Play it: https://kerrtheinfluencer.github.io/full-power/**

One hit can send the other fighter into the sky, into space, out to sea or straight through the canyon's towers and walls, and you choose which. What breaks stays broken: craters and trenches are there for the rest of the fight, water from the lake runs into them, and the sand keeps every footprint. Five fighters, each with a home ground, a special power and a finishing move with its own cutscene.

## Play online

The first screen says how many people have the game open. Press **Play online**, choose Full Power or Elements, and you're matched with somebody else who's looking, anywhere in the world: people nearer to you first, then anybody. While you wait you can fight the computer, and the game takes you to them when they turn up. You can also challenge somebody on the list, who can accept or not.

Everybody has a name made of two words from the game's own lists, so nobody can write anything on your screen, and there's no chat. You have half a minute to pick a fighter. If somebody leaves or loses their connection in the middle of a fight, the win is yours.

There's no server behind it. Every open copy of the game says "here" every so often on free public message boards and counts who it hears, so the number is a good guess and not an exact one. When two people agree to a fight, each works out the same secret from the other's key and they carry on in private. The fight itself runs straight between the two devices, which means the other player's device can see your internet address.

## Play a friend

Press **Play a friend** and send them the link. They open it on any phone, tablet or computer, you each pick a fighter, and the fight starts when you're both ready. They can also scan the code on your screen or type it in.

Both phones run the whole fight and only send each other which buttons are down, so your own moves never wait for the network. They find each other through public message boards, with everything locked by the code in the link, then talk directly. Some mobile networks don't allow that, and then the buttons go through the boards instead, which feels slower.

## Elements

A second game in the same canyon, with its own eight masters: water, fire, earth, air, lightning, lava, gravity and sound. Nothing in it is a canned move. The engine tracks every drop, flame, stone and gust, and what they do to each other: water puts fire out and carries lightning, lava sets into rock, wind bends whatever you throw, and everything falls at the speed it should.

- **Tap Hit** for quick hits that chain. The fourth sends them flying whichever way you’re holding. **Up** in the middle of a string knocks them into the air and takes you with them, **Down** in the air slams them into the ground, and **Dash** goes after them.
- **Hold Hit** and the element comes to you from wherever it really is. Drag the same thumb to swing it, let go to throw. It bends the way you swung. Held all the way, it sends them flying through standing stones, rock towers and into the canyon walls.
- **The second button** is each master's own: ice spears, a wall of stone, a whirlwind, a fissure.
- **Guard** just as something reaches you and you catch it.
- **Hold Up** to fly on your element.
- **Dash** goes straight to them. Hold it to ride your element. Four hits into somebody else’s string, it breaks you out.
- **Showdown** is one fight against the computer. **Stages** are ten fights, each harder. **Story** is five chapters of missions.
- **With a friend** you fight each other, or take on the story's missions side by side.

## Full screen

- **Android and computers:** press **Full screen** on the first screen, or in the pause menu.
- **iPhone and iPad:** open the page in Safari, tap **Share**, then **Add to Home Screen**. Open the game from there and it fills the screen. iPhones don't allow it any other way.

Once it has loaded, the game also opens without a connection.

## Controls

| | Touch | Keyboard | Controller |
|---|---|---|---|
| Move | Left thumb | W A S D or arrows | Stick or D-pad |
| Hit, hold to wind up | Hit | J | X or Square |
| Blast, hold for a beam | Blast | K | Y or Triangle |
| Dash | Dash | L or Shift | A or Cross |
| Guard | Guard | I | B or Circle |
| Finishing move, when the star is full | Star | O | LB or L1 |
| Fly up, or kick them up mid combo | Up | Space or E | Right stick up |
| Drop, or slam them mid combo | Down | Q or F | Right stick down |

- **Dash** flies straight at them and stops an arm's length away, so the next hit lands. Up close it slips round behind them, past a block. Push away or sideways and it's a dodge. Keep it held to fly fast.
- **Hit** punches the moment you press it. Keep it held and the punch turns into a wind up, which breaks a block.
- **The hit that sends them flying slows time down.** For most of a second you choose where they go: swipe any way with either thumb, push the stick, or press Up or Down. Leave it level and they fly straight, through whatever stands in the way. If the arrow has the name of a place over it, the hit will carry the fight there.
- Then it's up to you. **Dash** goes after them. Once you're beside them time all but stops, and you have two seconds to press **Hit**. The longer you hold off the harder it lands, but they get one chance to slip away. **Blast** shoots them out of the air. **Hit** gathers power where you stand. Or leave them to it.
- When a hit carries the fight somewhere new, you go after them: off the ground, through the clouds or out over the sea, and down beside them.
- If somebody comes after you, press **Guard** once, just before they swing, to slip away.
- Whoever is flying smashes through what they meet, or slams into it and bounces off toward the next thing.
- In the middle of a combo, **Up** ends it by kicking them into the air and **Down** by slamming them.
- A button pressed a moment too early is remembered and happens as soon as it can.
- Any controller can be set up from the Controls screen.

## The canyon

- Every tower, arch and wall can be smashed through, and what comes down lies where it fell.
- The ground is dug for real. The fight engine keeps the list of craters, trenches and gaps, so both phones in an online fight stand in the same hole.
- The lake is a small water simulation. It runs downhill, fills holes, follows cracks and soaks into the sand.
- Loose sand takes footprints, grooves and blast marks, and slumps when it's piled too steep.

## What's here

| | |
|---|---|
| `index.html`, `game.js`, `data.bin`, `masters.bin`, `art/`, icons, `manifest.json`, `sw.js` | The finished game, as the web page serves it. These are built from `source/`, so change that instead |
| `source/rust/sim.rs` | The fight itself, in Rust: movement, hits, blocks, powers, the computer's fighters |
| `source/rust/elem.rs` | The element game's physics, in Rust: water, fire, stone, air, people and what they do to each other |
| `source/src/` | Everything you see and hear, in JavaScript with Three.js |
| `source/src/link.js`, `duel.js`, `online.js` | Playing a friend: finding each other, keeping both phones in the same fight, who's ready |
| `source/src/hall.js`, `meet.js` | Playing online: who has the game open, finding a fight, challenges |
| `source/tools/` | Python scripts that made the ground, rocks, fighters and textures |
| `source/tools/dev/` | Browser inspection harnesses used by the checks in `source/test/` |
| `source/tools/sounds.py`, `music.py`, `fetch.py` | The sound effects and the music. `fetch.py` downloads the recordings, the other two cut them, layer them and write the finished files |
| `source/test/` | Checks for the fight and the page |

To build it: install [Node](https://nodejs.org), then in `source/` run `npm install` and `npm run build`. Changing the Rust needs Rust with the `wasm32-unknown-unknown` target, then `npm run engine` before the build.

`.github/workflows/pages.yml` can also build and deploy straight to GitHub Pages when you switch the repo's Pages source to **GitHub Actions**, so future releases don't have to commit built files (`game.js`, `data.bin`, `masters.bin`, etc.) to `main`.

## Credits

- [three.js](https://threejs.org), [fflate](https://github.com/101arrowz/fflate), [noble-secp256k1](https://github.com/paulmillr/noble-secp256k1) and [lean-qr](https://github.com/davidje13/lean-qr) (MIT licence)
- Fonts: Dela Gothic One and Barlow Condensed (SIL Open Font License 1.1)
- Sounds: cut from 127 recordings that their makers gave to everybody (CC0). Punches, blades and footsteps by [Kenney](https://kenney.nl); thunder, rubble, glass, wind and sparks by loganzsound, Fission9, xkeril, dasebr, utsuru, leonelmail, joseph.larralde, FlatHill, keweldog, elliott.klein, Nox_Sound, Lunardrive, ProductionNow, Sheyvan, Dalesome, kingsrow, schafferdavid, sloppyjoe24, scalywhale, JohnsonBrandEditing, JarredGibb and killerpig on [Freesound](https://freesound.org); gunshots, waves, beasts, ice and more by rubberduck, kurt, artisticdude, pauliuw, Technopeasant, qubodup, jasinski, ezwa, OwlishMedia and others on [OpenGameArt](https://opengameart.org), many of them gathered in [game-sfx](https://github.com/ChrisWu132/game-sfx); whooshes from the SFX Kit by Wyzowl
- Music: our own tune, played by the recorded instruments of [VSCO 2 Community Edition](https://github.com/sgossner/VSCO-2-CE) and [VCSL](https://github.com/sgossner/VCSL) by Versilian Studios, and [Virtuosity Drums](https://github.com/sfzinstruments/virtuosity_drums) (all CC0)
- Every recording, its maker and where it came from: [source/tools/recordings.json](source/tools/recordings.json)
- Human body shapes start from the public-domain [MakeHuman](http://www.makehumancommunity.org) base mesh
- Coastlines seen from space: [Natural Earth](https://www.naturalearthdata.com) (public domain)
