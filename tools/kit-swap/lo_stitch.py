# Stitch kit_swap --make-lo sheets into compare/lo_triptych_<unit>.png + contact sheet compare/lo_triptych_all.png
# usage: python3 lo_stitch.py <lo_raw/lo.json> <compareDir>
import json, os, sys
from PIL import Image, ImageDraw, ImageFont
j = json.load(open(sys.argv[1])); C = sys.argv[2]
try: font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 18); small = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 14)
except Exception: font = small = ImageFont.load_default()
rep = {r['segment'][:-3]: r for r in j['report']}
outs = []
for unit, files in j['sheets'].items():
    r = rep.get(unit, {}); ims = [Image.open(f).convert('RGB') for f in files if os.path.exists(f)]
    sub = f"new _lo {r.get('tris')} tris · {r.get('x_loops')} x-loops · port ring {r.get('port_ring_verts')} verts → {r.get('port_corners')} corners, outline dev {r.get('port_dev')} · silhouette IoU vs full min {r.get('silhouette_iou', {}).get('min')} mean {r.get('silhouette_iou', {}).get('mean')}" + (f" (old greybox min {r['old_greybox_iou']['min']} mean {r['old_greybox_iou']['mean']})" if r.get('old_greybox_iou') else '') + f" · A_lo↔B_lo seam {r.get('outline_vs_partner_lo')}"
    W = max(i.width for i in ims); H = sum(i.height for i in ims) + 64 + 8 * len(ims)
    o = Image.new('RGB', (W, H), (14, 16, 20)); d = ImageDraw.Draw(o); d.text((10, 8), f'{unit}: Tripo full | new Tripo _lo (locked ports) | old greybox _lo', fill=(245, 190, 90), font=font); d.text((10, 36), sub, fill=(205, 205, 205), font=small)
    y = 64
    for i in ims: o.paste(i, (0, y)); y += i.height + 8
    f = os.path.join(C, f'lo_triptych_{unit}.png'); o.save(f); outs.append((unit, f)); print(f)
TW = 900; cells = []
for unit, f in outs:
    im = Image.open(f).convert('RGB'); cells.append((unit, im.resize((TW, int(im.height * TW / im.width)))))
cols = 2; rows = [cells[i:i + cols] for i in range(0, len(cells), cols)]
H = 50 + sum(max(c[1].height for c in r) + 26 for r in rows); o = Image.new('RGB', (cols * (TW + 8), H), (14, 16, 20)); d = ImageDraw.Draw(o)
d.text((10, 12), 'GLYPHSEG _lo units: Tripo full | new Tripo _lo (locked ports) | old greybox _lo', fill=(245, 190, 90), font=font)
y = 50
for r in rows:
    h = max(c[1].height for c in r)
    for k, (lab, im) in enumerate(r): d.text((k * (TW + 8) + 4, y), lab, fill=(220, 220, 220), font=small); o.paste(im, (k * (TW + 8), y + 20))
    y += h + 26
f = os.path.join(C, 'lo_triptych_all.png'); o.save(f); print(f)
