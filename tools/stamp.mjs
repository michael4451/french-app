// Writes the list of offline files and their hashes into sw.js. Run after changing any app file.
import fs from 'node:fs'; import crypto from 'node:crypto';
const files = ['index.html', 'manifest.webmanifest', ...['css', 'js', 'icons'].flatMap(d => fs.readdirSync(d).map(f => d + '/' + f)), 'data/dict.txt', 'data/forms.txt', 'data/verbs.txt', 'data/top.txt', 'data/model.bin'];
const map = Object.fromEntries(files.map(f => [f, crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex').slice(0, 12)]));
const s = fs.readFileSync('sw.js', 'utf8'), out = s.replace(/\/\*ASSETS\*\/[\s\S]*?\/\*END\*\//, () => `/*ASSETS*/const ASSETS = ${JSON.stringify(map, null, 1)};/*END*/`);
if (process.argv.includes('--check')) { if (out !== s) { console.error('sw.js is out of date: run node tools/stamp.mjs'); process.exit(1); } } else fs.writeFileSync('sw.js', out); console.log(files.length, 'files stamped');
