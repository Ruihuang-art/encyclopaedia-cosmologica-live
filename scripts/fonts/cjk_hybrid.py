"""CosmoStencil CJK title glyphs (round-2 pick "A+C / H2 strengthened").
Noto Sans SC (OFL) structure, condensed 0.78, horizontals thinned (vertical erosion) for H/V contrast,
45° chamfers of constant size on '/'-rule convex corners, and ONE shared horizontal stencil cut:
axis 0.479 em (23 px @48 px), width 83.3 u (4 px @48 px), cut column by column wherever it leaves no sliver
thinner than the margin and does not erase a stroke locally (verticals, diagonals, thick horizontals)."""
import sys, math, pathops
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.recordingPen import DecomposingRecordingPen, RecordingPen
from fontTools.pens.transformPen import TransformPen
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.t2CharStringPen import T2CharStringPen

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
def bounds(c):
    pts = [pt for op, a in c for pt in a]; xs = [q[0] for q in pts]; ys = [q[1] for q in pts]; return min(xs), min(ys), max(xs), max(ys)

def chamfer(p, c):
    """45° chamfer of convex right-angle corners whose outward bisector points up-left or down-right ('/' rule)."""
    out = pathops.Path(); pen = out.getPen()
    for con in contours(p):
        segs = [s for s in con if s[0] not in ('closePath', 'endPath')]
        start = segs[0][1][0]; nodes = [(start, 'line')]
        for op, a in segs[1:]: nodes.append((a[-1], 'line' if op == 'lineTo' else (op, a)))
        if nodes[-1][0] == start and len(nodes) > 1: nodes = nodes[:-1]
        n = len(nodes); res = []
        for i in range(n):
            V, kind = nodes[i]; A = nodes[i - 1][0]; B = nodes[(i + 1) % n][0]; kind_next = nodes[(i + 1) % n][1]
            ok = kind == 'line' and kind_next == 'line'
            if ok:
                ex, ey = V[0] - A[0], V[1] - A[1]; fx, fy = B[0] - V[0], B[1] - V[1]
                le, lf = math.hypot(ex, ey), math.hypot(fx, fy)
                if le < 1 or lf < 1: ok = False
            if ok:
                ex, ey, fx, fy = ex / le, ey / le, fx / lf, fy / lf
                axis = (abs(ex) < 0.05 or abs(ey) < 0.05) and abs(ex * fx + ey * fy) < 0.05
                bx, by = ex - fx, ey - fy; bl = math.hypot(bx, by) or 1e-9; bx, by = bx / bl, by / bl
                convex = p.contains((V[0] + bx * 3, V[1] + by * 3)) is False and p.contains((V[0] - bx * 3, V[1] - by * 3))
                rule = (bx < -0.5 and by > 0.5) or (bx > 0.5 and by < -0.5)
                cc = min(c, 0.42 * le, 0.42 * lf)
                if axis and convex and rule and cc > 6:
                    res.append(((V[0] - ex * cc, V[1] - ey * cc), 'line')); res.append(((V[0] + fx * cc, V[1] + fy * cc), 'line')); continue
            res.append((V, kind))
        pen.moveTo(res[0][0])
        for pt, kind in res[1:] + [res[0]]:
            if kind == 'line': pen.lineTo(pt)
            else:
                op, a = kind; getattr(pen, op)(*a)
        pen.closePath()
    return pathops.simplify(out) if hasattr(pathops, 'simplify') else out

def cut(p, yc, w, stem, count=None, step=2.0):
    m = 0.36 * stem; y0, y1 = yc - w / 2, yc + w / 2
    rec = RecordingPen(); p.draw(rec)
    xs_all = [pt[0] for op, a in rec.value for pt in a]
    if not xs_all: return p
    X0, X1 = math.floor(min(xs_all)), math.ceil(max(xs_all))
    ys = [y0 - m + k * step for k in range(int((w + 2 * m) / step) + 1)]
    ok = []
    x = X0
    while x <= X1:
        col = [p.contains((x, y)) for y in ys]
        ib = [c for c, y in zip(col, ys) if y0 <= y <= y1]
        allow = False
        if any(ib):
            below = [c for c, y in zip(col, ys) if y < y0]; above = [c for c, y in zip(col, ys) if y > y1]
            # leftover ink touching the band must run through the whole margin (else it would be a sliver)
            sl_b = below[-1] and not all(below); sl_a = above[0] and not all(above)
            # ink inside the band must not be a whole stroke that the cut would erase locally
            erase = not below[-1] and not above[0]
            # ink inside the band must be contiguous with the edges it touches (no islands inside the band)
            allow = not sl_b and not sl_a and not erase
        ok.append((x, allow)); x += step
    runs, cur = [], None
    for x, a in ok:
        if a and cur is None: cur = [x, x]
        elif a: cur[1] = x
        elif cur is not None: runs.append(cur); cur = None
    if cur: runs.append(cur)
    for a, b in runs:
        if b - a < 0.3 * stem: continue
        p = pathops.op(p, rect(a - step / 2, y0, b + step / 2, y1), pathops.PathOp.DIFFERENCE)
        if count is not None: count.append(a)
    return p

