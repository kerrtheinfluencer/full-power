// A short tag of everything two phones must agree on to share a fight. Change the engine and the tag changes with it
import fs from 'fs'; import { createHash } from 'crypto';
export const RULES = () => { const h = createHash('sha256'); for (const f of ['assets/sim.wasm', 'assets/ground.bin', 'assets/ground.json', 'assets/rocks.json', 'src/sim.js', 'src/duel.js', 'src/online.js']) h.update(fs.readFileSync(f)); return JSON.stringify(h.digest('hex').slice(0, 10)); };
