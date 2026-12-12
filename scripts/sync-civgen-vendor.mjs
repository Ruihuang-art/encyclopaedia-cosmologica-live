// Re-snapshot 猪's generator sources into src/lib/civgen/v2/vendor (descriptor-side copy; the
// rendered page itself is built separately by scripts/build-pig-demo.sh).
// Only mechanical edits: a "@ts-nocheck" header line, `export { planLayout }` appended to kitbash.js,
// and star-looks.js = the STAR_LOOKS … pickStarFx block cut verbatim out of main.js.
// usage: node scripts/sync-civgen-vendor.mjs <his project dir> <label>
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const [src = '/workspace/nebula-tripo-demo', label = path.basename(src)] = process.argv.slice(2);
const dst = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../src/lib/civgen/v2/vendor');
const hdr = `// @ts-nocheck — verbatim snapshot of 猪's ${label} (${new Date().toISOString().slice(0, 10)}). See civgen/v2/README.md\n`;
for (const f of fs.readdirSync(dst)) fs.rmSync(path.join(dst, f));
const files = fs.readdirSync(path.join(src, 'src')).filter((f) => /\.js$/.test(f) && !/\.bak|\.orig/.test(f) && f !== 'main.js');
const sums = [];
for (const f of files) {
  const raw = fs.readFileSync(path.join(src, 'src', f), 'utf8');
  sums.push(`${crypto.createHash('sha1').update(raw).digest('hex')}  ${path.join(src, 'src', f)}`);
  let out = hdr + raw;
  if (f === 'kitbash.js') out += '\n\n// civgen v2: expose the (unchanged) layout planner so seed → layout kind is derivable without building geometry.\nexport { planLayout };\n';
  fs.writeFileSync(path.join(dst, f), out);
}
const main = fs.readFileSync(path.join(src, 'src', 'main.js'), 'utf8');
sums.push(`${crypto.createHash('sha1').update(main).digest('hex')}  ${path.join(src, 'src', 'main.js')}`);
fs.writeFileSync(path.join(dst, 'main.js.orig'), main);
const L = main.split(/\r?\n/);
const a = L.findIndex((l) => l.includes('Seeded star visual characters')) - 1;
const b = L.findIndex((l, i) => i > a && l.startsWith('/** Canvas radial for star core/halo'));
if (a < 0 || b < 0 || !L[a].startsWith('/**')) throw new Error('star-looks block not found');
fs.writeFileSync(path.join(dst, 'star-looks.js'),
  `// @ts-nocheck — extracted verbatim from 猪's ${label} src/main.js lines ${a + 1}-${b + 1} (STAR_LOOKS … pickStarFx).\nimport * as THREE from 'three';\nconst STAR_POS = new THREE.Vector3(0, 0, 0);\n\n` +
  L.slice(a, b + 1).join('\n') + '\n\nexport { STAR_LOOKS, STAR_LOOK_IDS, pickStarLook, pickStarFx, mulberry32, hashStr, STAR_POS };\n');
fs.writeFileSync(path.join(dst, 'SNAPSHOT.sha1'), sums.join('\n') + `\nsource: ${src} (${label}, ${new Date().toISOString()})\n`);
console.log('vendored', files.length + 1, 'files from', src);