def glyphs(chars, wght=640, sx=0.78, erode=14, cham=0.38, cut_y=1000 * 23 / 48, cut_w=1000 * 4 / 48, stem=90, adv=800):
    f = TTFont('/workspace/site_v2/tools/fontwork/NotoSansSC.ttf'); o = subset.Options(); o.layout_features = []; s = subset.Subsetter(o); s.populate(text=chars); s.subset(f)
    f = instancer.instantiateVariableFont(f, {'wght': wght}); gs = f.getGlyphSet(); cm = f.getBestCmap(); out = {}
    for ch in chars:
        if ord(ch) not in cm: continue
        rec = DecomposingRecordingPen(gs); gs[cm[ord(ch)]].draw(rec)
        p = pathops.Path(); rec.replay(TransformPen(p.getPen(), (sx, 0, 0, 1, (adv - 1000 * sx) / 2, 0)))
        if '\u4e00' <= ch <= '\u9fff':
            p = pathops.op(tr(p, 0, erode), tr(p, 0, -erode), pathops.PathOp.INTERSECTION)
            p = chamfer(p, cham * stem)
            p = cut(p, cut_y, cut_w, stem)
        out[ch] = (p, adv)
    return out

def fbuild(out, G):
    order = ['.notdef']; gl = {'.notdef': T2CharStringPen(500, None).getCharString()}; advs = {'.notdef': (500, 0)}; cmap = {}
    for ch, (p, adv) in G.items():
        pen = T2CharStringPen(adv, None); p.draw(pen); n = f'uni{ord(ch):04X}'; gl[n] = pen.getCharString(); advs[n] = (adv, 0); cmap[ord(ch)] = n; order.append(n)
    fb = FontBuilder(1000, isTTF=False); fb.setupGlyphOrder(order); fb.setupCharacterMap(cmap); fb.setupCFF('H-Regular', {}, gl, {})
    fb.setupHorizontalMetrics(advs); fb.setupHorizontalHeader(ascent=900, descent=-200); fb.setupNameTable({'familyName': 'H', 'styleName': 'Regular'})
    fb.setupOS2(sTypoAscender=900, sTypoDescender=-200, usWinAscent=1000, usWinDescent=250); fb.setupPost(); fb.save(out)

def _old_build(out, chars, wght=640, sx=0.78, erode=14, cham=0.30, cut_y=420, cut_k=0.35, stem=90, adv=800):
    f = TTFont('/workspace/site_v2/tools/fontwork/NotoSansSC.ttf'); o = subset.Options(); o.layout_features = []; s = subset.Subsetter(o); s.populate(text=chars); s.subset(f)
    f = instancer.instantiateVariableFont(f, {'wght': wght}); gs = f.getGlyphSet(); cm = f.getBestCmap()
    order = ['.notdef']; gl = {'.notdef': T2CharStringPen(500, None).getCharString()}; advs = {'.notdef': (500, 0)}; cmap = {}
    for ch in chars:
        rec = DecomposingRecordingPen(gs); gs[cm[ord(ch)]].draw(rec)
        p = pathops.Path(); rec.replay(TransformPen(p.getPen(), (sx, 0, 0, 1, (adv - 1000 * sx) / 2, 0)))
        p = pathops.op(tr(p, 0, erode), tr(p, 0, -erode), pathops.PathOp.INTERSECTION)   # thin horizontals (vertical erosion)
        p = chamfer(p, cham * stem)
        p = cut(p, cut_y, round(cut_k * stem), stem)
        pen = T2CharStringPen(adv, None); p.draw(pen); n = f'uni{ord(ch):04X}'
        gl[n] = pen.getCharString(); advs[n] = (adv, 0); cmap[ord(ch)] = n; order.append(n)
    fb = FontBuilder(1000, isTTF=False); fb.setupGlyphOrder(order); fb.setupCharacterMap(cmap); fb.setupCFF('H-Regular', {}, gl, {})
    fb.setupHorizontalMetrics(advs); fb.setupHorizontalHeader(ascent=900, descent=-200); fb.setupNameTable({'familyName': 'H', 'styleName': 'Regular'})
    fb.setupOS2(sTypoAscender=900, sTypoDescender=-200, usWinAscent=1000, usWinDescent=250); fb.setupPost(); fb.save(out)

if __name__ == '__main__':
    import sys
    G = glyphs(sys.argv[1]); fbuild(sys.argv[2], G)
