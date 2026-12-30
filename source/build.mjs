import { build } from 'esbuild'; import fs from 'fs'; import { RULES } from './rules.mjs';
const [, , entry = 'src/main.js', out = 'dist/app.js', min] = process.argv;
await build({ entryPoints: [entry], bundle: true, format: 'iife', outfile: out, minify: min === 'min', target: ['es2020', 'safari15'], define: { ONLINE: 'true', RULES: RULES() }, loader: { '.bin': 'binary', '.webp': 'binary', '.wasm': 'binary', '.mp3': 'dataurl', '.m4a': 'dataurl' }, legalComments: 'none', logLevel: 'warning' });
console.log(out, (fs.statSync(out).size / 1024 | 0) + ' KB');
