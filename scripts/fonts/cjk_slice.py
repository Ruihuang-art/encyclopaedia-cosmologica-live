"""CosmoStencil CJK title glyphs, slice system (round 2).
Noto Sans SC (OFL) structure, condensed 0.78, horizontals thinned (vertical erosion) for H/V contrast.
System, identical for every glyph:
  * SLICE: one horizontal band at a shared, pixel-snapped baseline-relative height, cut through every stroke
    (horizontals inside the band included); leftovers thinner than the margin are trimmed so no slivers remain.
  * CHAMFER: one 45° chamfer of constant size, only at the top-left corner of the glyph's outermost stroke.
  * NOTCHES (option 2): vertical notches on a fixed grid (1/4, 1/2, 3/4 of the advance) hanging from the slice."""
import math, pathops
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.recordingPen import DecomposingRecordingPen, RecordingPen
from fontTools.pens.transformPen import TransformPen
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.t2CharStringPen import T2CharStringPen
PX = 1000 / 48  # one pixel at the 48 px intro size

def rect(x0, y0, x1, y1):
    b = pathops.Path(); pn = b.getPen(); pn.moveTo((x0, y0)); pn.lineTo((x1, y0)); pn.lineTo((x1, y1)); pn.lineTo((x0, y1)); pn.closePath(); return b
def tr(p, dx, dy):
    q = pathops.Path(); rec = RecordingPen(); p.draw(rec); rec.replay(TransformPen(q.getPen(), (1, 0, 0, 1, dx, dy))); return q
def contours(p):
    rec = RecordingPen(); p.draw(rec); out, cur = [], []
    for op, a in rec.value:
        cur.append((op, a))
        if op in ('closePath', 'endPath'): out.append(cur); cur = []
    return out

def tl_chamfer(p, c):
    best = None
    for ci, con in enumerate(contours(p)):
        segs = [s for s in con if s[0] not in ('closePath', 'endPath')]
        pts = [segs[0][1][0]] + [a[-1] for op, a in segs[1:]]; kinds = ['line'] + [op for op, a in segs[1:]]
        if pts[-1] == pts[0]: pts, kinds = pts[:-1], kinds[:-1]
        n = len(pts)
        for i in range(n):
            if kinds[i] != 'lineTo' and i != 0: continue
            if kinds[(i + 1) % n] != 'lineTo': continue
            A, V, B = pts[i - 1], pts[i], pts[(i + 1) % n]
            ex, ey = V[0] - A[0], V[1] - A[1]; fx, fy = B[0] - V[0], B[1] - V[1]; le, lf = math.hypot(ex, ey), math.hypot(fx, fy)
            if le < 2 * c or lf < 2 * c: continue
            ex, ey, fx, fy = ex / le, ey / le, fx / lf, fy / lf
            if not ((abs(ex) < 0.03 or abs(ey) < 0.03) and abs(ex * fx + ey * fy) < 0.03): continue
            bx, by = ex - fx, ey - fy
            if not (bx < -0.5 and by > 0.5): continue
            if p.contains((V[0] + bx * 2, V[1] + by * 2)): continue
            score = V[1] - V[0]
            if best is None or score > best[0]: best = (score, V)
    if best is None: return p
    V = best[1]; t = pathops.Path(); pn = t.getPen()
    pn.moveTo((V[0] - 5, V[1] + 5)); pn.lineTo((V[0] + c, V[1] + 5)); pn.lineTo((V[0] - 5, V[1] - c)); pn.closePath()
    return pathops.op(p, t, pathops.PathOp.DIFFERENCE)

def slice_cut(p, y0, y1, m, adv, step=2.0):
    q = pathops.op(p, rect(-200, y0, adv + 200, y1), pathops.PathOp.DIFFERENCE)
    # trim leftovers thinner than m on either side of the slice (no slivers)
    trims = []
    x = -50.0
    while x <= adv + 50:
        for sgn, edge in ((1, y1), (-1, y0)):
            L = 0.0
            while L < m and q.contains((x, edge + sgn * (L + 1))): L += step
            trims.append((x, sgn, L if 0 < L < m else 0))
        x += step
    for sgn in (1, -1):
        cols = [(x, L) for x, s, L in trims if s == sgn]
        run = None
        for x, L in cols + [(None, 0)]:
            if L > 0:
                run = [x, x, L] if run is None else [run[0], x, max(run[2], L)]
            elif run is not None:
                a, b, h = run; e = y1 if sgn > 0 else y0
                q = pathops.op(q, rect(a - step, min(e, e + sgn * (h + step)), b + step, max(e, e + sgn * (h + step))), pathops.PathOp.DIFFERENCE); run = None
    return q

def glyphs(chars, option=1, wght=640, sx=0.78, erode=14, cham=36, axis_px=27, cut_px=4, adv=800, stem=90):
    f = TTFont('/workspace/site_v2/tools/fontwork/NotoSansSC.ttf'); o = subset.Options(); o.layout_features = []; s = subset.Subsetter(o); s.populate(text=chars); s.subset(f)
    f = instancer.instantiateVariableFont(f, {'wght': wght}); gs = f.getGlyphSet(); cm = f.getBestCmap(); out = {}
    yc = axis_px * PX; y0, y1 = yc - cut_px * PX / 2, yc + cut_px * PX / 2
    for ch in chars:
        if ord(ch) not in cm: continue
        rec = DecomposingRecordingPen(gs); gs[cm[ord(ch)]].draw(rec)
        p = pathops.Path(); rec.replay(TransformPen(p.getPen(), (sx, 0, 0, 1, (adv - 1000 * sx) / 2, 0)))
        if '\u4e00' <= ch <= '\u9fff':
            p = pathops.op(tr(p, 0, erode), tr(p, 0, -erode), pathops.PathOp.INTERSECTION)
            p = tl_chamfer(p, cham)
            p = slice_cut(p, y0, y1, 0.36 * stem, adv)
            if option == 2:
                for fr in (0.25, 0.5, 0.75):
                    xc = round(adv * fr / PX) * PX
                    p = pathops.op(p, rect(xc - PX, y0 - 6 * PX, xc + PX, y0), pathops.PathOp.DIFFERENCE)
        out[ch] = (p, adv)
    return out

def fbuild(out, G):
    order = ['.notdef']; gl = {'.notdef': T2CharStringPen(500, None).getCharString()}; advs = {'.notdef': (500, 0)}; cmap = {}
    for ch, (p, adv) in G.items():
        pen = T2CharStringPen(adv, None); p.draw(pen); n = f'uni{ord(ch):04X}'; gl[n] = pen.getCharString(); advs[n] = (adv, 0); cmap[ord(ch)] = n; order.append(n)
    fb = FontBuilder(1000, isTTF=False); fb.setupGlyphOrder(order); fb.setupCharacterMap(cmap); fb.setupCFF('S-Regular', {}, gl, {})
    fb.setupHorizontalMetrics(advs); fb.setupHorizontalHeader(ascent=900, descent=-200); fb.setupNameTable({'familyName': 'S', 'styleName': 'Regular'})
    fb.setupOS2(sTypoAscender=900, sTypoDescender=-200, usWinAscent=1000, usWinDescent=250); fb.setupPost(); fb.save(out)

if __name__ == '__main__':
    import sys
    fbuild(sys.argv[2], glyphs(sys.argv[1], option=int(sys.argv[3]) if len(sys.argv) > 3 else 1))
