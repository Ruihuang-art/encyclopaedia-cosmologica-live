#!/usr/bin/env python3
"""CosmoStencil: title-tier stencil face for 宇宙百科全书.
Latin from Audiowide (OFL, renamed per RFN), CJK from ZCOOL QingKe HuangYou (OFL), widened.
Stencil cuts applied by mask: radial slits along the glyph-box diagonal(s) near the corners,
chips below an area threshold are dropped. Output: woff2 subset with the fixed title strings."""
import re, math, sys, pathlib
from fontTools.ttLib import TTFont
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.t2CharStringPen import T2CharStringPen
from fontTools.pens.recordingPen import RecordingPen, DecomposingRecordingPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.areaPen import AreaPen
from fontTools.pens.boundsPen import BoundsPen
import pathops
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from cjk_build import glyph as hand_glyph
from cjk_strokes import G as HAND
from build_ref import glyphs as ref_glyphs   # v8 title glyphs: stencil_engine + stencil_specs (CJK v8 + approved Latin)
REF = ref_glyphs()                            # ch -> (pathops.Path, advance); Latin/· carry a side-bearing shift

def ref_path(ch):
    p, w = REF[ch]
    dx = (170 if ch == '\u00b7' else 55) if ord(ch) < 0x3000 else 0
    if dx:
        q = pathops.Path(); p.draw(TransformPen(q.getPen(), (1, 0, 0, 1, dx, 0))); p = q
    return p, w

HERE = pathlib.Path('/workspace/site_v2/tools/fontwork')  # sources from google/fonts (OFL): Audiowide-Regular.ttf, ZCOOLQingKeHuangYou-Regular.ttf
APP = pathlib.Path('/workspace/site_v2/app')
OUT = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else APP / 'public/fonts/CosmoStencil.woff2'
UPM = 1000

LAT = TTFont(HERE / 'Audiowide-Regular.ttf')
CJK = TTFont(HERE / 'ZCOOLQingKeHuangYou-Regular.ttf')

civ = re.findall(r'nameZh: "([^"]+)"', (APP / 'src/lib/civilizations.ts').read_text())
TITLES = ['宇宙百科全书', '文明指南', '《》', *civ]  # title tier: intro title, main header, chapter (civilization) titles
latin = [chr(c) for c in range(0x20, 0x7f)] + list('·–—‘’“”')
cjk = sorted({ch for s in TITLES for ch in s if ord(ch) > 0x2000 and ch not in latin})

def outline(font, ch):
    cmap = font.getBestCmap(); gs = font.getGlyphSet()
    g = cmap.get(ord(ch))
    if g is None: return None, None
    rec = DecomposingRecordingPen(gs); gs[g].draw(rec)
    return rec, gs[g].width

def to_path(rec, m):
    p = pathops.Path(); pen = p.getPen()
    rec.replay(TransformPen(pen, m))
    return p

def slit(x0, y0, x1, y1, w, t0, t1):
    dx, dy = x1 - x0, y1 - y0; L = math.hypot(dx, dy); nx, ny = -dy / L * w / 2, dx / L * w / 2
    ax, ay = x0 + dx * t0, y0 + dy * t0; bx, by = x0 + dx * t1, y0 + dy * t1
    p = pathops.Path(); pen = p.getPen()
    pen.moveTo((ax + nx, ay + ny)); pen.lineTo((bx + nx, by + ny)); pen.lineTo((bx - nx, by - ny)); pen.lineTo((ax - nx, ay - ny)); pen.closePath()
    return p

def stencil(p, width, both_diag, zone):
    rec = RecordingPen(); p.draw(rec)
    bp = BoundsPen(None); rec.replay(bp)
    if not bp.bounds: return p
    x0, y0, x1, y1 = bp.bounds
    cuts = [(x0, y1, x1, y0)]                 # TL -> BR: cuts the TL and BR shoulders
    if both_diag: cuts.append((x1, y1, x0, y0))  # TR -> BL
    out = p
    for (ax, ay, bx, by) in cuts:
        for (t0, t1) in ((-0.2, zone), (1 - zone, 1.2)):
            out = pathops.op(out, slit(ax, ay, bx, by, width, t0, t1), pathops.PathOp.DIFFERENCE)
    # drop chips
    rec = RecordingPen(); out.draw(rec)
    contours, cur = [], []
    for op, args in rec.value:
        cur.append((op, args))
        if op in ('closePath', 'endPath'): contours.append(cur); cur = []
    keep = pathops.Path(); kp = keep.getPen()
    for c in contours:
        ap = AreaPen(); [getattr(ap, op)(*args) for op, args in c]
        if abs(ap.value) < 1800: continue
        for op, args in c: getattr(kp, op)(*args)
    return keep

