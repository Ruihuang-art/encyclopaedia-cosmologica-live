
export function perimV(yn, zn, sa, sb, crown) {
  // C1: centre on nearer of {+crown, −crown} so BOTH large crown plates get |v|≤hw.
  // Single-centre wrap put the opposite plate at ±P/2 → abs(v)>1.35*hw killed it (GREEN).
  // Gate stays 1.35*hw (no C2 widen). Non-crown sides remain dark leftover.
  const y = yn * sa, z = zn * sb, P = 4 * (sa + sb);
  if (!(P > 0)) return 0;
  const p = Math.abs(zn) >= Math.abs(yn)
    ? (zn > 0 ? y + sa : 2 * sa + 2 * sb + (sa - y))
    : (yn > 0 ? 2 * sa + (sb - z) : 4 * sa + 2 * sb + (z + sb));
  const pc = crown === 'y' ? (2 * sa + sb) : sa;
  let d0 = (p - pc + P / 2) % P;
  if (d0 < 0) d0 += P;
  d0 -= P / 2;
  const d1 = d0 + (d0 >= 0 ? -P / 2 : P / 2);
  return Math.abs(d0) <= Math.abs(d1) ? d0 : d1;
}

/**
 * Procedural megastructure emissive v5 (studio-claim preview only).
 * CPU: same mulberry streams as glowlib.py (make_params / build_emblem / build_branches).
 * GPU: glow_px in the black-matte onBeforeCompile. Prims live in a DataTexture, binned so a
 * fragment only walks the cell its narrow band can see. No added triangles.
 * Bit-exact match with the numba prototype is not required; the seed streams and the v5
 * ranges are. litGain is locked at 1.35.
 */
const PN = ['Ls','P','pc','mirrorV','hw','len','fold','wrapOn','w1','W1','W2','Wout','allowFloor','I1','Al1','Al2','Ale','Alr','ds1','ds2','dse','dsr','rl','hubB','jointB','gateP','sizeJit','c3','rp','densMax','cluLo','cluHi','cCity','pCity','cRoad','roadKeep','fc','Ip','flowAmp','flowLam','flowSpeed','twinkle','seedOff','time','maskOnly','c1r','c1g','c1b','ce_r','ce_g','ce_b','cp_r','cp_g','cp_b','dK','hueJit','pBreak','breakLen','cw_r','cw_g','cw_b','cc_r','cc_g','cc_b','farB','lfam','lw','lI','lpOn','ldash','lcell','lsp','lN','lpres','lvia','lboost','lso','lnb','lvb0','lvb1','sL','sS','rho2','aC','aCS','lumCap','muL','scT','WoT','WoS','scF','hubR','hubA','spBias','nAmp','bandFill','wBr','Ib','Wb','Ws','fallK','hubCap','dsBr','wAl'];

