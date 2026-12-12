import pathops, math
from cjk_strokes import G
X0, X1, Y0, Y1 = 50, 1050, 780, -40   # font units: grid box (x0..x1 left→right, y top→bottom)
ADV = 1100

def fx(x): return X0 + (X1 - X0) * x / 100
def fy(y): return Y0 + (Y1 - Y0) * y / 100

def parse(spec):
    out = []
    for s in [t.strip() for t in spec.split(';') if t.strip()]:
        k, *a = s.split()
        star = [v.startswith('*') for v in a]; n = [float(v.lstrip('*')) for v in a]
        if k == 'H': pts, r0, r1 = [(n[1], n[0]), (n[2], n[0])], star[1], star[2]
        elif k == 'V': pts, r0, r1 = [(n[0], n[1]), (n[0], n[2])], star[1], star[2]
        else: pts, r0, r1 = list(zip(n[0::2], n[1::2])), star[0], star[-2]
        out.append(([(fx(x), fy(y)) for x, y in pts], r0, r1))
    return out

def stroke_poly(pts, r0, r1, W, Gp):
    pts = [list(p) for p in pts]
    def move(i, j, d):  # move pts[i] away from pts[j] by d (negative = toward)
        dx, dy = pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]; L = math.hypot(dx, dy)
        pts[i][0] += dx / L * d; pts[i][1] += dy / L * d
    move(0, 1, -(W / 2 + Gp) if r0 else W / 2)
    move(-1, -2, -(W / 2 + Gp) if r1 else W / 2)
    p = pathops.Path(); pen = p.getPen(); pen.moveTo(tuple(pts[0]))
    for q in pts[1:]: pen.lineTo(tuple(q))
    pen.endPath()
    p.stroke(W, pathops.LineCap.BUTT_CAP, pathops.LineJoin.MITER_JOIN, 2.0)
    return p

def glyph(ch, W=96, Gp=48):
    acc = pathops.Path()
    for pts, r0, r1 in parse(G[ch]):
        acc = pathops.op(acc, stroke_poly(pts, r0, r1, W, Gp), pathops.PathOp.UNION)
    return acc, ADV
