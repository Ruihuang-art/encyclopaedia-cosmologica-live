# Stitch compare/tripo_raw sheets into compare/tripo_<unit>_before_after.png and build the contact sheet
# compare/tripo_all_before_after.png (units + tripo_glyphseg_<kind>.png). usage: python3 tripo_stitch.py [header-notes.json]
import json, os, sys, glob
from PIL import Image, ImageDraw, ImageFont
C = '/workspace/handoff/kit-tripo/compare'; RAW = C + '/tripo_raw'
notes = json.load(open(sys.argv[1])) if len(sys.argv) > 1 else {}
try: font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 18); small = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 14)
except Exception: font = small = ImageFont.load_default()
def vstack(files, title, out, sub=''):
    ims = [Image.open(f).convert('RGB') for f in files if os.path.exists(f)]
    W = max(i.width for i in ims); H = sum(i.height for i in ims) + 60 + 8 * len(ims)
    o = Image.new('RGB', (W, H), (14, 16, 20)); d = ImageDraw.Draw(o); d.text((10, 8), title, fill=(245, 190, 90), font=font); d.text((10, 34), sub, fill=(200, 200, 200), font=small)
    y = 60
    for i in ims: o.paste(i, (0, y)); y += i.height + 8
    o.save(out); return out
units = json.load(open(RAW + '/units.json'))
outs = []
for u, files in units.items():
    page = RAW + '/page_greybox_vs_tripo.png'  # in-page: ?glyphseg=lo (greybox everywhere) vs ?glyphseg=1 (Tripo), same camera
    outs.append(vstack(files + ([page] if os.path.exists(page) else []), f'{u}: greybox placeholder vs Tripo — unit sheets (top/bottom rows), then in-page greybox (left) vs Tripo (right)', f'{C}/tripo_{u}_before_after.png', notes.get(u, '')))
    print(outs[-1])
# contact sheet: unit sheets (first image of each) + glyphseg kinds
thumbs = [(f'unit {u}', files[0]) for u, files in units.items()] + [(f'unit {u} A-B-A tiled bend', files[3]) for u, files in units.items() if len(files) > 3 and u.endswith('_B') is False]
kinds = sorted(glob.glob(C + '/tripo_glyphseg_*.png'))
if os.path.exists(RAW + '/page_greybox_vs_tripo.png'): thumbs.append(('in-page: greybox units (L) vs Tripo units (R)', RAW + '/page_greybox_vs_tripo.png'))
thumbs += [(os.path.basename(k)[len('tripo_glyphseg_'):-4] + ': loft (L) vs Tripo tiles (R)', k) for k in kinds]
TW = 640; cells = []
for lab, f in thumbs:
    im = Image.open(f).convert('RGB'); im = im.resize((TW, int(im.height * TW / im.width))); cells.append((lab, im))
cols = 3; rows = [cells[i:i + cols] for i in range(0, len(cells), cols)]
H = 50 + sum(max(c[1].height for c in r) + 26 for r in rows); o = Image.new('RGB', (cols * (TW + 8), H), (14, 16, 20)); d = ImageDraw.Draw(o)
d.text((10, 12), 'Tripo segment units: greybox/loft (before) vs Tripo (after) — contact sheet', fill=(245, 190, 90), font=font)
y = 50
for r in rows:
    h = max(c[1].height for c in r)
    for k, (lab, im) in enumerate(r): d.text((k * (TW + 8) + 4, y), lab, fill=(220, 220, 220), font=small); o.paste(im, (k * (TW + 8), y + 20))
    y += h + 26
o.save(C + '/tripo_all_before_after.png'); print(C + '/tripo_all_before_after.png')