def embolden(p, w):
    s = pathops.Path(); s.addPath(p)
    s.stroke(w, pathops.LineCap.BUTT_CAP, pathops.LineJoin.ROUND_JOIN, 4); s.convertConicsToQuads()
    return pathops.op(p, s, pathops.PathOp.UNION)

glyphs, cmap, adv, order = {}, {}, {}, ['.notdef']
def add(name, ch, path, width):
    pen = T2CharStringPen(width, None)
    if path is not None: path.draw(pen)
    glyphs[name] = pen.getCharString(); adv[name] = (round(width), 0); order.append(name)
    if ch: cmap[ord(ch)] = name

add('.notdef', None, None, 500)
sL = UPM / LAT['head'].unitsPerEm
for ch in latin:
    if ch in REF:  # approved engine-built Latin (title letters, space, middle dot)
        p, w = ref_path(ch); add(f'uni{ord(ch):04X}', ch, p, w); continue
    rec, w = outline(LAT, 'O' if ch == '0' else ch)  # plain round zero, like the reference
    if rec is None: continue
    p = to_path(rec, (sL, 0, 0, sL, 0, 0))
    p = stencil(p, 30, False, 0.34) if ch.strip() and ch.isalnum() else p
    add(f'uni{ord(ch):04X}', ch, p, w * sL)
SX = 1.14  # widen the CJK to sit with the wide latin
for ch in cjk:
    if ch in REF:  # v8 engine-built CJK title glyphs
        p, w = ref_path(ch); add(f'uni{ord(ch):04X}', ch, p, w); continue
    if ch in HAND:  # hand-built rigid stencil skeleton (title strings)
        p, w = hand_glyph(ch); add(f'uni{ord(ch):04X}', ch, p, w); continue
    rec, w = outline(CJK, ch)
    if rec is None: print('missing', ch); continue
    p = embolden(to_path(rec, (SX, 0, 0, 1.0, 0, 0)), 14)
    if '\u4e00' <= ch <= '\u9fff': p = stencil(p, 22, True, 0.24)
    add(f'uni{ord(ch):04X}', ch, p, w * SX)

fb = FontBuilder(UPM, isTTF=False)
fb.setupGlyphOrder(order); fb.setupCharacterMap(cmap)
fb.setupCFF('CosmoStencil-Regular', {'FullName': 'CosmoStencil Regular'}, glyphs, {})
fb.setupHorizontalMetrics(adv)
fb.setupHorizontalHeader(ascent=900, descent=-200)
fb.setupNameTable({'familyName': 'CosmoStencil', 'styleName': 'Regular',
    'copyright': 'Derived from Audiowide (c) 2012 Astigmatic and ZCOOL QingKe HuangYou (c) 2018 The ZCOOL QingKe HuangYou Project Authors; stencil cuts for 宇宙百科全书. Not using Reserved Font Names.',
    'licenseDescription': 'This Font Software is licensed under the SIL Open Font License, Version 1.1.', 'licenseInfoURL': 'https://openfontlicense.org'})
fb.setupOS2(sTypoAscender=900, sTypoDescender=-200, sTypoLineGap=0, usWinAscent=1000, usWinDescent=250, sCapHeight=round(1434 * sL), sxHeight=round(1100 * sL))
fb.setupPost()
fb.font.flavor = 'woff2'
fb.save(str(OUT))
src = {c: ('v8' if c in REF else 'hand-v1' if c in HAND else 'zcool') for c in cjk}
print('cjk sources:', {k: ''.join(c for c in cjk if src[c] == k) for k in ('v8', 'hand-v1', 'zcool')})
print('wrote', OUT, OUT.stat().st_size, 'bytes;', len(order), 'glyphs; cjk', ''.join(cjk))
