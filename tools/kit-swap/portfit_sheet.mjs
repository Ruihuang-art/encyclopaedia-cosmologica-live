// compare/mod_portfit_before_after.png: per module old Blender | bbox-fit | port-fit rows (views, silhouettes, bends), stacked.
//   node portfit_sheet.mjs <bboxfit modules.glb> <portfit dir with mod_*.normalized.glb> <outDir> [backup modules.glb]
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
import { NodeIO } from '@gltf-transform/core';
import * as G from './geom.mjs'; import * as R from './render.mjs';
const [bboxGlb, pfDir, outDir, backup = '/workspace/backup/kit_pre_tripo_20261008_0404/kitbash/modules.glb'] = process.argv.slice(2);
const io = new NodeIO();
const geo = (n) => { const p = n.getMesh().listPrimitives()[0]; return { pos: Float32Array.from(p.getAttribute('POSITION').getArray()), nor: Float32Array.from(p.getAttribute('NORMAL').getArray()), idx: Uint32Array.from(p.getIndices().getArray()) }; };
const nodesOf = async (f) => new Map((await io.read(f)).getRoot().listNodes().filter((n) => n.getMesh()).map((n) => [n.getName(), n]));
const old = await nodesOf(backup), bb = await nodesOf(bboxGlb); const files = [];
const seam = JSON.parse(fs.readFileSync(path.join(pfDir, 'seams.json'), 'utf8'));
try {
  for (const name of ['mod_band_A', 'mod_band_B', 'mod_deck_A', 'mod_deck_B']) {
    const pf = (await nodesOf(path.join(pfDir, 'out', `${name}.normalized.glb`))).get(name); const ex = old.get(name).getExtras(); const mod = { L: ex.L, a: ex.a, b: ex.b };
    const info = (g) => { const b = G.bbox(g.pos); return `${G.triCount(g)} tris\nbbox y ±${Math.max(-b.min[1], b.max[1]).toFixed(3)} z ±${Math.max(-b.min[2], b.max[2]).toFixed(3)}\nmax dx/L ${G.segStats(g, ex.L).maxDxRel.toFixed(3)}`; };
    const rows = [['OLD BLENDER', geo(old.get(name))], ['BBOX-FIT (d485a51)', geo(bb.get(name))], ['PORT-FIT (new)', geo(pf)]].map(([l, g]) => ({ label: `${l}\n${name}\n${info(g)}`, g, mod }));
    const s = seam[name] || {};
    const [f] = await R.rowsSheets({ name: `portfit_${name}`, title: `${name}: old Blender | bbox-fit | port-fit — chain ${s.chain || '?'}${s.roll ? ', roll 90°' : ''}; stretch max/min ×${s.aniso ?? '?'}; A↔B seam bbox-fit ${s.seam_bbox ?? '?'} → port-fit ${s.seam_port ?? '?'} (old ${s.seam_old ?? '?'})`, rows, outDir: path.join(outDir, 'portfit_raw'), foot: `L=${mod.L} a=${(+mod.a).toFixed(3)} b=${(+mod.b).toFixed(3)} · userData unchanged · black matte silhouettes` });
    files.push(f);
  }
} finally { await R.closeBrowser(); }
const out = path.join(outDir, 'mod_portfit_before_after.png');
execFileSync('python3', ['-c', `import sys\nfrom PIL import Image\nims=[Image.open(f).convert('RGB') for f in sys.argv[2:]]\nW=max(i.width for i in ims);H=sum(i.height for i in ims)+8*len(ims)\nc=Image.new('RGB',(W,H),(11,14,18));y=0\nfor i in ims:\n  c.paste(i,(0,y));y+=i.height+8\nc.save(sys.argv[1])`, out, ...files]);
console.log(out);