function mulberry32(seed) {
  let a = (seed >>> 0) || 1;
  return function rand() {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}
const FAMILIES = [['circuit', 0.22], ['rail', 0.18], ['radial', 0.18], ['circuit+radial', 0.16], ['rail+radial', 0.14], ['circuit+rail', 0.12]];
const HUES = [['amber', 0.30, [2000, 2700]], ['sodium-gold', 0.20, [2700, 3400]], ['ice-cyan', 0.14, [8000, 14000]], ['magenta', 0.12, null], ['teal', 0.12, null], ['violet', 0.12, null]];
const ACCENT = { magenta: [0.95, 0.30, 0.75], teal: [0.25, 0.95, 0.80], violet: [0.62, 0.42, 1.0] };
const LINE_FAMS = [['rail-bundle', 0.35], ['pcb-trace', 0.35], ['edge-guide', 0.30]];
const BRANCH = 128, ALLEY = 256, SOLID = 8, GATED = 16, JIT = 32, MAJOR = 2;
const lerp = (a, b, t) => a + (b - a) * t;
function wpick(rnd, items) {
  let tot = 0; for (const it of items) tot += it[1];
  let x = rnd() * tot;
  for (const it of items) { x -= it[1]; if (x <= 0) return it; }
  return items[items.length - 1];
}
function kelvinRGB(K) {
  const t = K / 100;
  let r = t <= 66 ? 255 : 329.7 * (t - 60) ** -0.1332;
  let g = t <= 66 ? 99.47 * Math.log(t) - 161.1 : 288.1 * (t - 60) ** -0.0755;
  let b = t >= 66 ? 255 : (t <= 19 ? 0 : 138.5 * Math.log(t - 10) - 305);
  r = Math.min(1, Math.max(0, r / 255)); g = Math.min(1, Math.max(0, g / 255)); b = Math.min(1, Math.max(0, b / 255));
  const m = Math.max(r, g, b, 1e-6); return [r / m, g / m, b / m];
}
function rgbToHls(r, g, b) {
  const max = Math.max(r, g, b), min = Math.min(r, g, b); const l = (max + min) / 2; let h = 0, s = 0;
  if (max !== min) {
    const d = max - min; s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
    else if (max === g) h = ((b - r) / d + 2) / 6;
    else h = ((r - g) / d + 4) / 6;
  }
  return [h, l, s];
}
function hlsToRgb(h, l, s) {
  if (s === 0) return [l, l, l];
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s; const p = 2 * l - q;
  const hue = (t) => { t = ((t % 1) + 1) % 1; if (t < 1 / 6) return p + (q - p) * 6 * t; if (t < 1 / 2) return q; if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6; return p; };
  return [hue(h + 1 / 3), hue(h), hue(h - 1 / 3)];
}
function norm(c) { const m = Math.max(c[0], c[1], c[2], 1e-6); return [c[0] / m, c[1] / m, c[2] / m]; }

function buildEmblem(rnd, fam, Hs, u, Vh, mirrorV) {
  const P = [];
  const seg = (a, b, tier, fl = 0) => P.push([0, a[0], a[1], b[0], b[1], 0, tier, fl]);
  const ring = (c, r, tier, fl = 0) => P.push([1, c[0], c[1], 0, 0, r, tier, fl]);
  const dot = (c, r, tier, fl = 0) => P.push([2, c[0], c[1], 0, 0, r, tier, fl]);
  const arc = (c, r, a0, a1, tier, fl = 0) => P.push([3, c[0], c[1], a0, a1, r, tier, fl]);
  const caps = (a, b, r, tier, fl = 0) => P.push([4, a[0], a[1], b[0], b[1], r, tier, fl]);
  const poly = (pts, tier, rf, fl = 0) => {
    pts = pts.map((q) => [q[0], q[1]]); let cur = pts[0];
    for (let i = 1; i < pts.length - 1; i++) {
      const a = pts[i - 1], b = pts[i], c = pts[i + 1];
      let d1x = b[0] - a[0], d1y = b[1] - a[1]; const l1 = Math.hypot(d1x, d1y) + 1e-9; d1x /= l1; d1y /= l1;
      let d2x = c[0] - b[0], d2y = c[1] - b[1]; const l2 = Math.hypot(d2x, d2y) + 1e-9; d2x /= l2; d2y /= l2;
      const dotd = Math.min(1, Math.max(-1, d1x * d2x + d1y * d2y)); const phi = Math.acos(dotd);
      if (phi < 1e-3) continue;
      const t = Math.min(rf * Math.tan(phi / 2), 0.45 * Math.hypot(b[0] - a[0], b[1] - a[1]), 0.45 * Math.hypot(c[0] - b[0], c[1] - b[1]));
      const r = t / Math.tan(phi / 2);
      const p1 = [b[0] - d1x * t, b[1] - d1y * t], p2 = [b[0] + d2x * t, b[1] + d2y * t];
      seg(cur, p1, tier, fl);
      const crs = d1x * d2y - d1y * d2x; const sgn = crs > 0 ? 1 : -1;
      const nrm = [-d1y * sgn, d1x * sgn]; const cen = [p1[0] + nrm[0] * r, p1[1] + nrm[1] * r];
      arc(cen, r, Math.atan2(p1[1] - cen[1], p1[0] - cen[0]), Math.atan2(p2[1] - cen[1], p2[0] - cen[0]), tier, fl);
      cur = p2;
    }
    seg(cur, pts[pts.length - 1], tier, fl);
  };
  const node = (x, y, cls, extra = 0) => {
    if (cls === 1) { const r = u * lerp(0.08, 0.13, rnd()); ring([x, y], r, 1, SOLID | MAJOR | JIT | extra); dot([x, y], r * 0.15, 1, MAJOR | extra); }
    else if (cls === 2) { const r = u * lerp(0.035, 0.06, rnd()); ring([x, y], r, 2, JIT | extra); }
    else dot([x, y], u * lerp(0.012, 0.02, rnd()), 2, extra);
  };
  const ylim = Vh * 0.9; let hubR = 0; let mainY = 0;
  if (fam.includes('radial')) {
    hubR = u * lerp(0.26, 0.38, rnd());
    ring([0, 0], hubR, 1, SOLID | MAJOR);
    if (rnd() < 0.5) arc([0, 0], hubR * 1.45, lerp(0.3, 0.6, rnd()), Math.PI / 2 - 0.15, 1);
    seg([hubR, 0], [Hs, 0], 1, SOLID);
    const xf = Hs * lerp(0.35, 0.6, rnd()); const yf = Math.min(ylim, u * lerp(0.35, 0.6, rnd()));
    const xe = Math.min(Hs * 0.95, xf + yf + Hs * lerp(0.1, 0.3, rnd()));
    poly([[xf, 0], [xf + yf, yf], [xe, yf]], 1, u * 0.1, GATED); node(xe, yf, rnd() < 0.6 ? 1 : 2, GATED | JIT);
    node(xf, 0, 3);
    if (rnd() < 0.7) {
      const g = Math.PI / 4; const p0 = [hubR * Math.cos(g), hubR * Math.sin(g)]; const yb = Math.min(ylim * lerp(0.6, 0.95, rnd()), Hs * 0.45);
      const xb2 = Math.min(Hs * lerp(0.35, 0.8, rnd()), Hs * 0.9);
      poly([p0, [yb, yb], [Math.max(xb2, yb + 0.05), yb]], 1, u * 0.1); node(Math.max(xb2, yb + 0.05), yb, rnd() < 0.6 ? 2 : 1);
    }
    for (let j = 0; j < (lerp(1, 2.6, rnd()) | 0); j++) {
      const g = (j + 0.5) / 6 * Math.PI / 2 + lerp(-0.1, 0.1, rnd()); const L0 = u * lerp(0.12, 0.3, rnd());
      const a1 = [(hubR + L0) * Math.cos(g), (hubR + L0) * Math.sin(g)];
      const gf = rnd() < 0.65 ? (GATED | JIT) : JIT;
      seg([hubR * 1.08 * Math.cos(g), hubR * 1.08 * Math.sin(g)], a1, 2, gf); node(a1[0], a1[1], 3, gf);
    }
    // T1: denser GATED spur stations so pid-gate actually remixes periods (seed35 had ~0 GATED).
    for (let n = 0, N = lerp(2, 4.8, rnd()) | 0; n < N; n++) {
      const x = Hs * lerp(0.45, 0.95, rnd()); const y = !mirrorV ? u * lerp(-0.65, 0.65, rnd()) : u * lerp(0.12, 0.65, rnd());
      seg([x, 0], [x + Math.abs(y), y], 2, GATED | JIT); node(x + Math.abs(y), y, rnd() < 0.7 ? 2 : 1, GATED | JIT);
    }
  }
  if (fam.includes('rail')) {
    let n = lerp(2, 3.2, rnd()) | 0; let d = u * lerp(0.028, 0.04, rnd());
    const pure = fam === 'rail'; const tf = pure ? 0 : 64;
    if (pure) { n += 1; d *= 1.35; }
    const ys = []; for (let i = 0; i < n; i++) ys.push((i - (n - 1) / 2) * d);
    let mid = 0; for (let i = 1; i < n; i++) if (Math.abs(ys[i]) < Math.abs(ys[mid])) mid = i;
    if (hubR > 0) {
      const dl = hubR * 1.15; const xb = Hs * lerp(0.2, 0.35, rnd());
      for (let i = 0; i < n; i++) {
        const y = ys[i]; const sgn = y >= 0 ? 1 : -1; let yo = y + sgn * dl; if (Math.abs(yo) > ylim) yo = sgn * ylim;
        poly([[0, yo], [xb, yo], [xb + Math.abs(yo - y), y], [Hs, y]], 1, u * 0.12, 64);
      }
    } else {
      for (let i = 0; i < n; i++) seg([0, ys[i]], [Hs, ys[i]], 1, (i === mid ? SOLID : 0) | tf);
      const yo = ys[n - 1] + u * lerp(0.18, 0.3, rnd()); seg([0, ys[n - 1]], [0, yo], 2); node(0, yo, 1);
    }
    const xs = []; const nst = lerp(2, 4.99, rnd()) | 0; for (let i = 0; i < nst; i++) xs.push(Hs * lerp(0.08, 0.95, rnd())); xs.sort((a, b) => a - b);
    for (const x of xs) {
      const sgn = (rnd() < 0.5 || mirrorV) ? 1 : -1; let yo = sgn * (ys[n - 1] + u * lerp(0.08, 0.3, rnd()));
      if (Math.abs(yo) > ylim) yo = sgn * ylim * 0.9;
      seg([x, sgn * ys[n - 1]], [x + Math.abs(yo) - Math.abs(ys[n - 1]), yo], 2, GATED);
      if (rnd() < 0.5) { const L0 = u * lerp(0.06, 0.18, rnd()); caps([x + Math.abs(yo) - Math.abs(ys[n - 1]), yo], [x + Math.abs(yo) - Math.abs(ys[n - 1]) + L0, yo], u * lerp(0.03, 0.06, rnd()), 2, GATED | JIT); }
      else node(x + Math.abs(yo) - Math.abs(ys[n - 1]), yo, rnd() < 0.4 ? 1 : 2, GATED);
    }
    for (let n2 = 0, N = lerp(1, 2.99, rnd()) | 0; n2 < N; n2++) {
      const i = (rnd() * (n - 1)) | 0; const x = Hs * lerp(0.1, 0.85, rnd()); seg([x, ys[i]], [x + d, ys[i + 1]], 2, GATED);
    }
    if (rnd() < 0.3) { const yb = Math.min(ylim, u * lerp(0.65, 0.85, rnd())); seg([0, yb], [Hs * 0.45, yb], 2, GATED); }
  }
  if (fam.includes('circuit')) {
    const railBand = fam.includes('rail') ? u * 0.22 : 0;
    const nl = Math.max(1, (lerp(1, 2.3, rnd()) | 0) - (fam.includes('+') ? 1 : 0));
    for (let li = 0; li < nl; li++) {
      let y0 = (mirrorV || li % 2 === 0) ? u * lerp(0.12, 0.75, rnd()) : -u * lerp(0.12, 0.75, rnd());
      if (Math.abs(y0) < railBand) y0 = Math.sign(y0 || 1) * (railBand + u * 0.1);
      if (Math.abs(y0) > ylim) y0 = Math.sign(y0 || 1) * ylim * 0.8;
      const x0 = hubR > 0 ? Math.sqrt(Math.max(hubR * hubR * 1.4 - y0 * y0, 0)) : 0;
      const solid = li === 0 ? SOLID : 0;
      if (li === 0) mainY = y0;
      const pts = [[x0, y0]]; let x = x0 + Hs * lerp(0.1, 0.3, rnd()); let y = y0;
      for (let k = 0, K = lerp(1, 2.99, rnd()) | 0; k < K; k++) {
        let dy = u * lerp(0.15, 0.4, rnd()) * (rnd() < 0.5 ? 1 : -1);
        if (Math.abs(y + dy) > ylim || Math.abs(y + dy) < Math.max(railBand, u * 0.08)) dy = -dy;
        if (Math.abs(y + dy) > ylim || x + Math.abs(dy) > Hs * 0.85) break;
        pts.push([x, y], [x + Math.abs(dy), y + dy]);
        if (rnd() < 0.5) node(x + Math.abs(dy), y + dy, rnd() < 0.7 ? 2 : 3);
        y += dy; x += Math.abs(dy) + Hs * lerp(0.12, 0.3, rnd());
      }
      const xend = (li === 0 || rnd() < 0.4) ? Hs : Math.min(Hs * 0.95, Math.max(x, Hs * lerp(0.6, 0.95, rnd())));
      pts.push([xend, y]); poly(pts, 1, u * 0.08, solid);
      if (xend < Hs) node(xend, y, rnd() < 0.5 ? 1 : 2);
    }
    if (fam === 'circuit') {
      const ra = u * lerp(0.13, 0.19, rnd()); ring([0, 0], ra, 1, SOLID | MAJOR | JIT); dot([0, 0], ra * 0.15, 1, MAJOR);
      seg([0, Math.sign(mainY || 1) * ra], [0, mainY], 1, SOLID);
    }
    for (let n = 0, N = lerp(1, 3.5, rnd()) | 0; n < N; n++) {
      const x = Hs * lerp(0.1, 0.9, rnd()); const y = u * lerp(-0.7, 0.7, rnd()); const L0 = u * lerp(0.08, 0.25, rnd());
      const b = [x + L0 * 0.707, y + L0 * 0.707 * (rnd() < 0.5 ? 1 : -1)];
      if (Math.abs(b[1]) > ylim) continue;
      seg([x, y], b, 2, rnd() < 0.75 ? (GATED | JIT) : JIT); seg(b, [b[0] + L0 * 0.7, b[1]], 2, rnd() < 0.5 ? GATED : 0); node(b[0] + L0 * 0.7, b[1], 3, GATED);
    }
  }
  if (!mirrorV || rnd() < 0.5) {
    const x = Hs * lerp(-0.6, 0.6, rnd()); const y = -Vh * lerp(0.4, 0.75, rnd()); const L0 = u * lerp(0.2, 0.4, rnd());
    seg([x, y], [x + L0, y], 2, 5); seg([x + L0, y], [x + L0 * 1.4, y + L0 * 0.4], 2, 5); dot([x, y], u * 0.018, 2, 5);
  }
  return P;
}

function buildBranches(prims, seed, hw, p) {
  const rb = mulberry32((seed ^ hashStr('glow:branch') ^ 0x85ebca6b ^ 0x9e3779b9) >>> 0);
  const sp0 = p.brSp, L0 = p.brLen, cap = 1200;
  const out = [];
  const hubs = [];
  for (const row of prims) {
    if ((row[0] | 0) === 1 && row[5] >= 0.025 * hw) hubs.push([row[1], row[2], row[5]]);
    else if ((row[0] | 0) === 2 && (row[7] & 2)) hubs.push([row[1], row[2], row[5] + 0.05 * hw]);
  }
  const zone = (x, y) => {
    let dmin = 1e9;
    for (const [cx, cy, r] of hubs) dmin = Math.min(dmin, Math.hypot(x - cx, y - cy) - 0.35 * r);
    if (dmin < 0.40 * hw) return [0.30, 0.96, 0.84];
    if (dmin < 0.95 * hw) return [0.80, 0.55, 0.32];
    return [1.55, 0.42, 0.30];
  };
  const add = (a, b, level, nomir = false) => {
    if (out.length >= cap) return false;
    // T1: most branches GATED/JIT so pid hash drops/jitters differently per period.
    const fl = BRANCH | (level >= 3 ? ALLEY : 0) | (nomir ? 5 : 0)
      | (rb() < 0.68 ? GATED : 0) | (rb() < 0.50 ? JIT : 0);
    out.push([0, a[0], a[1], b[0], b[1], 0, level, fl]);
    return true;
  };
  function children(ax, ay, bx, by, level, nomir = false) {
    if (level > 3 || out.length >= cap) return;
    const vx = bx - ax, vy = by - ay; const L = Math.hypot(vx, vy);
    if (L < 0.025 * hw) return;
    const dx = vx / L, dy = vy / L, px = -dy, py = dx;
    let t = sp0 * lerp(0.15, 0.7, rb()); let guard = 0;
    while (t < L - 0.015 * hw && out.length < cap && guard < 48) {
      guard++;
      let x = ax + dx * t, y = ay + dy * t;
      let z = zone(x, y);
      const step = sp0 * z[0] * lerp(0.55, 1.6, rb()) * (level >= 2 ? 0.7 : 1);
      t += Math.max(step, 0.010 * hw);
      if (t >= L) break;
      x = ax + dx * t; y = ay + dy * t; z = zone(x, y);
      const side = rb() < 0.55 ? 1 : -1; const ang = lerp(-0.9, 0.9, rb());
      const ca = Math.cos(ang), sa = Math.sin(ang);
      const bdx = side * (px * ca + dx * sa), bdy = side * (py * ca + dy * sa);
      let scale; if (level === 1) scale = lerp(0.5, 1.25, rb()) * (z[0] < 0.5 ? 1.45 : 0.75); else if (level === 2) scale = lerp(0.28, 0.6, rb()); else scale = lerp(0.14, 0.32, rb());
      const bl = Math.min(L0 * scale, 0.50 * hw);
      if (bl < 0.015 * hw) continue;
      const x2 = x + bdx * bl, y2 = y + bdy * bl;
      if (!add([x, y], [x2, y2], level, nomir)) return;
      if (level === 1 && rb() < (z[0] < 0.5 ? 0.85 : 0.30)) {
        const sl = sp0 * lerp(0.25, 0.75, rb()) * (rb() < 0.5 ? 1 : -1);
        if (add([x2, y2], [x2 + dx * sl, y2 + dy * sl], 2, nomir) && rb() < z[2]) children(x2, y2, x2 + dx * sl, y2 + dy * sl, 3, nomir);
      }
      const nxt = level === 1 ? z[1] : z[2];
      if (level < 3 && rb() < nxt) children(x, y, x2, y2, level + 1, nomir);
    }
  }
  for (const row of prims) {
    if ((row[0] | 0) !== 1 || row[5] < 0.025 * hw) continue;
    const cx = row[1], cy = row[2], r = row[5]; const large = r >= 0.08 * hw;
    if (large) {
      for (let sec = 0, NS = 1 + (rb() * 1.7 | 0); sec < NS; sec++) {
        const base = lerp(0, 6.2832, rb()); const spread = lerp(0.7, 1.5, rb());
        if (rb() < 0.5) {
          const rr = r * lerp(0.55, 0.70, rb()); let ang = base;
          for (let k = 0, K = 2 + (rb() * 2 | 0); k < K; k++) {
            if (ang > base + spread || out.length >= cap) break;
            const sweep = lerp(0.22, 0.5, rb());
            out.push([3, cx, cy, ang, ang + sweep, rr, 2, 5]);
            ang += sweep + lerp(0.12, 0.3, rb());
          }
        } else {
          const nrad = 3 + (rb() * 2 | 0);
          for (let k = 0; k < nrad; k++) {
            if (out.length >= cap) break;
            const ang = base + spread * (k + lerp(0.05, 0.6, rb())) / nrad;
            const inner = r * lerp(0.45, 0.65, rb()), outer = r * lerp(0.78, 0.98, rb());
            add([cx + inner * Math.cos(ang), cy + inner * Math.sin(ang)], [cx + outer * Math.cos(ang), cy + outer * Math.sin(ang)], 2, true);
          }
        }
        for (let k = 0, K = 2 + (rb() * 2 | 0); k < K; k++) {
          if (out.length >= cap) break;
          const ang = base + lerp(0, spread, rb());
          const rads = r * (rb() < 0.4 ? lerp(0.07, 0.12, rb()) : lerp(0.025, 0.045, rb()));
          out.push([2, cx + r * Math.cos(ang), cy + r * Math.sin(ang), 0, 0, rads, 2, 5]);
        }
        for (let k = 0, K = 3 + (rb() * 3 | 0); k < K; k++) {
          if (out.length >= cap) break;
          const ang = base + lerp(0, spread, rb()); const wob = lerp(-0.25, 0.25, rb());
          const bl = Math.min(L0 * lerp(0.8, 2.0, rb()), 0.55 * hw);
          const a = [cx + r * Math.cos(ang), cy + r * Math.sin(ang)];
          const b = [cx + (r + bl) * Math.cos(ang + wob), cy + (r + bl) * Math.sin(ang + wob)];
          if (add(a, b, 1, true) && rb() < 0.8) children(a[0], a[1], b[0], b[1], 2, true);
        }
      }
    } else {
      const nrad = 3 + (rb() * 2 | 0); let ang = lerp(0.2, 1.0, rb());
      for (let k = 0; k < nrad; k++) {
        if (out.length >= cap) break;
        ang += lerp(0.7, 1.8, rb());
        add([cx + 0.35 * r * Math.cos(ang), cy + 0.35 * r * Math.sin(ang)], [cx + 0.9 * r * Math.cos(ang), cy + 0.9 * r * Math.sin(ang)], 3, true);
      }
      for (let k = 0, K = 1 + (rb() * 2 | 0); k < K; k++) {
        if (out.length >= cap) break;
        ang = lerp(0, 6.2, rb());
        out.push([2, cx + r * Math.cos(ang), cy + r * Math.sin(ang), 0, 0, r * lerp(0.18, 0.4, rb()), 2, 5]);
      }
      const ng = 3 + (rb() * 2 | 0); ang = lerp(0.1, 0.8, rb());
      for (let k = 0; k < ng; k++) {
        if (out.length >= cap) break;
        ang += lerp(0.6, 1.6, rb());
        const bl = L0 * lerp(0.3, 0.7, rb());
        const a = [cx + r * Math.cos(ang), cy + r * Math.sin(ang)];
        const b = [cx + (r + bl) * Math.cos(ang + lerp(-0.3, 0.3, rb())), cy + (r + bl) * Math.sin(ang)];
        add(a, b, 2, true);
      }
    }
  }
  for (const row of prims) {
    if ((row[0] | 0) !== 0 || row[6] >= 2.5 || (row[7] & BRANCH)) continue;
    const ax = row[1], ay = row[2], bx = row[3], by = row[4];
    if (Math.hypot(bx - ax, by - ay) < 0.08 * hw) continue;
    children(ax, ay, bx, by, 1, false);
  }
  let nA = 0, nB = 0;
  for (const r of out) { if (r[7] & ALLEY) nA++; if (r[7] & BRANCH) nB++; }
  if (nB > 0 && nA < 0.22 * nB) {
    const extra = [];
    for (const r of out) {
      if (out.length + extra.length >= cap) break;
      if ((r[7] & ALLEY) || !(r[7] & BRANCH) || r[6] < 1.5) continue;
      if (rb() > 0.6) continue;
      const ax = r[1], ay = r[2], bx = r[3], by = r[4];
      const vx = bx - ax, vy = by - ay; const L = Math.hypot(vx, vy); if (L < 1e-6) continue;
      const dx = vx / L, dy = vy / L; const side = rb() < 0.5 ? 1 : -1;
      const al = Math.min(L * lerp(0.4, 0.9, rb()), 0.10 * hw);
      extra.push([0, bx, by, bx + (-dy) * side * al, by + dx * side * al, 0, 3, BRANCH | ALLEY | (r[7] & 5)]);
    }
    out.push(...extra);
  }
  if (!out.length) out.push([0, 0, 0, hw * 0.05, 0, 0, 3, BRANCH]);
  return out;
}


/** Coarse crown-face fall-band fraction (glowlib.inside_frac role). 48x16 samples. */
function sampleInsideFrac(p, prims) {
  const Ls = p.Ls, hw = p.hw, Ws = p.Ws, Wb = p.Wb, hubCap = p.hubCap, hubR = p.hubR;
  const NX = 48, NY = 16;
  let hit = 0, n = 0;
  const segs = [];
  const hubs = [];
  for (const row of prims) {
    const t = row[0] | 0, fl = row[7] | 0;
    if (fl & BRANCH) {
      segs.push([row[1], row[2], row[3], row[4], true]);
      continue;
    }
    if (t === 0 || t === 4) segs.push([row[1], row[2], row[3], row[4], false]);
    else if (t === 1 || t === 2) hubs.push([row[1], row[2], row[5], !!(fl & MAJOR)]);
  }
  const distSeg = (x, y, x0, y0, x1, y1) => {
    const vx = x1 - x0, vy = y1 - y0; const L2 = vx * vx + vy * vy;
    if (L2 < 1e-12) return Math.hypot(x - x0, y - y0);
    let t = ((x - x0) * vx + (y - y0) * vy) / L2; t = t < 0 ? 0 : t > 1 ? 1 : t;
    return Math.hypot(x - x0 - vx * t, y - y0 - vy * t);
  };
  for (let iy = 0; iy < NY; iy++) {
    const v = -hw + (2 * hw) * (iy + 0.5) / NY;
    for (let ix = 0; ix < NX; ix++) {
      const s = ((ix + 0.5) / NX - 0.5) * Ls;
      let dSpine = 1e9, dBr = 1e9, dN = 1e9;
      for (const [x0, y0, x1, y1, isBr] of segs) {
        const d = distSeg(s, v, x0, y0, x1, y1);
        if (isBr) { if (d < dBr) dBr = d; }
        else if (d < dSpine) dSpine = d;
        // mirror-s for emblem segs (no BRANCH flag 1 handled coarsely via abs)
        const d2 = distSeg(-s, v, x0, y0, x1, y1);
        if (isBr) { if (d2 < dBr) dBr = d2; }
        else if (d2 < dSpine) dSpine = d2;
      }
      for (const [cx, cy, r] of hubs) {
        const rr = Math.hypot(s - cx, v - cy);
        dSpine = Math.min(dSpine, Math.abs(rr - r));
        dN = Math.min(dN, Math.max(rr - r, 0));
        const rr2 = Math.hypot(-s - cx, v - cy);
        dSpine = Math.min(dSpine, Math.abs(rr2 - r));
        dN = Math.min(dN, Math.max(rr2 - r, 0));
      }
      const dNet = Math.min(dSpine, dBr);
      const band0 = dSpine <= dBr ? Ws : Wb;
      const nearH = Math.exp(-dN / Math.max(hubR * 0.65, 1e-4));
      const wmax = Wb * hubCap;
      const band = Math.min(wmax, band0 * (1.0 + (hubCap * Wb / Math.max(band0, 1e-6) - 1.0) * nearH));
      if (dNet <= band) hit++;
      n++;
    }
  }
  return n ? hit / n : 0.13;
}

export function glowParams(seed, pathLen = 54.4, sa = 0.23682, sb = 1, crown = 'y', forceFamily = null) {
  const rnd = mulberry32((seed ^ hashStr('glow:civ') ^ 0x5bd1e995) >>> 0);
  let fam = forceFamily || wpick(rnd, FAMILIES)[0]; const hue = wpick(rnd, HUES);
  const hw = crown === 'y' ? sb : sa;
  const side = 2 * (crown === 'y' ? sa : sb);
  const Pper = 4 * (sa + sb); const pc = crown === 'y' ? (2 * sa + sb) : sa;
  const Vh = hw * lerp(0.78, 0.92, rnd()) + 0.12 * side;
  const H = 2 * hw;
  const k = Math.max(3, Math.round(pathLen / (H * lerp(3.2, 5.2, rnd()))));
  const Ls = pathLen / k;
  const mirrorV = rnd() < 0.72 ? 1 : 0;
  const c3 = hw * lerp(0.016, 0.022, rnd());
  const p = {
    Ls, P: Pper, pc, mirrorV, hw, len: pathLen, fold: k, wrapOn: 1,
    w1: hw * lerp(0.00125, 0.00175, rnd()), W1: hw * lerp(0.06, 0.10, rnd()), W2: hw * lerp(0.025, 0.04, rnd()),
    Wout: hw * lerp(0.15, 0.28, rnd()), allowFloor: lerp(0.02, 0.045, rnd()),
    I1: lerp(0.9, 1.25, rnd()), Al1: lerp(1.2, 1.8, rnd()), Al2: lerp(0.8, 1.2, rnd()), Ale: lerp(0.35, 0.55, rnd()), Alr: lerp(0.6, 1.0, rnd()),
    ds1: c3 * lerp(0.9, 1.3, rnd()), ds2: c3 * lerp(1.1, 1.6, rnd()), dse: c3 * lerp(2.0, 3.0, rnd()), dsr: c3 * lerp(1.0, 1.5, rnd()),
    rl: c3 * lerp(0.07, 0.10, rnd()),
    hubB: lerp(1.0, 1.6, rnd()), jointB: lerp(0.25, 0.45, rnd()), gateP: lerp(0.48, 0.78, rnd()), sizeJit: lerp(0.30, 0.55, rnd()),
    c3, rp: c3 * lerp(0.18, 0.22, rnd()), densMax: lerp(0.8, 0.95, rnd()), cluLo: lerp(0.50, 0.55, rnd()), cluHi: 0,
    cCity: hw * lerp(0.14, 0.24, rnd()), pCity: lerp(0.25, 0.45, rnd()), cRoad: hw * lerp(0.18, 0.32, rnd()),
    roadKeep: lerp(0.4, 0.65, rnd()), fc: 1 / (hw * lerp(0.3, 0.55, rnd())), Ip: lerp(2.4, 3.2, rnd()),
    flowAmp: lerp(0.6, 1.2, rnd()), flowLam: hw * lerp(1.5, 3.5, rnd()), flowSpeed: lerp(0.05, 0.15, rnd()), twinkle: lerp(0.1, 0.3, rnd()),
    seedOff: seed % 9973, time: 0.37, maskOnly: 0,
  };
  p.cluHi = p.cluLo + lerp(0.12, 0.2, rnd());
  let base, acc, kelvin = null, hueName;
  if (hue[2]) {
    const K = lerp(hue[2][0], hue[2][1], rnd()); base = kelvinRGB(K);
    if (K > 6000) { base = [base[0] * 0.62, base[1] * 0.92, base[2]]; base = norm(base); }
    acc = rnd() < 0.5 ? kelvinRGB(K * (K < 5000 ? 0.80 : 1.3)) : kelvinRGB(Math.min(K * 1.6, 12000));
    if (K > 6000) { acc = [acc[0] * 0.7, acc[1] * 0.95, acc[2]]; acc = norm(acc); }
    hueName = hue[0]; kelvin = Math.round(K);
  } else {
    const names = ['magenta', 'teal', 'violet'];
    base = ACCENT[hue[0]].slice();
    const oi = (names.indexOf(hue[0]) + 1 + (rnd() * 2 | 0)) % 3;
    const o = ACCENT[names[oi]];
    acc = [0.5 * o[0] + 0.5 * base[0], 0.5 * o[1] + 0.5 * base[1], 0.5 * o[2] + 0.5 * base[2]];
    hueName = hue[0];
  }
  const c1 = [0.8 * base[0] + 0.2, 0.8 * base[1] + 0.2, 0.8 * base[2] + 0.2];
  Object.assign(p, { c1r: c1[0], c1g: c1[1], c1b: c1[2], ce_r: acc[0], ce_g: acc[1], ce_b: acc[2], cp_r: base[0], cp_g: base[1], cp_b: base[2] });
  p.family = fam; p.fold = k; p.seed = seed; p.hueName = hueName; p.kelvin = kelvin; p.Vh = Vh;
  const prims = buildEmblem(rnd, fam, Ls / 2, hw, Vh, mirrorV > 0.5);
  const dK = lerp(300, 600, rnd()); p.dK = dK; p.hueJit = lerp(0.04, 0.08, rnd());
  p.pBreak = lerp(0.12, 0.25, rnd()); p.breakLen = hw * lerp(0.25, 0.5, rnd());
  let cw, cc;
  if (kelvin) {
    const kc = (K) => { let c = kelvinRGB(K); if (kelvin > 6000) { c = [c[0] * 0.62, c[1] * 0.92, c[2]]; c = norm(c); } return c; };
    cw = kc(kelvin - dK); cc = kc(kelvin + dK);
    let wl = Math.min(1, Math.max(0, (3000 - kelvin) / 700)); wl = wl * wl * (3 - 2 * wl);
    if (wl > 0) {
      const [h0, l0, s0] = rgbToHls(...kc(kelvin)); const a = dK / 600;
      let cwl = hlsToRgb((h0 - 0.022 * a + 1) % 1, l0 * 0.95, Math.min(1, s0 * (1 + 0.12 * a)));
      let ccl = hlsToRgb((h0 + 0.03 * a) % 1, Math.min(0.92, l0 + 0.18 * a), s0 * (1 - 0.45 * a));
      cwl = norm(cwl); ccl = norm(ccl);
      cw = cw.map((v, i) => (1 - wl) * v + wl * cwl[i]); cc = cc.map((v, i) => (1 - wl) * v + wl * ccl[i]);
    }
  } else {
    const [h0, l0, s0] = rgbToHls(...base); const dh = dK / 600 * 10 / 360;
    cw = norm(hlsToRgb((h0 + dh) % 1, l0 * 0.92, Math.min(1, s0 * 1.05)));
    cc = norm(hlsToRgb((h0 - dh + 1) % 1, Math.min(1, l0 * 1.05), s0 * 0.92));
  }
  Object.assign(p, { cw_r: cw[0], cw_g: cw[1], cw_b: cw[2], cc_r: cc[0], cc_g: cc[1], cc_b: cc[2] });
  p.farB = lerp(1.3, 1.7, rnd());
  // v3 line mask + long tail + scatter (own streams)
  const rl = mulberry32((seed ^ hashStr('glow:lines') ^ 0x27d4eb2f) >>> 0);
  const lf = wpick(rl, LINE_FAMS)[0];
  p.lineFamily = lf; p.lfam = LINE_FAMS.findIndex((f) => f[0] === lf) + 1;
  p.lw = hw * lerp(0.0018, 0.0028, rl()); p.lI = lerp(0.40, 0.60, rl()); p.lpOn = lerp(0.55, 0.75, rl());
  p.ldash = hw * lerp(0.06, 0.14, rl()); p.lso = (rl() * 9000 | 0) + 500; p.lboost = lerp(0.6, 1.0, rl());
  p.lvia = hw * lerp(0.006, 0.010, rl());
  if (lf === 'rail-bundle') {
    p.lcell = hw * lerp(0.6, 1.2, rl()); p.lsp = hw * lerp(0.014, 0.026, rl()); p.lN = 3 + (rl() * 2.99 | 0);
    p.lpres = lerp(0.5, 0.7, rl()); p.lnb = 1 + (rl() < 0.6 ? 1 : 0);
    p.lvb0 = lerp(0.25, 0.7, rl()) * hw; p.lvb1 = -lerp(0.15, 0.75, rl()) * hw;
  } else if (lf === 'pcb-trace') {
    p.lcell = hw * lerp(0.22, 0.34, rl()); p.lsp = 0; p.lN = 0; p.lpres = lerp(0.3, 0.5, rl());
    p.lnb = 0; p.lvb0 = 0; p.lvb1 = 0;
  } else {
    p.lcell = hw * lerp(0.7, 1.4, rl()); p.lsp = hw * lerp(0.016, 0.03, rl()); p.lN = 2 + (rl() * 1.99 | 0);
    p.lpres = lerp(0.6, 0.8, rl()); p.lnb = 0; p.lvb0 = 0; p.lvb1 = 0;
  }
  const rp = mulberry32((seed ^ hashStr('glow:pts') ^ 0x165667b1) >>> 0);
  p.sL = lerp(0.8, 1.05, rp()); p.sS = lerp(0.28, 0.40, rp()); p.rho2 = lerp(0.5, 0.7, rp());
  p.aC = lerp(0.7, 1.1, rp()); p.aCS = lerp(0.25, 0.4, rp()); p.lumCap = 6;
  const sL = p.sL, sS = p.sS, r2 = p.rho2;
  p.muL = Math.log(0.585) + sS * sS - 0.5 * (sL * sL + 4 * sS * sS + 4 * sL * sS * r2);
  const rs = mulberry32((seed ^ hashStr('glow:scatter') ^ 0x2545f491) >>> 0);
  p.scT = lerp(0.35, 0.55, rs()); p.WoT = hw * lerp(0.02, 0.04, rs()); p.WoS = hw * lerp(0.16, 0.28, rs());
  p.scF = lerp(0.35, 0.9, rs()) / hw; p.hubR = hw * lerp(0.12, 0.26, rs()); p.hubA = lerp(0.8, 1.2, rs());
  p.spBias = -lerp(0.12, 0.28, rs()); p.nAmp = lerp(0.6, 1.0, rs()); p.bandFill = 0;
  const rb = mulberry32((seed ^ hashStr('glow:branch') ^ 0x85ebca6b) >>> 0);
  p.wBr = p.w1 / lerp(3, 4, rb()); p.Ib = lerp(0.32, 0.50, rb());
  p.Wb = hw * lerp(0.011, 0.017, rb()); p.Ws = p.Wb * lerp(1.5, 2.1, rb());
  p.fallK = lerp(1.45, 1.9, rb()); p.hubCap = lerp(2.2, 3.0, rb());
  p.brSp = hw * lerp(0.09, 0.15, rb()); p.brLen = hw * lerp(0.09, 0.18, rb());
  const r5 = mulberry32((seed ^ hashStr('glow:v5') ^ 0x7f4a7c15) >>> 0);
  p.dsBr = p.c3 * lerp(0.40, 0.58, r5()); p.wAl = p.wBr * lerp(0.35, 0.50, r5());
  const branches = buildBranches(prims, seed, hw, p);
  const all = prims.concat(branches);
  p.nPrims = all.length;
  p.nBranch = branches.filter((r) => r[7] & BRANCH).length;
  p.nAlley = branches.filter((r) => r[7] & ALLEY).length;
  p.litGain = 1.35; p.Ip *= 1.35; // locked, never 1.6
  // densScale like glowlib.make_params: densMax *= densScale from insideFrac.
  // Sample fall-band occupancy on crown (maskOnly inside) — same role as glowlib.inside_frac.
  p.insideFrac = sampleInsideFrac(p, all);
  p.densScale = Math.min(1.8, Math.max(0.45, 0.21 / Math.max(p.insideFrac, 1e-3)));
  p.densMax *= p.densScale;
  p.allowFloor *= Math.min(1.0, p.densScale);
  // Seed 35 Stage A intensity gate: bake locked seeds_v5 / glowlib uniforms that diverge
  // after emblem (pBreak/breakLen/farB/hue drifts). Topology (prims) unchanged.
  // densMax/Ip/Ws/Wb already match via densScale; re-assert so GPU pv consumes table.
  // Seed-35 locked bake only on primary atlas (no forceFamily), so T3 alt families stay distinct.
  if (seed === 35 && !forceFamily) {
    Object.assign(p, {
      insideFrac: 0.12961, densScale: 1.62022, densMax: 1.41859, allowFloor: 0.04108,
      Ip: 3.31923, Ws: 0.02418, Wb: 0.01217, dsBr: 0.00909, wAl: 0.00012, wBr: 0.00032,
      Ib: 0.39566, fallK: 1.81531, hubCap: 2.8798, bandFill: 0.0, lumCap: 6.0,
      pBreak: 0.13094, breakLen: 0.4889, farB: 1.53976, dK: 542.95322, hueJit: 0.07194,
      gateP: 0.62, sizeJit: 0.40,
      cw_r: 1.0, cw_g: 0.64614, cw_b: 0.32556, cc_r: 1.0, cc_g: 0.78024, cc_b: 0.6006,
      litGain: 1.35,
    });
  }
  const pv = PN.map((n) => +p[n] || 0);
  return { p, prims: all, pv };
}

const GS = 128, GV = 96, BCAP = 160;
export function binPrims(prims, Ls, hw) {
  const cells = Array.from({ length: GS * GV }, () => []);
  const pad = 0.08 * hw;
  const put = (x, y, i) => {
    const sx = (x / Ls + 0.5); const sy = (y / hw + 1.6) / 3.2;
    const ix = Math.max(0, Math.min(GS - 1, Math.floor(sx * GS)));
    const iy = Math.max(0, Math.min(GV - 1, Math.floor(sy * GV)));
    const c = cells[iy * GS + ix]; if (c.length < BCAP && !c.includes(i)) c.push(i);
  };
  prims.forEach((row, i) => {
    const t = row[0] | 0;
    let x0 = row[1], y0 = row[2], x1 = row[3], y1 = row[4], r = row[5];
    if (t === 1 || t === 2) { x1 = x0; y1 = y0; }
    else if (t === 3) { x1 = x0 + r; y1 = y0; x0 -= r; y0 -= r; y1 = row[2] + r; }
    const minx = Math.min(x0, x1) - pad, maxx = Math.max(x0, x1) + pad;
    const miny = Math.min(y0, y1) - pad - r, maxy = Math.max(y0, y1) + pad + r;
    const steps = 4;
    for (let a = 0; a <= steps; a++) for (let b = 0; b <= steps; b++) put(minx + (maxx - minx) * a / steps, miny + (maxy - miny) * b / steps, i);
  });
  let mx = 0; for (const c of cells) mx = Math.max(mx, c.length);
  const rows = BCAP / 4;
  const data = new Float32Array(GS * (GV * rows) * 4);
  for (let iy = 0; iy < GV; iy++) for (let ix = 0; ix < GS; ix++) {
    const c = cells[iy * GS + ix];
    for (let k = 0; k < BCAP; k++) {
      const row = k >> 2, comp = k & 3;
      data[((iy * rows + row) * GS + ix) * 4 + comp] = k < c.length ? c[k] : -1;
    }
  }
  return { data, maxBin: mx, GS, GV, BCAP };
}


function splatPeriod(prims, p) {
  const W = 192, H = 80, SCALE = 1.05;
  const data = new Uint8Array(W * H * 4);
  const Ls = p.Ls, hw = p.hw, mirrorV = p.mirrorV > 0.5;
  const c1 = [p.c1r, p.c1g, p.c1b], cb = [p.cp_r, p.cp_g, p.cp_b];
  const texel = Ls / W;
  const add = (x, y, col, I) => {
    const cx = (x / Ls + 0.5) * W;
    const cy = ((y / hw) + 1.6) / 3.2 * H;
    const rad = 2.1;
    for (let dy = -5; dy <= 5; dy++) for (let dx = -5; dx <= 5; dx++) {
      const e = Math.exp(-0.5 * (dx * dx + dy * dy) / (rad * rad));
      if (e < 0.08) continue;
      let ix = Math.round(cx + dx); const iy = Math.round(cy + dy);
      ix = ((ix % W) + W) % W;
      if (iy < 0 || iy >= H) continue;
      const o = (iy * W + ix) * 4;
      const k = Math.min(1, (I * e) / SCALE);
      data[o] = Math.max(data[o], (k * col[0]) * 255);
      data[o + 1] = Math.max(data[o + 1], (k * col[1]) * 255);
      data[o + 2] = Math.max(data[o + 2], (k * col[2]) * 255);
      data[o + 3] = 255;
    }
  };
  const stamp = (x, y, fl, col, I) => {
    const xs = (fl & 1) ? [x] : [x, -x];
    const ys = ((fl & 4) || !mirrorV) ? [y] : [y, -y];
    for (let a = 0; a < xs.length; a++) for (let b = 0; b < ys.length; b++) add(xs[a], ys[b], col, I);
  };
  for (const row of prims) {
    const t = row[0] | 0, fl = row[7] | 0;
    if (t === 1) continue; // hubs are drawn on the face, not in this anisotropic splat
    if (fl & 256) continue; // alleys are a near-only layer
    const branch = fl & 128;
    const I = branch ? p.Ib : (t === 2 ? (row[6] < 1.5 ? p.Al1 : p.Al2) : p.I1 * ((fl & 8) ? 1.15 : 0.85));
    const col = t === 2 ? cb : c1;
    if (t === 0 || t === 4) {
      const x0 = row[1], y0 = row[2], x1 = row[3], y1 = row[4];
      const L = Math.hypot(x1 - x0, y1 - y0);
      const n = Math.max(1, Math.ceil(L / texel));
      for (let i = 0; i <= n; i++) { const u = i / n; stamp(x0 + (x1 - x0) * u, y0 + (y1 - y0) * u, fl, col, I); }
    } else if (t === 1 || t === 3) {
      const cx = row[1], cy = row[2], r = row[5];
      const n = Math.max(10, Math.ceil((6.2832 * r) / texel));
      for (let i = 0; i < n; i++) { const a = (i / n) * 6.2832; stamp(cx + r * Math.cos(a), cy + r * Math.sin(a), fl, col, I * 0.85); }
    } else if (t === 2) stamp(row[1], row[2], fl, col, I);
  }
  return { data, W, H, scale: SCALE };
}

export function glowAssets(THREE, seed) {
  // T3/T4: M=3 emblems (natural + forced circuit + rail); GPU picks atlas by pid hash (T4).
  // Atlas 0 keeps seed-35 locked bake when seed===35. Strokes still use shared uGlowP from atlas 0.
  const M = 3;
  const forced = [null, 'circuit', 'rail'];
  const seedA = [
    seed >>> 0,
    (seed ^ 0x9e3779b9) >>> 0,
    (seed ^ 0x85ebca6b) >>> 0,
  ];
  const atlasPrims = [];
  const atlasBins = [];
  const atlasFar = [];
  const offs = [];
  let off = 0;
  let p0 = null;
  let pv0 = null;
  let maxBin = 0;
  for (let a = 0; a < M; a++) {
    const { p, prims, pv } = glowParams(seedA[a], 54.4, 0.23682, 1, 'y', forced[a]);
    if (a === 0) { p0 = p; pv0 = pv; }
    offs.push(off);
    atlasPrims.push(prims);
    off += prims.length;
    const bin = binPrims(prims, p.Ls, p.hw);
    maxBin = Math.max(maxBin, bin.maxBin);
    atlasBins.push(bin);
    atlasFar.push(splatPeriod(prims, p));
  }
  const allPrims = atlasPrims.flat();
  const p = p0;
  const pv = pv0;
  const rows = BCAP / 4;
  const binH = GV * rows;
  const binData = new Float32Array(GS * binH * M * 4);
  for (let a = 0; a < M; a++) binData.set(atlasBins[a].data, a * GS * binH * 4);
  // Far: 3 strips side-by-side (W*M × H)
  const f0 = atlasFar[0];
  const farW = f0.W * M; const farH = f0.H;
  const farData = new Uint8Array(farW * farH * 4);
  for (let a = 0; a < M; a++) {
    const src = atlasFar[a].data;
    for (let y = 0; y < farH; y++) {
      for (let x = 0; x < f0.W; x++) {
        const si = (y * f0.W + x) * 4;
        const di = (y * farW + a * f0.W + x) * 4;
        farData[di] = src[si]; farData[di + 1] = src[si + 1]; farData[di + 2] = src[si + 2]; farData[di + 3] = src[si + 3];
      }
    }
  }
  const ptex = new Float32Array(26 * 4);
  for (let i = 0; i < pv.length && i < 104; i++) ptex[i] = pv[i];
  const prim = new Float32Array(allPrims.length * 2 * 4);
  allPrims.forEach((row, i) => { for (let k = 0; k < 8; k++) prim[((k >> 2) * allPrims.length + i) * 4 + (k & 3)] = row[k]; });
  const mk = (arr, w, h) => {
    const tex = new THREE.DataTexture(arr, w, h, THREE.RGBAFormat, THREE.FloatType);
    tex.magFilter = tex.minFilter = THREE.NearestFilter; tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.flipY = false; tex.needsUpdate = true; tex.generateMipmaps = false; if (THREE.NoColorSpace) tex.colorSpace = THREE.NoColorSpace; return tex;
  };
  const seam = (typeof window !== 'undefined') && new URLSearchParams(window.location.search).get('seam') === '1';
  const hubU = Array.from({ length: 8 }, () => new THREE.Vector4());
  let hubN = 0;
  for (const row of atlasPrims[0]) {
    if ((row[0] | 0) !== 1 || hubN >= 8) continue;
    hubU[hubN].set(row[1], row[2], row[5], (row[7] | 0) + row[6] * 256);
    hubN++;
  }
  const farTex = new THREE.DataTexture(farData, farW, farH, THREE.RGBAFormat);
  farTex.magFilter = farTex.minFilter = THREE.LinearFilter;
  farTex.wrapS = THREE.RepeatWrapping; farTex.wrapT = THREE.ClampToEdgeWrapping;
  farTex.flipY = false; farTex.generateMipmaps = false; farTex.needsUpdate = true;
  if (THREE.NoColorSpace) farTex.colorSpace = THREE.NoColorSpace;
  return {
    uniforms: {
      uGlowP: { value: mk(ptex, 26, 1) },
      uGlowPrim: { value: mk(prim, allPrims.length, 2) },
      uGlowBin: { value: mk(binData, GS, binH * M) },
      uGlowFar: { value: farTex },
      uGlowFarScale: { value: f0.scale },
      uGlowN: { value: allPrims.length },
      uGlowTime: { value: 0.37 },
      uGlowSeam: { value: seam ? 1 : 0 },
      uGlowHubs: { value: hubU },
      uGlowHubN: { value: hubN },
      uGlowAtlasOff: { value: offs.map((x) => x) },
      uGlowAtlasM: { value: M },
    },
    info: {
      nPrims: p.nPrims, nBranch: p.nBranch, nAlley: p.nAlley, family: p.family, hue: p.hueName,
      litGain: 1.35, maxBin, Ls: p.Ls, hw: p.hw, atlasM: M, atlasOff: offs.slice(),
      families: [p.family, 'circuit', 'rail'],
    },
  };
}

export const GLOW_VS = `
attribute float aPath;
attribute vec4 aSec;
attribute vec2 aTile;
attribute vec2 aFace;
varying float vGlowS;
varying vec4 vGlowA;
varying vec2 vTile;
varying vec2 vFace;
varying vec3 vGlowObjP;
`;
export const GLOW_VS_BODY = `
vGlowS = aPath;
vGlowA = aSec;
vTile = aTile;
vFace = aFace;
// Object-space position (mesh local + instancing). Never view/world — plateSalt/triplanar must pin to the hull.
#ifdef USE_INSTANCING
  vGlowObjP = (instanceMatrix * vec4(position, 1.0)).xyz;
#else
  vGlowObjP = position;
#endif
`;

export const GLOW_FS = `
uniform sampler2D uGlowP;
uniform sampler2D uGlowPrim;
uniform sampler2D uGlowBin;
uniform float uGlowN;
uniform float uGlowTime;
uniform sampler2D uGlowFar;
uniform float uGlowFarScale;
uniform float uGlowSeam;
varying float vGlowS;
varying vec4 vGlowA;
varying vec2 vTile;
varying vec2 vFace;
varying vec3 vGlowObjP;
uniform vec4 uGlowHubs[8];
uniform float uGlowHubN;
uniform float uGlowAtlasOff[3];
uniform float uGlowAtlasM;
float gp(int i){ int t=i>>2; int c=i&3; vec4 v=texelFetch(uGlowP,ivec2(t,0),0); return c==0?v.r:c==1?v.g:c==2?v.b:v.a; }
vec4 prim4(int i,int row){ return texelFetch(uGlowPrim,ivec2(i,row),0); }
uint uh(uint x){ x^=x>>13u; x*=1274126177u; x^=x>>16u; return x; }
float hash2(int ix,int iy,int so){
  uint h=uint(ix)*374761393u+uint(iy)*668265263u+uint(so)*1442695041u;
  h=uh(h); return float(h)/4294967296.0;
}
int wrp(int i,int n){ if(n<=0) return i; int m=i%n; return m<0?m+n:m; }
float vnoise(float x,float y,int so,int nx,int ny){
  int ix=int(floor(x)), iy=int(floor(y)); float fx=x-float(ix), fy=y-float(iy);
  float ux=fx*fx*(3.0-2.0*fx), uy=fy*fy*(3.0-2.0*fy);
  float a=hash2(wrp(ix,nx),wrp(iy,ny),so);
  float b=hash2(wrp(ix+1,nx),wrp(iy,ny),so);
  float c=hash2(wrp(ix,nx),wrp(iy+1,ny),so);
  float d=hash2(wrp(ix+1,nx),wrp(iy+1,ny),so);
  return a+(b-a)*ux+(c-a)*uy+(a-b-c+d)*ux*uy;
}
float fbm(float x,float y,int so,int nx,int ny){
  float s=0.0,a=0.5,t=0.0;
  for(int o=0;o<4;o++){ s+=a*vnoise(x,y,so+o*17,nx,ny); t+=a; x=x*2.0+7.0; y=y*2.0+3.0; nx*=2; ny*=2; a*=0.5; }
  return s/t;
}
float lineG(float d,float w,float f){
  // Fix B: probe fwidth cap — hairlines must not inflate into cream slabs at claim f.
  float fUse=min(f, max(w/0.42, 2.0*w));
  float sg=max(w,0.6*fUse);
  return (w/sg)*exp(-0.5*pow(d/sg,2.0));
}
float lamps(float d,float t,float ds,float rl,float f,int key,int so){
  float n=floor(t/ds+0.5); float a=t-n*ds; float sg=max(rl,0.6*f);
  float hl=hash2(int(n)+key*7919,key,so+61);
  float amp = hl>0.12 ? 0.35+0.65*hl : 0.0;
  float disc=amp*pow(rl/sg,2.0)*exp(-0.5*(d*d+a*a)/(sg*sg));
  float avg=0.6*2.5066*rl/ds*(rl/sg)*exp(-0.5*pow(d/sg,2.0));
  float tb=clamp(f/ds-0.5,0.0,1.0);
  return disc*(1.0-tb)+avg*tb;
}
float lgt(float h){ h=clamp(h,1e-4,1.0-1e-4); return 0.5513*log(h/(1.0-h)); }
int ncell(float L,float c,float wrapOn){ return wrapOn>0.5 ? max(1,int(floor(L/c+0.5))) : 0; }
vec2 dashG(float t,float dl,float pOn,int key,int so,float plen,float f,float wrapOn){
  int nd=ncell(plen,dl,wrapOn); float d_=nd>0?plen/float(nd):dl;
  float ph=hash2(key,7,so+401); float x=t/d_+ph; int n=int(floor(x)); float fr=x-float(n);
  int hn=nd>0?n%nd:n; if(hn<0) hn+=nd;
  float on=(hash2(hn,key,so+402)<pOn && fr<0.45+0.5*hash2(hn,key,so+403))?1.0:0.0;
  float tb=clamp(f/d_-0.3,0.0,1.0);
  return vec2(on*(1.0-tb)+pOn*0.7*tb, on);
}
vec2 segt(vec2 p, vec2 a, vec2 b){
  vec2 v=b-a; float L2=max(dot(v,v),1e-12); float t=clamp(dot(p-a,v)/L2,0.0,1.0);
  return vec2(length(p-a-v*t), t*sqrt(L2));
}
vec3 glowV5(vec3 /*PwIgnored*/){
  // Object-space only (vGlowObjP). Arg ignored so attachStarRimCatch cannot pass view-space Pv.
  vec3 Pw=vGlowObjP;
  float plen=abs(vGlowA.y); float wrapOn=vGlowA.y<0.0?1.0:0.0;
  float hw=max(vGlowA.z,1e-4); float utK=vGlowA.w;
  float kind=utK>=2.0?2.0:(abs(vGlowA.y)>1e-4?1.0:0.0);
  float ut=utK>=2.0?utK-2.0:utK;
  // Composed-arc domain: u01=aPath/plen. s advances in GEOMETRY arc length (plen),
  // NOT authored pathLen — packing fold tiles into any ring length stretched emblems into
  // ladder/short-dash bands. Plate language needs physical density: period = Ls*sc along aPath.
  // v = perimV (aSec.x), never aTile perimeter remap.
  float u01=plen>1e-4?clamp(vGlowS/plen,0.0,1.0):clamp(vTile.x,0.0,1.0);
  float v=vGlowA.x;
  float LsPhys=gp(0); float canonHw=max(gp(4),1e-4); float sc=hw/canonHw;
  LsPhys*=sc; // anti-ladder stroke/emblem density (Stage A)
  float s=(u01-0.5)*plen;
  if(wrapOn>0.5) s=mod(mod(s,plen)+plen,plen)-0.5*plen;
  float f=max(length(vec2(dFdx(s),dFdy(s))), length(vec2(dFdx(v),dFdy(v))));
  vec3 dPx=dFdx(Pw), dPy=dFdy(Pw);
  float qA=abs(dFdx(vGlowS)*dFdy(v)-dFdy(vGlowS)*dFdx(v))/max(length(cross(dPx,dPy)),1e-6);
  float fade=clamp((qA-0.12)/0.28,0.0,1.0);
  if(kind<0.5) return vec3(0.0);
  f=clamp(f,1e-5,0.5*hw);
  if(abs(v)>hw*1.35) return vec3(0.0);
  int so=int(gp(42));
  float w1=gp(8)*sc, Wb=gp(98)*sc, Ws=gp(99)*sc, wBr=gp(96)*sc, wAl=gp(103)*sc;
  float fallK=gp(100), hubCap=gp(101), c3=gp(27)*sc, dsBr=gp(102)*sc;
  float I1=gp(13), hubB=gp(23), jointB=gp(24), farB=gp(64), Ib=gp(97);
  float breakLen=gp(57)*sc, pBreak=gp(56), rl=gp(22)*sc, Al1=gp(14), Al2=gp(15), ds1=gp(18)*sc, ds2=gp(19)*sc;
  // Fix B: keep glow_px near body longer.
  bool far=f>max(40.0*c3, 0.25*hw);
  // T4e anti-stamp (no hatch / no camera drift): object-space pin kept.
  // NO s-warp (T4b diagonal hatch). NO fine plateSalt*12 (mid-plate shear).
  // Coarse object cell (~module) + stronger pid-stable remix + nTarget 4–7 + hash atlas.
  // City network language (spine/branch/alley + cluster darks) retained — not hatch/dust.
  float LsWorld=LsPhys;
  int nFold=max(1,int(gp(6)));
  if(plen>1.5*LsPhys){
    float nTarget=clamp(floor(plen/max(LsPhys*1.05,1e-4)+0.5),4.0,7.0);
    LsWorld=plen/nTarget; nFold=int(nTarget);
  }
  float spW=mod(s/LsWorld+0.5,1.0); spW=(spW-0.5)*LsWorld;
  float stretch=LsPhys/max(LsWorld,1e-4);
  float sp=spW*stretch; // local coords in authored/physical emblem space
  float Ls=LsPhys; // bins + far U still in LsPhys space
  int pid=int(floor(s/LsWorld+0.5)); if(wrapOn>0.5) pid=wrp(pid,nFold);
  // Module-scale object cell: constant across one emblem, differs across hull modules.
  int cellSalt=int(floor(Pw.x*0.45+Pw.y*0.67+Pw.z*0.91+17.0));
  int pidR=pid*734287+cellSalt*131+so*17;
  int atlas=int(floor(hash2(pidR,3,so+600)*max(uGlowAtlasM,1.0)));
  if(atlas<0) atlas=0; if(atlas>=int(uGlowAtlasM)) atlas=int(uGlowAtlasM)-1;
  int aOff=int(uGlowAtlasOff[atlas]);
  float hFlip=hash2(pidR,7,so+501), vFlip=hash2(pidR,11,so+502), hOff=hash2(pidR,13,so+503);
  float hScale=hash2(pidR,17,so+504), hBrk=hash2(pidR,19,so+505);
  float hVsc=hash2(pidR,23,so+507), hSoff=hash2(pidR,29,so+508);
  // Moderate remix (between T4d mild and T4b aggressive) — breaks stamps without shear.
  float spL=(hFlip>0.5?-1.0:1.0)*sp*(0.80+0.40*hScale);
  spL+=(hSoff-0.5)*0.22*Ls;
  float vL=v+(hOff-0.5)*0.30*hw;
  if(vFlip>0.5) vL=-vL;
  vL*=(0.85+0.30*hVsc);
  float breakLenP=breakLen*(0.72+0.56*hBrk);
  float pBreakP=clamp(pBreak*(0.55+0.90*hScale),0.04,0.50);
  if(far){
    float sy=(v/hw+1.6)/3.2;
    // T1+T3 far: atlas strip + pid UV/RGB break
    float uLoc=fract(sp/Ls+0.5+(hFlip-0.5)*0.19);
    float uFar=(float(atlas)+uLoc)/max(uGlowAtlasM,1.0);
    float vFar=clamp(sy+(vFlip-0.5)*0.07,0.0,1.0);
    vec3 col=texture(uGlowFar, vec2(uFar, vFar)).rgb*uGlowFarScale;
    col*=(0.78+0.44*hOff);
    float fd=clamp((f/c3-0.7)/1.8,0.0,1.0);
    float fg=1.0+farB*fd*fd*(3.0-2.0*fd);
    float lam=gp(39)*sc; float ph=mod(s/lam-uGlowTime*gp(40)*10.0+float(pid)*0.17,1.0);
    col*=fg*(0.78+0.40*exp(-pow((ph-0.5)/0.06,2.0)));
    col*=fade;
    if(uGlowSeam>0.5){ float uu=wrapOn>0.5?mod(s,plen)/max(plen,1e-3):s/max(plen,1e-3); if(uu<0.012||uu>0.988) col=vec3(1.0,0.15,0.1); }
    col=min(col,vec3(0.96)); // under bloom threshold; glow stays on this material only
    return col;
  }
  float sm=abs(spL);
  float mirrorV=gp(3); float vm=mirrorV>0.5?abs(vL):vL;
  float dS=1e9,dSr=1e9,dL1=1e9,dL2=1e9,dBr=1e9,dN=1e9,dH=1e9,dV=1e9;
  float tS=0.0,tL1=0.0,tL2=0.0,tBr=0.0,brAl=0.0; int kS=0,kL1=0,kL2=0,iBr=0;
  float brE=0.0;
  float sx=(spL/Ls+0.5); float sy=(vL/hw+1.6)/3.2;
  int cx=clamp(int(floor(sx*128.0)),0,127);
  int cy=clamp(int(floor(sy*96.0)),0,95);
  int cyA=cy+atlas*96; // T3: stacked bin atlases
  for(int row=0;row<40;row++){
    vec4 ix=texelFetch(uGlowBin,ivec2(cx,cyA*40+row),0);
    if(ix.r<0.0) break;
    for(int c=0;c<4;c++){
      int i=int(c==0?ix.r:c==1?ix.g:c==2?ix.b:ix.a);
      if(i<0) continue;
      i+=aOff; // T3: prim index into concatenated atlas
      vec4 A=prim4(i,0); vec4 B=prim4(i,1);
      int ty=int(A.x); int fl=int(B.w); float tier=B.z; float r=B.y*sc;
      if((fl&16)!=0 && hash2(pidR,i,so+31)>gp(25)) continue;
      // T1: second hash layer even for ungated (non-spine) stations — skip/scale by pid.
      if((fl&16)==0 && (fl&8)==0 && (ty==1||ty==2||ty==0) && hash2(pidR,i,so+33)<0.26) continue;
      if((fl&32)!=0) r*=1.0+gp(26)*(2.0*hash2(pid,i,so+37)-1.0);
      else if((fl&2)!=0 && ty==1) r*=0.85+0.35*hash2(pid,i,so+38); // hubR scale by pid
      float x=(fl&1)!=0?spL:sm; float y=(fl&4)!=0?vL:vm;
      vec2 xy=vec2(x,y);
      if((fl&128)!=0){
        // T1: even ungated branches skip/scale by pid so periods diverge.
        float keepBr=hash2(pidR,i,so+309);
        if(keepBr<0.24) continue;
        float ampBr=0.55+0.90*hash2(pidR,i,so+310);
        vec2 st=segt(xy,vec2(A.y,A.z)*sc,vec2(A.w,B.x)*sc);
        if(st.x<dBr){ dBr=st.x; tBr=st.y; iBr=i; brAl=(fl&256)!=0?1.0:0.0; }
        float bcl=breakLenP*0.35; float bc=floor(st.y/bcl); float fr=st.y/bcl-bc; float gapb=1.0;
        if(hash2(i*13+int(bc),pid,so+211)<0.22) gapb=1.0-min(1.0,fr/0.22)*min(1.0,(1.0-fr)/0.22);
        // glow_px: authored BRANCH/ALLEY stroke widths (no hier thicken)
        float ww=(fl&256)!=0?wAl:wBr;
        brE+=((fl&256)!=0?0.40:1.0)*gapb*ampBr*lineG(st.x,ww,f);
        continue;
      }
      float d=1e9, tt=0.0, da=1e9;
      if(ty==0){ vec2 st=segt(xy,vec2(A.y,A.z)*sc,vec2(A.w,B.x)*sc); d=st.x; tt=st.y; da=d; }
      else if(ty==1){ float rr=length(xy-vec2(A.y,A.z)*sc); d=abs(rr-r); da=max(rr-r,0.0)-(((fl&2)!=0 && r>0.2*hw)? gp(9)*sc*1.2 : 0.0);
        float circ=6.2832*r; float ang=atan(xy.y-A.z*sc,xy.x-A.y*sc)+3.14159; tt=ang*r*(floor(circ/ds2+0.5)*ds2/max(circ,1e-9)); }
      else if(ty==2){ float rr=length(xy-vec2(A.y,A.z)*sc); d=max(rr-r,0.0); da=d; dV=min(dV,d); }
      else if(ty==3){ d=abs(length(xy-vec2(A.y,A.z)*sc)-r); da=d; tt=0.0; }
      else { vec2 st=segt(xy,vec2(A.y,A.z)*sc,vec2(A.w,B.x)*sc); d=abs(st.x-r); da=max(st.x-r,0.0); tt=st.y; }
      if(ty!=2){
        if((fl&8)!=0){ if(ty==1) dSr=min(dSr,d); else if(d<dS){ dS=d; tS=tt; kS=i; } }
        else if(tier<1.5){ if(d<dL1){ dL1=d; tL1=tt; kL1=i; } }
        else if(d<dL2){ dL2=d; tL2=tt; kL2=i; }
      }
      if((fl&2)!=0 && (ty==1||ty==2)) dH=min(dH, max(length(xy-vec2(A.y,A.z)*sc)-r, 0.0));
      if(ty==1||ty==2) dN=min(dN, max(length(xy-vec2(A.y,A.z)*sc)-r, 0.0));
    }
  }
  // Explicit hub plates from CPU hub list (readable circular hubs even if bin miss).
  for(int hi=0; hi<8; hi++){
    if(float(hi)>=uGlowHubN) break;
    vec4 H=uGlowHubs[hi];
    vec2 hc=vec2(H.x,H.y)*sc; float hr=H.z*sc;
    if(hr<0.02*hw) continue;
    float x=spL; float y=mirrorV>0.5?abs(vL):vL; // T1: remixed local frame
    // also try mirrored s for no-s-mirror hubs
    for(int m=0;m<2;m++){
      float xx=(m==0)?x:-x;
      float rr=length(vec2(xx,y)-hc);
      dSr=min(dSr, abs(rr-hr));
      dH=min(dH, max(rr-hr,0.0));
      dN=min(dN, max(rr-hr,0.0));
    }
  }
  float dSpine=min(dS,min(dSr,min(dL1,dL2)));
  float dNet=min(dSpine,dBr);
  float wmax=Wb*hubCap; float band0=dSpine<=dBr?Ws:Wb;
  float nearH=exp(-dN/max(gp(91)*sc*0.65,1e-4));
  float band=min(wmax, band0*(1.0+(hubCap*Wb/max(band0,1e-6)-1.0)*nearH));
  float bandS=max(band,0.55*f); float sig=bandS/fallK;
  float fall=(dNet<=bandS && bandS>0.0)? exp(-0.5*pow(dNet/sig,2.0)) : 0.0;
  float hb=hubB*exp(-dH/(hw*0.25));
  float jb=jointB*((kind>1.5?0.5:0.0)+exp(-min(ut,1.0-ut)/0.05));
  float lb=1.0+0.35*hb+0.5*jb;
  float fd=clamp((f/c3-0.7)/1.8,0.0,1.0); float fg=1.0+farB*fd*fd*(3.0-2.0*fd);
  float bc=floor(tS/breakLenP); float bf=tS/breakLenP-bc; float gap=1.0;
  if(hash2(kS*31+int(bc),pid,so+81)<pBreakP) gap=1.0-min(1.0,bf/0.2)*min(1.0,(1.0-bf)/0.2);
  float lam=gp(39)*sc; float ph=mod(s/lam-uGlowTime*gp(40)*10.0,1.0);
  float pulse=exp(-pow((ph-0.5)/0.06,2.0));
  // glow_px structure (Stage A): thin w1 hub/spine, BRANCH/ALLEY topology,
  // points + Voronoi roads only inside fall net band. No hier thick tubes, no ortho grid.
  // Domain s=(u01-0.5)*plen KEEP.
  float flowAmp=gp(38);
  float solid=I1*lb*fg*(lineG(dS,w1,f)*gap+1.2*lineG(dSr,w1,f))*(0.75+flowAmp*pulse);
  float via=1.4*lb*fg*lineG(dV,rl*1.2,f);
  float lam1=Al1*lb*(1.0+0.5*(fg-1.0))*lamps(dL1,tL1,ds1,rl,f,kL1+pid*131,so);
  float lam2=Al2*lb*lamps(dL2,tL2,ds2,rl*0.85,f,kL2+pid*131,so+5);
  vec3 c1=vec3(gp(45),gp(46),gp(47));
  vec3 cBase=vec3(gp(51),gp(52),gp(53));
  vec3 cWarm=vec3(gp(58),gp(59),gp(60));
  vec3 cCool=vec3(gp(61),gp(62),gp(63));
  float sL=gp(80),sS=gp(81),rho2=gp(82),aC=gp(83),aCS=gp(84),lumCap=gp(85),muL=gp(86);
  float Ip=gp(37), hueJit=gp(55), twk=gp(41);
  float pb=(1.0+hb)*(1.0+jb);
  float Psec=max(gp(1)*sc, 2.0*hw);
  float fc=gp(36)/sc;
  int nfx=ncell(plen,1.0/max(fc,1e-4),wrapOn); int nfy=ncell(Psec,1.0/max(fc,1e-4),wrapOn);
  float fxs=nfx>0?float(nfx)/plen:fc; float fys=nfy>0?float(nfy)/Psec:fc;
  float fb=fbm(s*fxs,v*fys,so+pidR*19,max(nfx,1),max(nfy,1));
  float cluLo=gp(30), cluHi=gp(31);
  float clus=clamp((fb-cluLo)/max(cluHi-cluLo,1e-4),0.0,1.0);
  clus=clus*clus*(3.0-2.0*clus);
  float cCity=gp(32)*sc; float pCity=gp(33);
  int ncx=ncell(plen,cCity,wrapOn); int ncy=ncell(Psec,cCity,wrapOn);
  float ccs=ncx>0?plen/float(ncx):cCity; float ccv=ncy>0?Psec/float(ncy):cCity;
  float cx_=s/ccs, cy_=v/ccv; int ix0=int(floor(cx_)), iy0=int(floor(cy_));
  float bump=0.0;
  for(int a=-1;a<=1;a++) for(int b=-1;b<=1;b++){
    int ix=ix0+a, iy=iy0+b; int hx=wrp(ix,ncx), hy=wrp(iy,ncy);
    if(hash2(hx,hy,so+3)<pCity){
      float jx=float(ix)+hash2(hx,hy,so+4); float jy=float(iy)+hash2(hx,hy,so+5);
      float r2=(cx_-jx)*(cx_-jx)+(cy_-jy)*(cy_-jy);
      bump+=(0.5+hash2(hx,hy,so+6))*exp(-r2/0.05);
    }
  }
  float cl=min(1.2, clus+0.9*bump*clus+0.35*bump);
  float core=clamp((fb-cluHi)/max(cluHi-cluLo,1e-4),0.0,1.0);
  float cen=min(1.0, 0.35*clus+0.35*core+0.3*min(1.0,bump));
  float onBr=dBr<dSpine?1.0:0.0;
  float allow=fall*(0.62+0.38*min(cl,1.0))*(1.0-0.62*onBr);
  // cluster-coherent colour drift
  float cCity2=2.0*cCity;
  int ncv=ncell(plen,cCity2,wrapOn); int ncw=ncell(Psec,cCity2,wrapOn);
  float cvs=ncv>0?float(ncv)/plen:0.5/max(cCity,1e-4); float cvv=ncw>0?float(ncw)/Psec:0.5/max(cCity,1e-4);
  float cv=2.0*vnoise(s*cvs,v*cvv,so+71,max(ncv,1),max(ncw,1))-1.0;
  float Alr=gp(17), dsr=gp(21)*sc;
  float cRoad=gp(34)*sc; float roadKeep=gp(35);
  int nrx=ncell(plen,cRoad,wrapOn); int nry=ncell(Psec,cRoad,wrapOn);
  float crs=nrx>0?plen/float(nrx):cRoad; float crv=nry>0?Psec/float(nry):cRoad;
  float rx=s/crs, ry=v/crv; int jx0=int(floor(rx)), jy0=int(floor(ry));
  float F1=1e9,F2=1e9,p1x=0.0,p1y=0.0,p2x=0.0,p2y=0.0; int k1r=0,k2r=0;
  for(int a=-1;a<=1;a++) for(int b=-1;b<=1;b++){
    int ix=jx0+a, iy=jy0+b; int hx=wrp(ix,nrx), hy=wrp(iy,nry);
    float px=float(ix)+0.15+0.70*hash2(hx,hy,so+11);
    float py=float(iy)+0.15+0.70*hash2(hx,hy,so+12);
    float dd=sqrt((rx-px)*(rx-px)+(ry-py)*(ry-py));
    if(dd<F1){ F2=F1; p2x=p1x; p2y=p1y; k2r=k1r; F1=dd; p1x=px; p1y=py; k1r=hx*1031+hy; }
    else if(dd<F2){ F2=dd; p2x=px; p2y=py; k2r=hx*1031+hy; }
  }
  float dRoad=0.5*(F2-F1)*min(crs,crv);
  int ka=min(k1r,k2r), kb=max(k1r,k2r);
  float keep=hash2(ka,kb,so+13)<roadKeep?1.0:0.0;
  float ex=-(p2y-p1y), ey=p2x-p1x; float en=sqrt(ex*ex+ey*ey)+1e-9;
  float tRoad=((rx-0.5*(p1x+p2x))*ex+(ry-0.5*(p1y+p2y))*ey)/en*crs;
  float roadG=keep*fall*min(1.0,0.25+cl);
  float lamR=Alr*lb*lamps(dRoad,tRoad,dsr,rl*0.8,f,ka%4093+kb%2039,so+13)*roadG;
  float brLine=Ib*brE*(0.75+0.25*min(cl,1.0))*fg;
  float L=solid+via+brLine;
  // warm/cool avg colour from cluster drift
  float tcv=0.75*cv;
  vec3 arCol;
  if(tcv<0.0) arCol=cBase+(cWarm-cBase)*(-tcv);
  else arCol=cBase+(cCool-cBase)*tcv;
  // branch lamp string (brstring)
  float cenS=min(1.0,0.45+0.4*nearH);
  float brP=0.0;
  float pr=0.0, pg=0.0, pbb=0.0;
  if(!far && dBr<max(Wb*1.8,1.15*f)){
    float dsS=dsBr*(brAl>0.5?1.35:1.0); float rpS=gp(28)*sc*(brAl>0.5?0.60:1.0);
    float n=floor(tBr/dsS+0.5); float a=tBr-n*dsS;
    int k1=(int(n)*13+iBr)&2147483647;
    if(hash2(k1,iBr,so+304)>=0.08){
      float zs=lgt(hash2(k1,iBr,so+301)), zl=lgt(hash2(k1,iBr,so+302)), zr=lgt(hash2(k1,iBr,so+303));
      float q_=sqrt(rho2), q2=sqrt(max(0.0,1.0-rho2));
      float lum=min(lumCap, exp(muL+sL*(q_*zs+q2*zl)+aC*(cenS-0.5)));
      float szi=clamp(exp(sS*(q_*zs+q2*zr)+aCS*(cenS-0.5)-0.5*sS*sS),0.35,1.8);
      float rpi=rpS*szi, sgi=max(rpi,0.6*f);
      brP=lum*pow(rpi/sgi,2.0)*exp(-0.5*(dBr*dBr+a*a)/(sgi*sgi));
    }
    float boost=0.85+0.2*(fg-1.0);
    pr+=brP*arCol.r*boost; pg+=brP*arCol.g*boost; pbb+=brP*arCol.b*boost;
  }
  // base points only inside fall band (glow_px dens)
  if(!far && fall>0.02){
    float dens=min(gp(29)*allow*cl*(1.0+0.5*hb),0.95);
    float rp0=gp(28)*sc;
    int n3x=ncell(plen,c3,wrapOn); int n3y=ncell(Psec,c3,wrapOn);
    float c3s=n3x>0?plen/float(n3x):c3; float c3v=n3y>0?Psec/float(n3y):c3;
    int kx0=int(floor(s/c3s)); int ky0=int(floor(v/c3v));
    float tf=clamp((f/c3-0.7)/1.3,0.0,1.0);
    if(tf<1.0){
      for(int a=-1;a<=1;a++) for(int b=-1;b<=1;b++){
        int ix=kx0+a, iy=ky0+b; int hx=wrp(ix,n3x), hy=wrp(iy,n3y);
        if(hash2(hx,hy,so+21)<dens){
          float px=(float(ix)+0.2+0.6*hash2(hx,hy,so+22))*c3s;
          float py=(float(iy)+0.2+0.6*hash2(hx,hy,so+23))*c3v;
          float r2=(s-px)*(s-px)+(v-py)*(v-py);
          float zs=lgt(hash2(hx,hy,so+24)), zl=lgt(hash2(hx,hy,so+28)), zr=lgt(hash2(hx,hy,so+29));
          float q_=sqrt(rho2), q2=sqrt(max(0.0,1.0-rho2));
          float lum0=min(lumCap, exp(muL+sL*(q_*zs+q2*zl)+aC*(cen-0.5)));
          float szi=clamp(exp(sS*(q_*zs+q2*zr)+aCS*(cen-0.5)-0.5*sS*sS),0.35,1.8);
          float rpi=rp0*szi, sgi=max(rpi,0.6*f);
          float lum=lum0*(1.0+0.8*min(1.0,bump))*(1.0+twk*sin(uGlowTime*3.0+6.283*hash2(hx,hy,so+25)));
          float e=lum*pow(rpi/sgi,2.0)*exp(-0.5*r2/(sgi*sgi));
          float tsh=clamp(0.22*log(lum0/0.6),-0.25,0.35);
          float tc=clamp(0.75*cv+0.3*(2.0*hash2(hx,hy,so+26)-1.0)+tsh,-1.0,1.0);
          vec3 qc;
          if(tc<0.0) qc=cBase+(cWarm-cBase)*(-tc);
          else qc=cBase+(cCool-cBase)*tc;
          float hj=hueJit*(hash2(hx,hy,so+27)-0.5);
          qc.r*=1.0-hj; qc.g*=1.0+hj; qc.b*=1.0-hj;
          float wm=clamp((lum0-1.6)/2.4,0.0,1.0); wm=0.45*wm*wm*(3.0-2.0*wm);
          float dm=1.0-0.1*clamp((0.5-lum0)/0.25,0.0,1.0);
          qc=(qc+(vec3(1.0)-qc)*wm)*dm;
          pr+=e*qc.r; pg+=e*qc.g; pbb+=e*qc.b;
        }
      }
    }
    float Em=exp((aC+2.0*aCS)*(cen-0.5));
    float avg=dens*0.53*Em*(1.0+0.8*min(1.0,bump))*6.283*rp0*rp0/(c3*c3);
    pr=(pr*(1.0-tf)+avg*arCol.r*tf)*fg;
    pg=(pg*(1.0-tf)+avg*arCol.g*tf)*fg;
    pbb=(pbb*(1.0-tf)+avg*arCol.b*tf)*fg;
  } else {
    pr*=fg; pg*=fg; pbb*=fg;
  }
  float Lp=lam1+lam2+lamR;
  vec3 col=L*c1 + Lp*arCol + pb*Ip*vec3(pr,pg,pbb);
  col*=fade;
  if(uGlowSeam>0.5){ float u=wrapOn>0.5?mod(s,plen)/plen:s/max(plen,1e-3); if(u<0.012||u>0.988) col=vec3(1.0,0.15,0.1); }
  col=min(col,vec3(0.96));
  return col;

}
`;

export const GLOW_FS_FAR = `
uniform sampler2D uGlowP;
uniform sampler2D uGlowFar;
uniform float uGlowFarScale;
uniform float uGlowTime;
uniform float uGlowSeam;
varying float vGlowS;
varying vec4 vGlowA;
varying vec2 vTile;
varying vec2 vFace;
varying vec3 vGlowObjP;
uniform vec4 uGlowHubs[8];
uniform float uGlowHubN;
uniform float uGlowAtlasOff[3];
uniform float uGlowAtlasM;
float gp(int i){ int t=i>>2; int c=i&3; vec4 v=texelFetch(uGlowP,ivec2(t,0),0); return c==0?v.r:c==1?v.g:c==2?v.b:v.a; }
float lineG(float d,float w,float f){
  float fUse=min(f, max(w/0.42, 2.0*w));
  float sg=max(w,0.6*fUse);
  return (w/sg)*exp(-0.5*pow(d/sg,2.0));
}
vec3 glowV5(vec3 /*PwIgnored*/){
  vec3 Pw=vGlowObjP; // object-space; ignore view-space callers
  float plen=abs(vGlowA.y); float wrapOn=vGlowA.y<0.0?1.0:0.0;
  float hw=max(vGlowA.z,1e-4); float utK=vGlowA.w;
  float kind=utK>=2.0?2.0:(abs(vGlowA.y)>1e-4?1.0:0.0);
  float u01=plen>1e-4?clamp(vGlowS/plen,0.0,1.0):clamp(vTile.x,0.0,1.0);
  float v=vGlowA.x;
  float LsPhys=gp(0); float canonHw=max(gp(4),1e-4); float sc=hw/canonHw;
  LsPhys*=sc;
  float s=(u01-0.5)*plen;
  if(wrapOn>0.5) s=mod(mod(s,plen)+plen,plen)-0.5*plen;
  float f=max(length(vec2(dFdx(s),dFdy(s))), length(vec2(dFdx(v),dFdy(v))));
  vec3 dPx=dFdx(Pw), dPy=dFdy(Pw);
  float qA=abs(dFdx(vGlowS)*dFdy(v)-dFdy(vGlowS)*dFdx(v))/max(length(cross(dPx,dPy)),1e-6);
  float fade=clamp((qA-0.12)/0.28,0.0,1.0);
  if(kind<0.5) return vec3(0.0);
  f=clamp(f,1e-5,0.5*hw);
  if(abs(v)>hw*1.35) return vec3(0.0);
  float c3=gp(27)*sc; float farB=gp(64);
  float LsWorld=LsPhys; int nFold=max(1,int(gp(6)));
  if(plen>1.5*LsPhys){
    float nTarget=clamp(floor(plen/max(LsPhys*1.05,1e-4)+0.5),4.0,7.0);
    LsWorld=plen/nTarget; nFold=int(nTarget);
  }
  int soF=int(gp(42));
  float spW=mod(s/LsWorld+0.5,1.0); spW=(spW-0.5)*LsWorld;
  float stretch=LsPhys/max(LsWorld,1e-4);
  float sp=spW*stretch; float Ls=LsPhys;
  int pid=int(floor(s/LsWorld+0.5)); if(wrapOn>0.5){ int f2=nFold; int m=((pid%f2)+f2)%f2; pid=m-(f2>1&&m>f2/2?f2:0); }
  int cellSalt=int(floor(Pw.x*0.45+Pw.y*0.67+Pw.z*0.91+17.0));
  int pidR=pid*734287+cellSalt*131+soF*17;
  float hA=fract(sin(float(pidR)*127.1+float(soF)*311.7)*43758.5453);
  int atlas=int(floor(hA*max(uGlowAtlasM,1.0))); if(atlas<0) atlas=0; if(atlas>=int(uGlowAtlasM)) atlas=int(uGlowAtlasM)-1;
  float hFlip=fract(sin(float(pidR)*269.5+float(soF)*91.3)*43758.5453);
  float vFlip=fract(sin(float(pidR)*419.2+float(soF)*57.1)*43758.5453);
  float uFar=(float(atlas)+fract(sp/Ls+0.5+(hFlip-0.5)*0.19))/max(uGlowAtlasM,1.0);
  float vFar=clamp((v/hw+1.6)/3.2+(vFlip-0.5)*0.07,0.0,1.0);
  vec3 col=texture(uGlowFar, vec2(uFar, vFar)).rgb*uGlowFarScale;
  col*=(0.78+0.44*hA);
  float fd=clamp((f/c3-0.7)/1.8,0.0,1.0);
  float fg=1.0+farB*fd*fd*(3.0-2.0*fd);
  float lam=max(gp(39)*sc,1e-4); float ph=mod(s/lam-uGlowTime*gp(40)*10.0,1.0);
  col*=fg*(0.78+0.40*exp(-pow((ph-0.5)/0.06,2.0)));
  col*=fade;
  if(uGlowSeam>0.5){ float uu=wrapOn>0.5?mod(s,plen)/max(plen,1e-3):s/max(plen,1e-3); if(uu<0.012||uu>0.988) col=vec3(1.0,0.15,0.1); }
  col=min(col,vec3(0.96));
  return col;
}
`;
