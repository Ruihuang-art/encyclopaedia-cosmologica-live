"""Stencil stroke engine for CosmoStencil title glyphs (round 2, reference-faithful).
Rules (one value each, shared by every glyph):
  W  stroke width (monoline)          G  junction gap (= 0.5 W)
  R  turn radius (centre-line, = W -> outer 1.5 W, inner 0.5 W)
  diagonal bars are parallelograms whose ends are cut flat horizontally (steep) or vertically (shallow).
Spec language, one stroke per item, ';' separated, coordinates on the glyph grid:
  H y x0 x1 | V x y0 y1 | L x0 y0 x1 y1 ... (polyline; turns become radius-R arcs) | D x0 y0 x1 y1 (diagonal bar)
  '*' before an end coordinate = that end stops one gap short of the stroke it meets (junction gap).
  free ends of H/V/L extend W/2 past the coordinate so outer corners stay flush.
Each item is an independent piece; pieces never touch (checked by check())."""
import math, pathops

class Engine:
    def __init__(self, fx, fy, W, G=None, R=None, corner='fillet', r_out=None, shallow_tan=0.47, slit_len=None):
        # corner='fillet': centre-line fillet of radius R (Latin).  corner='outer': sharp inner corner, outer corner
        # rounded with radius r_out (CJK v4)
        self.corner, self.r_out = corner, (0.4 * W if r_out is None else r_out)
        self.fx, self.fy, self.W = fx, fy, W
        self.G = 0.5 * W if G is None else G
        self.R = W if R is None else R
        self.shallow_tan = shallow_tan                 # diagonals flatter than this are cut vertically
        self.slit_len = 3 * W if slit_len is None else slit_len

    def parse(self, spec):
        out = []
        for s in [t.strip() for t in spec.split(';') if t.strip()]:
            toks = s.split(); y = None; wf = 1.0
            if toks[0].startswith('w'): wf = float(toks[0][1:]); toks = toks[1:]     # per-stroke weight factor
            if toks[0].startswith('~'):
                y = [int(v) for v in toks[0][1:].split(',') if v] or 'all'; toks = toks[1:]
            k, *a = toks; sl = [('/' if v.startswith('/') else '\\' if v.startswith('\\') else None) for v in a]; a = [v.lstrip('/\\') for v in a]
            vc = [v.startswith('+') for v in a]; a = [v.lstrip('+') for v in a]; vb = [v.startswith('|') for v in a]; st = [v.startswith('*') or v.startswith('|') for v in a]; n = [float(v.lstrip('*|')) for v in a]
            if k == 'H': pts, r0, r1 = [(n[1], n[0]), (n[2], n[0])], st[1], st[2]; slants = (sl[1], sl[2])
            elif k == 'V': pts, r0, r1 = [(n[0], n[1]), (n[0], n[2])], st[1], st[2]; slants = (sl[1], sl[2])
            elif k == 'S': out.append((k, [(self.fx(n[0]), self.fy(n[1])), (n[2], n[3] if len(n) > 3 else 0)], False, False, False, None)); continue
            else: pts, r0, r1 = list(zip(n[0::2], n[1::2])), st[0] or st[1], st[-2] or st[-1]; slants = (sl[0] or sl[1], sl[-2] or sl[-1])
            if k == 'D':
                r0, r1 = ('v' if (vb[0] or vb[1]) else r0), ('v' if (vb[-2] or vb[-1]) else r1)
                r0 = 'vc' if (vc[0] or vc[1]) else r0; r1 = 'vc' if (vc[-2] or vc[-1]) else r1
            out.append((k, [(self.fx(x), self.fy(yy)) for x, yy in pts], r0, r1, y, (slants[0], slants[1], wf)))
        return out

    # ---------- pieces
    def _poly(self, pts):
        p = pathops.Path(); pen = p.getPen(); pen.moveTo(pts[0]); [pen.lineTo(q) for q in pts[1:]]; pen.closePath(); return p

    def diag(self, a, b, r0, r1):
        """parallelogram bar; each end is cut flat: horizontally by default (one slant rule), vertically where it
        meets a vertical stroke ('|'), or vertically for shallow bars (< ~25°). '*'/'|' ends stop one gap short."""
        W, G = self.W, self.G
        dx, dy = b[0] - a[0], b[1] - a[1]; L = math.hypot(dx, dy)
        shallow = abs(dy) < self.shallow_tan * abs(dx)
        def end(P, Q, mode):
            vert = mode in ('v', 'vc') or shallow or 'v' in (r0, r1)   # one cut angle per bar ('vc' end is hidden)
            if mode == 'vc': mode = False
            if vert:
                hh = W / 2 * L / abs(dx)
                if mode: t = (W / 2 + G) / abs(dx); P = (P[0] + dx * t * (1 if P is a else -1), P[1] + dy * t * (1 if P is a else -1))
                return [(P[0], P[1] - hh), (P[0], P[1] + hh)]
            hw = W / 2 * L / abs(dy)
            if mode: t = (W / 2 + G) / abs(dy); P = (P[0] + dx * t * (1 if P is a else -1), P[1] + dy * t * (1 if P is a else -1))
            return [(P[0] - hw, P[1]), (P[0] + hw, P[1])]
        ea = end(a, b, r0); eb = end(b, a, r1)
        # order the four corners into a simple quad
        c = (sum(p[0] for p in ea + eb) / 4, sum(p[1] for p in ea + eb) / 4)
        pts = sorted(ea + eb, key=lambda p: math.atan2(p[1] - c[1], p[0] - c[0]))
        return self._poly(pts)

    def line(self, pts, r0, r1):
        W, G, R = self.W, self.G, self.R
        pts = [list(p) for p in pts]
        def shift(i, j, d):
            dx, dy = pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]; L = math.hypot(dx, dy); pts[i][0] += dx / L * d; pts[i][1] += dy / L * d
        last_diag = lambda i, j: abs(pts[i][0] - pts[j][0]) > 1 and abs(pts[i][1] - pts[j][1]) > 1
        d0, d1 = last_diag(0, 1), last_diag(-1, -2)
        if not d0: shift(0, 1, -(W / 2 + G) if r0 else W / 2)
        orig = [tuple(pts[0]), tuple(pts[-1])]
        if d0: shift(0, 1, 2 * W)
        if d1: shift(-1, -2, 2 * W)
        if not d1: shift(-1, -2, -(W / 2 + G) if r1 else W / 2)
        if self.corner == 'outer':
            return self._line_outer(pts, d0, d1, r0, r1, orig)
        # fillet the centre line
        cl = [tuple(pts[0])]
        for i in range(1, len(pts) - 1):
            A, V, B = pts[i - 1], pts[i], pts[i + 1]
            ux, uy = A[0] - V[0], A[1] - V[1]; lu = math.hypot(ux, uy); ux, uy = ux / lu, uy / lu
            vx, vy = B[0] - V[0], B[1] - V[1]; lv = math.hypot(vx, vy); vx, vy = vx / lv, vy / lv
            th = math.acos(max(-1, min(1, ux * vx + uy * vy)))
            t = min(R / math.tan(th / 2), 0.5 * lu, 0.5 * lv); r = t * math.tan(th / 2)
            P1 = (V[0] + ux * t, V[1] + uy * t); P2 = (V[0] + vx * t, V[1] + vy * t)
            bx, by = ux + vx, uy + vy; bl = math.hypot(bx, by); C = (V[0] + bx / bl * r / math.sin(th / 2), V[1] + by / bl * r / math.sin(th / 2))
            a1 = math.atan2(P1[1] - C[1], P1[0] - C[0]); a2 = math.atan2(P2[1] - C[1], P2[0] - C[0])
            da = (a2 - a1 + math.pi) % (2 * math.pi) - math.pi
            for k in range(13): a = a1 + da * k / 12; cl.append((C[0] + r * math.cos(a), C[1] + r * math.sin(a)))
        cl.append(tuple(pts[-1]))
        p = pathops.Path(); pen = p.getPen(); pen.moveTo(cl[0]); [pen.lineTo(q) for q in cl[1:]]; pen.endPath()
        p.stroke(W, pathops.LineCap.BUTT_CAP, pathops.LineJoin.ROUND_JOIN, 4); p.convertConicsToQuads()
        # diagonal end segments: cut flat by a LOCAL half-plane (horizontal cut for steep ends, vertical for shallow)
        for flag, i, j, r in ((d0, 0, 1, r0), (d1, -1, -2, r1)):
            if not flag: continue
            E, Pv = orig[0 if i == 0 else 1], pts[j]; dx, dy = E[0] - Pv[0], E[1] - Pv[1]; L = math.hypot(dx, dy)
            shallow = abs(dy) < self.shallow_tan * abs(dx); vert = shallow or r == 'v'
            if r:   # junction end: retract one gap (measured along the cut axis)
                t = (W / 2 + G) / (abs(dx) if vert else abs(dy)); E = (E[0] - dx * t, E[1] - dy * t)
            S = 3 * W
            if vert:
                sx = 1 if dx > 0 else -1; box = [(E[0], E[1] - S), (E[0] + sx * S, E[1] - S), (E[0] + sx * S, E[1] + S), (E[0], E[1] + S)]
            else:
                sy = 1 if dy > 0 else -1; box = [(E[0] - S, E[1]), (E[0] - S, E[1] + sy * S), (E[0] + S, E[1] + sy * S), (E[0] + S, E[1])]
            p = pathops.op(p, self._poly(box), pathops.PathOp.DIFFERENCE)
        return p

    def _line_outer(self, pts, d0, d1, r0, r1, orig):
        """polyline stroked with MITER joins (sharp inner corner); each outer corner rounded with radius r_out."""
        W = self.W; r = self.r_out
        p = pathops.Path(); pen = p.getPen(); pen.moveTo(tuple(pts[0])); [pen.lineTo(tuple(q)) for q in pts[1:]]; pen.endPath()
        p.stroke(W, pathops.LineCap.BUTT_CAP, pathops.LineJoin.MITER_JOIN, 12)
        for i in range(1, len(pts) - 1 if r > 0 else 1):
            A, V, B = pts[i - 1], pts[i], pts[i + 1]
            ax, ay = V[0] - A[0], V[1] - A[1]; la = math.hypot(ax, ay); ax, ay = ax / la, ay / la
            bx, by = B[0] - V[0], B[1] - V[1]; lb = math.hypot(bx, by); bx, by = bx / lb, by / lb
            cr = ax * by - ay * bx
            if abs(cr) < 1e-6: continue
            s_ = -1 if cr > 0 else 1                      # outer side normal sign (left normal = (-y, x))
            n1 = (-ay * s_, ax * s_); n2 = (-by * s_, bx * s_)
            # outer edges: V + n1*W/2 + t*a  and  V + n2*W/2 + u*b ; intersection O (miter point)
            P1 = (V[0] + n1[0] * W / 2, V[1] + n1[1] * W / 2); P2 = (V[0] + n2[0] * W / 2, V[1] + n2[1] * W / 2)
            den = ax * by - ay * bx; t = ((P2[0] - P1[0]) * by - (P2[1] - P1[1]) * bx) / den
            O = (P1[0] + ax * t, P1[1] + ay * t)
            phi = math.acos(max(-1, min(1, -ax * bx - ay * by)))       # interior angle at O
            d = r / math.tan(phi / 2)
            T1 = (O[0] - ax * d, O[1] - ay * d); T2 = (O[0] + bx * d, O[1] + by * d)
            mx, my = -ax + bx, -ay + by; ml = math.hypot(mx, my); C = (O[0] + mx / ml * r / math.sin(phi / 2), O[1] + my / ml * r / math.sin(phi / 2))
            a1 = math.atan2(T1[1] - C[1], T1[0] - C[0]); a2 = math.atan2(T2[1] - C[1], T2[0] - C[0])
            da = (a2 - a1 + math.pi) % (2 * math.pi) - math.pi
            patch = [O, T1] + [(C[0] + r * math.cos(a1 + da * k / 10), C[1] + r * math.sin(a1 + da * k / 10)) for k in range(1, 10)] + [T2]
            p = pathops.op(p, self._poly(patch), pathops.PathOp.DIFFERENCE)
        p = pathops.op(p, pathops.Path(), pathops.PathOp.UNION)
        for flag, i, j, rr in ((d0, 0, 1, r0), (d1, -1, -2, r1)):
            if not flag: continue
            E, Pv = orig[0 if i == 0 else 1], pts[j]; dx, dy = E[0] - Pv[0], E[1] - Pv[1]
            shallow = abs(dy) < self.shallow_tan * abs(dx); vert = shallow or rr in ('v', 'vc')
            if rr and rr != 'vc':
                t = (W / 2 + self.G) / (abs(dx) if vert else abs(dy)); E = (E[0] - dx * t, E[1] - dy * t)
            S = 3 * W
            if vert:
                sx = 1 if dx > 0 else -1; box = [(E[0], E[1] - S), (E[0] + sx * S, E[1] - S), (E[0] + sx * S, E[1] + S), (E[0], E[1] + S)]
            else:
                sy = 1 if dy > 0 else -1; box = [(E[0] - S, E[1]), (E[0] - S, E[1] + sy * S), (E[0] + S, E[1] + sy * S), (E[0] + S, E[1])]
            p = pathops.op(p, self._poly(box), pathops.PathOp.DIFFERENCE)
        return p

    def _halfspace(self, end, prev):
        # big quad covering the stroke beyond 'prev' toward 'end' (removes the end segment so the bar replaces it)
        dx, dy = end[0] - prev[0], end[1] - prev[1]; L = math.hypot(dx, dy); ux, uy = dx / L, dy / L; nx, ny = -uy, ux
        s = prev; F = 4000
        return self._poly([(s[0] + nx * F + ux * 1, s[1] + ny * F + uy * 1), (s[0] + nx * F + ux * F, s[1] + ny * F + uy * F),
                           (s[0] - nx * F + ux * F, s[1] - ny * F + uy * F), (s[0] - nx * F + ux * 1, s[1] - ny * F + uy * 1)])

    def _dilate(self, p, d):
        g = pathops.Path(); g.addPath(p); g.stroke(2 * d, pathops.LineCap.BUTT_CAP, pathops.LineJoin.ROUND_JOIN, 4); g.convertConicsToQuads()
        return pathops.op(g, p, pathops.PathOp.UNION)

    def _drop_slivers(self, p):
        """remove leftover crumbs (< 0.35 W square) after a yield cut"""
        keep = pathops.Path()
        for c in p.contours:
            if abs(c.area) > (0.35 * self.W) ** 2: keep = pathops.op(keep, c, pathops.PathOp.UNION)
        return keep

    def pieces(self, spec):
        """'~' before an item = that stroke YIELDS at crossings: it is cut by every earlier stroke grown by one gap G
        (stroke-order rule: the later stroke yields; the earlier one stays whole)."""
        out = []
        slits = []
        for k, pts, r0, r1, y, slants in self.parse(spec):
            if k == 'S': slits.append(pts); continue
            W0 = self.W; self.W = W0 * slants[2]
            if k == 'D': p = self.diag(pts[0], pts[1], r0, r1)
            elif k == 'C':
                keep = self.corner; self.corner = 'fillet'; p = self.line(pts, r0, r1); self.corner = keep
            else: p = self.line(pts, r0, r1)
            if k != 'D' and slants:
                for sl_, i, j in ((slants[0], 0, 1), (slants[1], -1, -2)):
                    if sl_: p = self._slant_end(p, pts[i], pts[j], sl_)
            self.W = W0
            if y and out:
                u = pathops.Path()
                for q in (out if y == 'all' else [out[i] for i in y]): u = pathops.op(u, q, pathops.PathOp.UNION)
                p = self._drop_slivers(pathops.op(p, self._dilate(u, self.G), pathops.PathOp.DIFFERENCE))
            out.append(self._drop_slivers(p))
        for sl in slits:
            out = [pathops.op(p, self.slit(sl), pathops.PathOp.DIFFERENCE) for p in out]
        return out

    def _slant_end(self, p, E, Pv, kind):
        """cut a square (H/V/L) end at 45 deg: '/' = cut line parallel to (1,1), '\\' = parallel to (1,-1)."""
        W = self.W; ux, uy = E[0] - Pv[0], E[1] - Pv[1]; L = math.hypot(ux, uy); ux, uy = ux / L, uy / L
        if abs(ux) > 1e-6 and abs(uy) > 1e-6: return p        # diagonal ends already have their own cut
        Ex, Ey = E[0] + ux * W / 2, E[1] + uy * W / 2; nx, ny = -uy, ux
        c1 = (Ex + nx * W / 2, Ey + ny * W / 2); c2 = (Ex - nx * W / 2, Ey - ny * W / 2)
        dx, dy = (1, 1) if kind == '/' else (1, -1)
        for c, o in ((c1, c2), (c2, c1)):
            den = dx * uy - dy * ux
            if abs(den) < 1e-9: return p
            s_ = ((c[0] - o[0]) * dy - (c[1] - o[1]) * dx) / (ux * dy - uy * dx)
            if s_ < -1e-6:
                q = (o[0] + ux * s_, o[1] + uy * s_)
                big = 0.6 * W
                tri = [c, (o[0] + ux * big, o[1] + uy * big), (c[0] + ux * big, c[1] + uy * big)]
                return pathops.op(pathops.op(p, self._poly([c, o, q]), pathops.PathOp.DIFFERENCE), pathops.Path(), pathops.PathOp.UNION)
        return p

    def slit(self, sl):
        # sl parsed as [(x, y), (angle, _)] in font units; slit along the corner bisector, width G
        (cx, cy), (ang, ln) = sl[0], sl[1]
        a = math.radians(ang); ux, uy = math.cos(a), math.sin(a); nx, ny = -uy, ux; L = (ln * self.W) if ln else self.slit_len; g = self.G / 2
        return self._poly([(cx - ux * L + nx * g, cy - uy * L + ny * g), (cx + ux * L + nx * g, cy + uy * L + ny * g),
                           (cx + ux * L - nx * g, cy + uy * L - ny * g), (cx - ux * L - nx * g, cy - uy * L - ny * g)])

    def glyph(self, spec):
        acc = pathops.Path()
        for p in self.pieces(spec): acc = pathops.op(acc, p, pathops.PathOp.UNION)
        return acc

    def check(self, spec, tol=0.85):
        """pairs of pieces closer than tol*G (should be separated by at least a gap)."""
        ps = self.pieces(spec); bad = []
        for i in range(len(ps)):
            grow = pathops.Path(); grow.addPath(ps[i]); grow.stroke(2 * tol * self.G, pathops.LineCap.BUTT_CAP, pathops.LineJoin.ROUND_JOIN, 4); grow.convertConicsToQuads()
            grow = pathops.op(grow, ps[i], pathops.PathOp.UNION)
            for j in range(i + 1, len(ps)):
                try:
                    if abs(pathops.op(ps[i], ps[j], pathops.PathOp.INTERSECTION).area) > 1: continue   # connected join
                    near = pathops.op(grow, ps[j], pathops.PathOp.INTERSECTION)
                    for k2 in range(len(ps)):          # a near-miss hidden inside a third (joining) stroke is fine
                        if k2 not in (i, j): near = pathops.op(near, self._dilate(ps[k2], 2), pathops.PathOp.DIFFERENCE)
                    if abs(near.area) > 1: bad.append((i, j))
                except Exception: pass
        return bad
