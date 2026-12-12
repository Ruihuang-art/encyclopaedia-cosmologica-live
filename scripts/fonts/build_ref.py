"""Build a test font with the reference-faithful stencil glyphs (CJK + Latin title letters)."""
import sys, pathops
sys.path.insert(0, __import__('os').path.dirname(__file__))
from stencil_engine import Engine
from stencil_specs import CJK, LAT
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.t2CharStringPen import T2CharStringPen
W_CJK = 98   # v5/v6: ≈11% of glyph height; v6 adds w1.05 on bottom-most horizontals
cjk = Engine(lambda x: 40 + 10.8 * x, lambda y: 800 - 8.6 * y, W_CJK, G=0.4 * W_CJK, corner='outer', r_out=0, shallow_tan=0.7)
lat = Engine(lambda x: x, lambda y: y, 128, R=220)
def glyphs():
    G = {}
    for ch, spec in CJK.items(): G[ch] = (cjk.glyph(spec), 1160)
    for ch, (spec, w) in LAT.items(): G[ch] = (lat.glyph(spec), w + 110)
    G[' '] = (pathops.Path(), 420)
    G['\u00b7'] = (cjk._poly([(-49, 319), (49, 319), (49, 417), (-49, 417)]), 340)   # middle dot = one W square
    return G
def fbuild(out, G):
    order = ['.notdef']; gl = {'.notdef': T2CharStringPen(500, None).getCharString()}; advs = {'.notdef': (500, 0)}; cmap = {}
    for ch, (p, adv) in G.items():
        pen = T2CharStringPen(adv, None)
        # shift latin by a 55 u side bearing
        from fontTools.pens.transformPen import TransformPen
        p.draw(TransformPen(pen, (1, 0, 0, 1, (170 if ch == '\u00b7' else 55) if ord(ch) < 0x3000 else 0, 0)))
        n = f'uni{ord(ch):04X}'; gl[n] = pen.getCharString(); advs[n] = (adv, 0); cmap[ord(ch)] = n; order.append(n)
    fb = FontBuilder(1000, isTTF=False); fb.setupGlyphOrder(order); fb.setupCharacterMap(cmap); fb.setupCFF('R-Regular', {}, gl, {})
    fb.setupHorizontalMetrics(advs); fb.setupHorizontalHeader(ascent=900, descent=-200); fb.setupNameTable({'familyName': 'R', 'styleName': 'Regular'})
    fb.setupOS2(sTypoAscender=900, sTypoDescender=-200, usWinAscent=1000, usWinDescent=250); fb.setupPost(); fb.save(out)
if __name__ == '__main__':
    for ch, spec in CJK.items():
        bad = cjk.check(spec)
        if bad: print('CLOSE', ch, bad)
    for ch, (spec, w) in LAT.items():
        bad = lat.check(spec)
        if bad: print('CLOSE', ch, bad)
    fbuild(sys.argv[1], glyphs()); print('built')
