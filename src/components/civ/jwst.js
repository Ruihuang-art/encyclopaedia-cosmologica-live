/* eslint-disable @typescript-eslint/ban-ts-comment -- untyped canvas pipeline beside the wallpaper grab (wallpaper.ts) */
// @ts-nocheck
/**
 * JWST-style press image for a civ wallpaper (CHUNK 8; fully procedural, offline, seed-deterministic).
 *
 *   sky      deep black + NIRCam-like nebula: warm amber/rust dust cliff with a glowing
 *            ionisation front and pillars, cyan/teal ionised gas in the cavity above, dark
 *            foreground lanes (domain-warped simplex fBm, computed at ≤1920 px, upscaled)
 *   field    dense background star field (dimmed through dust) + small distant galaxies
 *   civ      猪's hero-view render (beauty + coverage alpha from a black/white-clear pair) placed
 *            small in the cavity, graded into the palette, hazed + rim-tinted by the nebula,
 *            silhouetted against it; his star(s) become the bright spiked stars
 *   optics   JWST 6+2 diffraction spikes with chromatic falloff, PSF bloom on highlights,
 *            fine luminance-weighted sensor grain, subtle vignette
 *   caption  thin-line instrument caption (filters · coordinates · code) + compass / scale bar
 */

const yieldTask = () => new Promise((r) => setTimeout(r, 0));

function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ---------- 2D simplex noise (seeded) ---------- */
function makeNoise(seed) {
  const rnd = mulberry32(seed);
  const p = new Uint8Array(256);
  for (let i = 0; i < 256; i++) p[i] = i;
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    const t = p[i];
    p[i] = p[j];
    p[j] = t;
  }
  const perm = new Uint8Array(512);
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
  const GX = [1, -1, 1, -1, 1, -1, 0, 0, 0.7071, -0.7071, 0.7071, -0.7071];
  const GY = [0, 0, 1, 1, -1, -1, 1, -1, 0.7071, 0.7071, -0.7071, -0.7071];
  const F2 = 0.5 * (Math.sqrt(3) - 1);
  const G2 = (3 - Math.sqrt(3)) / 6;
  return function (xin, yin) {
    const s = (xin + yin) * F2;
    const i = Math.floor(xin + s);
    const j = Math.floor(yin + s);
    const t = (i + j) * G2;
    const x0 = xin - (i - t);
    const y0 = yin - (j - t);
    const i1 = x0 > y0 ? 1 : 0;
    const j1 = 1 - i1;
    const x1 = x0 - i1 + G2;
    const y1 = y0 - j1 + G2;
    const x2 = x0 - 1 + 2 * G2;
    const y2 = y0 - 1 + 2 * G2;
    const ii = i & 255;
    const jj = j & 255;
    let n = 0;
    let t0 = 0.5 - x0 * x0 - y0 * y0;
    if (t0 > 0) {
      const g = perm[ii + perm[jj]] % 12;
      t0 *= t0;
      n += t0 * t0 * (GX[g] * x0 + GY[g] * y0);
    }
    let t1 = 0.5 - x1 * x1 - y1 * y1;
    if (t1 > 0) {
      const g = perm[ii + i1 + perm[jj + j1]] % 12;
      t1 *= t1;
      n += t1 * t1 * (GX[g] * x1 + GY[g] * y1);
    }
    let t2 = 0.5 - x2 * x2 - y2 * y2;
    if (t2 > 0) {
      const g = perm[ii + 1 + perm[jj + 1]] % 12;
      t2 *= t2;
      n += t2 * t2 * (GX[g] * x2 + GY[g] * y2);
    }
    return 70 * n; // ~[-1, 1]
  };
}

const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
const smooth = (a, b, x) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const mix = (a, b, t) => a + (b - a) * t;

/* ---------- scene plan (all seeded) ---------- */
export function planScene(seed, W, H, civ) {
  const rnd = mulberry32((seed ^ 0x6a5d39e9) >>> 0);
  const flip = rnd() < 0.5; // which side the civ sits on
  const cw = civ ? civ.width : Math.round(W * 0.46);
  const ch = civ ? civ.height : Math.round(cw * 0.5625);
  const cx = (flip ? 0.62 : 0.38) + (rnd() - 0.5) * 0.05;
  const cy = 0.4 + (rnd() - 0.5) * 0.06;
  const ox = Math.round(cx * W - cw / 2);
  const oy = Math.round(cy * H - ch / 2);
  // his star(s) in output pixels; fallback = frame centre-ish
  const stars = (civ?.stars?.length ? civ.stars : [{ x: cw * 0.5, y: ch * 0.5, k: 1 }]).map((s) => ({
    x: ox + s.x,
    y: oy + s.y,
    k: s.k ?? 1,
    occ: s.occ ?? 0,
  }));
  const light = stars[0];
  // cliff: top edge (ridge) below the civ, gently tilted; pillars rise toward the light
  const ridge = Math.min(0.86, cy + 0.27 + rnd() * 0.06);
  const tilt = (rnd() - 0.5) * 0.12;
  const pillars = [];
  const np = 2 + Math.floor(rnd() * 3);
  for (let i = 0; i < np; i++) {
    // keep pillars out of the civ's frame centre
    let u = rnd();
    if (Math.abs(u - cx) < 0.16) u = cx + (u < cx ? -0.2 : 0.2) + (rnd() - 0.5) * 0.06;
    pillars.push({ u, h: 0.07 + rnd() * 0.16, w: 0.025 + rnd() * 0.04, lean: (light.x / W - u) * 0.25 });
  }
  return {
    rnd,
    frame: { x: ox, y: oy, w: cw, h: ch },
    stars,
    light: { u: light.x / W, v: light.y / H },
    ridge,
    tilt,
    pillars,
    warmth: 0.85 + rnd() * 0.3,
    gasHue: rnd(), // 0 = teal, 1 = cyan-blue
  };
}

/* ---------- nebula (work resolution) ---------- */
async function renderNebula(plan, seed, NW, NH, budgetMs = 10) {
  const n1 = makeNoise((seed ^ 0x1b873593) >>> 0);
  const n2 = makeNoise((seed ^ 0xcc9e2d51) >>> 0);
  const n3 = makeNoise((seed ^ 0x85ebca6b) >>> 0);
  const asp = NW / NH;
  const fbm = (n, x, y, oct, lac = 2.03, g = 0.5) => {
    let a = 0.5;
    let s = 0;
    let f = 1;
    for (let o = 0; o < oct; o++) {
      s += a * n(x * f, y * f);
      f *= lac;
      a *= g;
    }
    return s;
  };
  const ridged = (n, x, y, oct) => {
    let a = 0.5;
    let s = 0;
    let f = 1;
    for (let o = 0; o < oct; o++) {
      const v = 1 - Math.abs(n(x * f, y * f));
      s += a * v * v;
      f *= 2.1;
      a *= 0.5;
    }
    return s;
  };
  // ridge line per column (+ pillars)
  const ridgeAt = new Float32Array(NW);
  for (let x = 0; x < NW; x++) {
    const u = x / NW;
    let r = plan.ridge + plan.tilt * (u - 0.5) + 0.045 * fbm(n3, u * 3.1, 7.3, 4) + 0.012 * n3(u * 22, 1.7);
    for (const p of plan.pillars) {
      const du = (u - p.u) / p.w;
      r -= p.h * Math.exp(-du * du * 1.4) * (0.85 + 0.15 * n3(u * 30, p.u * 9));
    }
    ridgeAt[x] = r;
  }
  const L = plan.light;
  const out = new Float32Array(NW * NH * 3);
  const dust = new Float32Array(NW * NH);
  const warm = plan.warmth;
  // palette (linear-ish, 0..1+)
  const AMBER = [1.0, 0.62, 0.3];
  const GOLD = [1.0, 0.86, 0.62];
  const RUST = [0.55, 0.24, 0.1];
  const BROWN = [0.16, 0.075, 0.035];
  const TEAL = plan.gasHue < 0.5 ? [0.05, 0.36, 0.5] : [0.06, 0.3, 0.62];
  const CYAN = plan.gasHue < 0.5 ? [0.36, 0.84, 0.95] : [0.42, 0.74, 1.0];
  let t0 = performance.now();
  for (let y = 0; y < NH; y++) {
    const v = y / NH;
    for (let x = 0; x < NW; x++) {
      const u = x / NW;
      const px = u * asp * 2.2;
      const py = v * 2.2;
      // domain warp (gentle: smoky, not marbled)
      const qx = fbm(n1, px * 0.8 + 1.7, py * 0.8 + 9.2, 3);
      const qy = fbm(n1, px * 0.8 + 8.3, py * 0.8 + 2.8, 3);
      const wx = px + 0.26 * qx;
      const wy = py + 0.26 * qy;
      const cloud = fbm(n2, wx * 1.7, wy * 1.7, 6, 2.07, 0.52); // −.6..+.6
      const billow = 1 - Math.abs(fbm(n3, wx * 4.2 + 2.2, wy * 4.2 + 7.1, 5, 2.1, 0.55)) * 2.2; // puffs
      const fil = ridged(n3, wx * 3.4 + 4.1, wy * 3.4, 5); // filaments 0..~.9
      // signed distance below the ridge (positive = inside the dust cliff), warped edge
      const rr = ridgeAt[x];
      const d = (v - rr) / 0.055 + cloud * 2.6 + (billow - 0.4) * 0.9;
      // light falloff from the star (aspect-correct)
      const lx = (u - L.u) * asp;
      const ly = v - L.v;
      const ld2 = lx * lx + ly * ly;
      const lit = 1 / (1 + ld2 * 7);
      // dust cliff: density, glowing ionisation front, lit interior fading to brown/black
      const dens = smooth(-0.4, 1.6, d) * clamp01(0.75 + 0.6 * cloud);
      const front = Math.exp(-Math.abs(d - 0.2) * 1.15) * smooth(-1.4, 0.3, d);
      const tex = clamp01(0.4 + 0.65 * billow + 0.18 * fil + 0.55 * cloud);
      const depth = clamp01(d / 6);
      let r = 0;
      let g = 0;
      let b = 0;
      // cavity gas (above the cliff): patchy teal → cyan, glowing just above the front and near the star
      const gasMask = smooth(2.5, -1.0, d);
      const patch = smooth(-0.3, 0.45, fbm(n1, wx * 1.1 + 3.3, wy * 1.1, 6) + 0.35 * billow);
      const nearFront = Math.exp(Math.min(0, d) * 0.16);
      const gas = gasMask * patch * (0.1 + 0.85 * nearFront) * (0.3 + 1.2 * lit);
      const gc = clamp01(gas * 1.3);
      r += gas * mix(TEAL[0], CYAN[0], gc);
      g += gas * mix(TEAL[1], CYAN[1], gc);
      b += gas * mix(TEAL[2], CYAN[2], gc);
      // blue haze hugging the front (scattered starlight)
      const haze = Math.exp(-Math.abs(d + 1.2) * 0.55) * gasMask * (0.25 + 0.9 * lit) * 0.35;
      r += haze * CYAN[0] * 0.7;
      g += haze * CYAN[1] * 0.85;
      b += haze * CYAN[2];
      // faint warm wisps in the cavity
      const wisp = gasMask * Math.max(0, fil - 0.7) * 0.9 * (0.25 + lit) * patch;
      r += wisp * 0.55 * warm;
      g += wisp * 0.28;
      b += wisp * 0.12;
      // dust: absorbs what is behind, glows at the front (amber/gold), lit interior rust → brown
      const absorb = clamp01(dens * 1.2);
      r *= 1 - absorb;
      g *= 1 - absorb;
      b *= 1 - absorb;
      const glow = front * (0.25 + 0.95 * tex) * (0.35 + 1.5 * lit) * warm;
      const hot = clamp01(glow - 0.55);
      r += glow * mix(AMBER[0], GOLD[0], hot);
      g += glow * mix(AMBER[1], GOLD[1], hot);
      b += glow * mix(AMBER[2], GOLD[2], hot);
      const body = dens * tex * tex * (0.45 + 0.7 * lit) * (1 - depth * 0.8);
      r += body * mix(RUST[0], BROWN[0], depth);
      g += body * mix(RUST[1], BROWN[1], depth);
      b += body * mix(RUST[2], BROWN[2], depth);
      // dark foreground lanes (Bok-globule-like), thin and wispy
      const lane = smooth(0.12, 0.34, fbm(n2, wx * 0.9 + 11.1, wy * 0.9 + 5.5, 5)) * 0.75;
      const keep = 1 - lane * (0.35 + 0.65 * gasMask);
      const i = (y * NW + x) * 3;
      out[i] = r * keep;
      out[i + 1] = g * keep;
      out[i + 2] = b * keep;
      dust[y * NW + x] = clamp01(absorb + lane * 0.6);
    }
    if (performance.now() - t0 > budgetMs) {
      await yieldTask();
      t0 = performance.now();
    }
  }
  return { rgb: out, dust, NW, NH };
}

/** float field → 2D canvas with a filmic shoulder (exposure e). */
function fieldToCanvas(neb, exposure = 1.25) {
  const { rgb, NW, NH } = neb;
  const c = document.createElement('canvas');
  c.width = NW;
  c.height = NH;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(NW, NH);
  const d = img.data;
  for (let i = 0, j = 0; i < NW * NH; i++, j += 3) {
    for (let k = 0; k < 3; k++) {
      const x = rgb[j + k] * exposure;
      const y = x / (1 + x * 0.85); // shoulder
      d[i * 4 + k] = Math.min(255, Math.pow(y, 0.9) * 290);
    }
    d[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

/* ---------- stars, galaxies, spikes ---------- */
function starColor(rnd) {
  // blackbody-ish: many warm/orange stars in IR, some blue-white
  const t = rnd();
  if (t < 0.22) return [205, 222, 255];
  if (t < 0.5) return [255, 246, 232];
  if (t < 0.78) return [255, 214, 160];
  return [255, 176, 120];
}

function drawStarField(ctx, W, H, plan, neb, seed) {
  const rnd = mulberry32((seed ^ 0x2545f491) >>> 0);
  const S = H / 2160;
  const dustAt = (x, y) => {
    const ix = Math.min(neb.NW - 1, Math.max(0, Math.floor((x / W) * neb.NW)));
    const iy = Math.min(neb.NH - 1, Math.max(0, Math.floor((y / H) * neb.NH)));
    return neb.dust[iy * neb.NW + ix];
  };
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const N = Math.round(16000 * Math.pow((W * H) / (3840 * 2160), 0.6));
  for (let i = 0; i < N; i++) {
    const x = rnd() * W;
    const y = rnd() * H;
    const m = Math.pow(rnd(), 3.2); // most stars faint
    const vis = 1 - 0.92 * dustAt(x, y);
    if (vis < 0.05) continue;
    const a = (0.12 + 0.88 * m) * vis;
    const r = Math.max(0.45, (0.55 + 1.6 * m) * S * 1.6);
    const [cr, cg, cb] = starColor(rnd);
    if (r < 1.1) {
      ctx.fillStyle = `rgba(${cr},${cg},${cb},${a * 0.9})`;
      ctx.fillRect(x, y, r * 1.2, r * 1.2);
    } else {
      const g = ctx.createRadialGradient(x, y, 0, x, y, r * 2.2);
      g.addColorStop(0, `rgba(${cr},${cg},${cb},${Math.min(1, a * 1.2)})`);
      g.addColorStop(0.35, `rgba(${cr},${cg},${cb},${a * 0.35})`);
      g.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
      ctx.fillStyle = g;
      ctx.fillRect(x - r * 2.2, y - r * 2.2, r * 4.4, r * 4.4);
    }
  }
  // distant galaxies: small reddish smudges, some edge-on, a few face-on spirals with a core
  const NG = Math.round(220 * Math.pow((W * H) / (3840 * 2160), 0.6));
  for (let i = 0; i < NG; i++) {
    const x = rnd() * W;
    const y = rnd() * H;
    const vis = 1 - 0.95 * dustAt(x, y);
    if (vis < 0.15) continue;
    const size = (3 + Math.pow(rnd(), 2.4) * 26) * S * 1.4;
    const ell = 0.25 + rnd() * 0.75;
    const ang = rnd() * Math.PI;
    const z = rnd(); // redshift look: far = small + red
    const col = z < 0.55 ? [255, 170, 110] : z < 0.85 ? [255, 214, 170] : [190, 210, 255];
    const a = (0.18 + 0.4 * rnd()) * vis;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);
    ctx.scale(1, ell);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, size);
    g.addColorStop(0, `rgba(255,236,210,${Math.min(1, a * 1.4)})`);
    g.addColorStop(0.18, `rgba(${col[0]},${col[1]},${col[2]},${a * 0.7})`);
    g.addColorStop(0.6, `rgba(${col[0]},${col[1]},${col[2]},${a * 0.18})`);
    g.addColorStop(1, `rgba(${col[0]},${col[1]},${col[2]},0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, size, 0, Math.PI * 2);
    ctx.fill();
    if (size > 22 * S && rnd() < 0.5) {
      // hint of spiral arms
      ctx.strokeStyle = `rgba(${col[0]},${col[1]},${col[2]},${a * 0.35})`;
      ctx.lineWidth = Math.max(0.6, size * 0.08);
      for (let k = 0; k < 2; k++) {
        ctx.beginPath();
        for (let t = 0; t <= 1; t += 0.05) {
          const rr = size * (0.15 + 0.75 * t);
          const th = k * Math.PI + t * 3.2;
          const px = Math.cos(th) * rr;
          const py = Math.sin(th) * rr;
          if (t === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
    }
    ctx.restore();
  }
  ctx.restore();
}

/** one spike, drawn as three chromatic passes (longer wavelengths → longer, wider spikes) */
function spike(ctx, x, y, ang, len, wid, tint, alpha) {
  const passes = [
    [0.78, 0.8, [150, 190, 255]],
    [0.9, 0.95, [190, 255, 200]],
    [1.0, 1.1, [255, 190, 150]],
  ];
  for (const [lk, wk, pc] of passes) {
    const L = len * lk;
    const ex = x + Math.cos(ang) * L;
    const ey = y + Math.sin(ang) * L;
    const g = ctx.createLinearGradient(x, y, ex, ey);
    const r = Math.round((tint[0] * pc[0]) / 255);
    const gg = Math.round((tint[1] * pc[1]) / 255);
    const b = Math.round((tint[2] * pc[2]) / 255);
    g.addColorStop(0, `rgba(${r},${gg},${b},${alpha * 0.42})`);
    g.addColorStop(0.08, `rgba(${r},${gg},${b},${alpha * 0.26})`);
    g.addColorStop(0.35, `rgba(${r},${gg},${b},${alpha * 0.08})`);
    g.addColorStop(1, `rgba(${r},${gg},${b},0)`);
    ctx.strokeStyle = g;
    ctx.lineWidth = wid * wk;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(ex, ey);
    ctx.stroke();
  }
}

/** JWST PSF: 6 primary spikes (vertical + ±30° from horizontal) + 2 faint horizontal, core + halo */
function jwstStar(ctx, x, y, power, S, tint) {
  const len = (60 + 900 * Math.pow(power, 1.6)) * S;
  const wid = Math.max(0.8, (1.2 + 4.2 * power) * S);
  const a = 0.35 + 0.65 * power;
  for (let i = 0; i < 6; i++) spike(ctx, x, y, -Math.PI / 2 + (i * Math.PI) / 3, len, wid, tint, a);
  spike(ctx, x, y, 0, len * 0.38, wid * 0.7, tint, a * 0.55);
  spike(ctx, x, y, Math.PI, len * 0.38, wid * 0.7, tint, a * 0.55);
  // core + soft halo (hexagonal-ish halo approximated by two radial falloffs)
  const rc = (5 + 34 * power) * S;
  let g = ctx.createRadialGradient(x, y, 0, x, y, rc);
  g.addColorStop(0, `rgba(255,255,255,${Math.min(1, 0.7 + 0.3 * power)})`);
  g.addColorStop(0.25, `rgba(${tint[0]},${tint[1]},${tint[2]},${0.55 * a})`);
  g.addColorStop(1, `rgba(${tint[0]},${tint[1]},${tint[2]},0)`);
  ctx.fillStyle = g;
  ctx.fillRect(x - rc, y - rc, rc * 2, rc * 2);
  const rh = rc * 4.5;
  g = ctx.createRadialGradient(x, y, rc * 0.5, x, y, rh);
  g.addColorStop(0, `rgba(${tint[0]},${tint[1]},${tint[2]},${0.12 * a})`);
  g.addColorStop(1, `rgba(${tint[0]},${tint[1]},${tint[2]},0)`);
  ctx.fillStyle = g;
  ctx.fillRect(x - rh, y - rh, rh * 2, rh * 2);
}

function drawBrightStars(ctx, W, H, plan, neb, seed) {
  const rnd = mulberry32((seed ^ 0x9e3779b1) >>> 0);
  const S = H / 2160;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.lineCap = 'round';
  const f = plan.frame;
  const n = 14 + Math.floor(rnd() * 10);
  for (let i = 0; i < n; i++) {
    let x = rnd() * W;
    let y = rnd() * H;
    // keep the civ's frame and the caption corner clear
    if (x > f.x && x < f.x + f.w && y > f.y && y < f.y + f.h) continue;
    if (x < W * 0.3 && y > H * 0.78) continue;
    const ix = Math.min(neb.NW - 1, Math.floor((x / W) * neb.NW));
    const iy = Math.min(neb.NH - 1, Math.floor((y / H) * neb.NH));
    const vis = 1 - 0.8 * neb.dust[iy * neb.NW + ix];
    const p = Math.pow(rnd(), 2.2) * (i < 3 ? 0.75 : 0.42) * vis;
    if (p < 0.03) continue;
    jwstStar(ctx, x, y, p, S, starColor(rnd));
  }
  // the civ's own star(s): the hero source of the frame
  plan.stars.forEach((s, k) => {
    const p = (k === 0 ? 0.92 : 0.55) * (s.k ?? 1) * Math.max(0.55, 1 - 0.6 * (s.occ || 0));
    if (p > 0.05) jwstStar(ctx, s.x, s.y, Math.min(1, p), S, [255, 236, 210]);
  });
  ctx.restore();
}

/* ---------- civ composite ---------- */
/** separable box blur of a Uint8 coverage map → Float32 0..1 */
function boxBlur(src, w, h, r) {
  const tmp = new Float32Array(w * h);
  const out = new Float32Array(w * h);
  const n = 2 * r + 1;
  for (let y = 0; y < h; y++) {
    let acc = 0;
    const row = y * w;
    for (let x = -r; x <= r; x++) acc += src[row + Math.min(w - 1, Math.max(0, x))];
    for (let x = 0; x < w; x++) {
      tmp[row + x] = acc / n / 255;
      acc += src[row + Math.min(w - 1, x + r + 1)] - src[row + Math.max(0, x - r)];
    }
  }
  for (let x = 0; x < w; x++) {
    let acc = 0;
    for (let y = -r; y <= r; y++) acc += tmp[Math.min(h - 1, Math.max(0, y)) * w + x];
    for (let y = 0; y < h; y++) {
      out[y * w + x] = acc / n;
      acc += tmp[Math.min(h - 1, y + r + 1) * w + x] - tmp[Math.max(0, y - r) * w + x];
    }
  }
  return out;
}
function compositeCiv(ctx, W, H, plan, civ, neb) {
  const f = plan.frame;
  const bg = ctx.getImageData(f.x, f.y, f.w, f.h);
  const B = bg.data;
  const cb = civ.beauty.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, f.w, f.h).data;
  const A = civ.alpha; // Uint8 coverage per pixel
  const cx = f.w / 2;
  const cy = f.h / 2;
  // blurred coverage → rim (edge of the silhouette) + soft contact shadow just outside it
  const rad = Math.max(2, Math.round(f.w / 360));
  const blur = boxBlur(A, f.w, f.h, rad);
  const blurWide = boxBlur(A, f.w, f.h, rad * 4);
  for (let y = 0; y < f.h; y++) {
    const yy = f.y + y;
    if (yy < 0 || yy >= H) continue;
    for (let x = 0; x < f.w; x++) {
      const xx = f.x + x;
      if (xx < 0 || xx >= W) continue;
      const i = (y * f.w + x) * 4;
      const a = A[y * f.w + x] / 255;
      // his frame's colour graded into the press palette: luminance → amber/cyan by his hue
      const r0 = cb[i] / 255;
      const g0 = cb[i + 1] / 255;
      const b0 = cb[i + 2] / 255;
      const Lm = 0.2126 * r0 + 0.7152 * g0 + 0.0722 * b0;
      const cool = clamp01((b0 - r0) * 1.8 + 0.35);
      const gr = Lm * mix(1.25, 0.55, cool) + r0 * 0.25;
      const gg = Lm * mix(0.85, 1.05, cool) + g0 * 0.2;
      const gb = Lm * mix(0.5, 1.25, cool) + b0 * 0.2;
      // feather: his glow fades out toward his frame edges (no rectangle)
      const ex = Math.min(x, f.w - 1 - x) / (f.w * 0.22);
      const ey = Math.min(y, f.h - 1 - y) / (f.h * 0.22);
      const feather = smooth(0, 1, Math.min(ex, ey));
      const br = B[i] / 255;
      const bgc = B[i + 1] / 255;
      const bb = B[i + 2] / 255;
      const ab = blur[y * f.w + x];
      const aw = blurWide[y * f.w + x];
      // non-structure: his nebula glow screened onto the sky; the sky right around the hull is
      // shadowed a touch (dust/gas occluded by the structure in depth)
      const shade = 1 - 0.35 * aw * (1 - a);
      const k = 0.55 * feather * (1 - a);
      let r = 1 - (1 - br * shade) * (1 - gr * k);
      let g = 1 - (1 - bgc * shade) * (1 - gg * k);
      let b = 1 - (1 - bb * shade) * (1 - gb * k);
      if (a > 0) {
        // structure: his lit render, rim-tinted by the surrounding nebula + in-scatter haze
        const tintR = 0.8 + 0.6 * br;
        const tintG = 0.8 + 0.6 * bgc;
        const tintB = 0.8 + 0.6 * bb;
        // rim: coverage edge picks up the nebula light behind it
        const rim = clamp01((a - ab) * 2.2) * 0.32;
        const sr = Math.min(1, gr * tintR * 1.3 + br * (0.2 + rim));
        const sg = Math.min(1, gg * tintG * 1.3 + bgc * (0.2 + rim));
        const sb = Math.min(1, gb * tintB * 1.3 + bb * (0.2 + rim));
        r = mix(r, sr, a);
        g = mix(g, sg, a);
        b = mix(b, sb, a);
      }
      B[i] = r * 255;
      B[i + 1] = g * 255;
      B[i + 2] = b * 255;
    }
  }
  void cx;
  void cy;
  void neb;
  ctx.putImageData(bg, f.x, f.y);
}

/* ---------- optics: bloom, grain, vignette ---------- */
function bloom(ctx, W, H) {
  const s = 8;
  const w = Math.max(1, Math.round(W / s));
  const h = Math.max(1, Math.round(H / s));
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const x = c.getContext('2d', { willReadFrequently: true });
  x.drawImage(ctx.canvas, 0, 0, w, h);
  const img = x.getImageData(0, 0, w, h);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const L = (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255;
    const k = smooth(0.55, 1, L);
    d[i] *= k;
    d[i + 1] *= k;
    d[i + 2] *= k;
  }
  x.putImageData(img, 0, 0);
  const c2 = document.createElement('canvas');
  c2.width = w;
  c2.height = h;
  const x2 = c2.getContext('2d');
  x2.filter = `blur(${Math.max(1.5, w / 260)}px)`;
  x2.drawImage(c, 0, 0);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = 0.5;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(c2, 0, 0, W, H);
  ctx.restore();
}

async function sensor(ctx, W, H, seed, budgetMs = 10) {
  const img = ctx.getImageData(0, 0, W, H);
  const d = img.data;
  const rnd = mulberry32((seed ^ 0x51ed270b) >>> 0);
  const cx = W / 2;
  const cy = H / 2;
  const rMax = Math.hypot(cx, cy);
  const S = H / 2160;
  const amp = 7 * Math.max(0.6, Math.min(1, S * 1.2));
  let t0 = performance.now();
  for (let y = 0; y < H; y++) {
    const dy = (y - cy) / rMax;
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      const dx = (x - cx) / rMax;
      const vig = 1 - 0.28 * Math.pow(dx * dx + dy * dy, 1.25);
      const L = (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255;
      const n = (rnd() + rnd() + rnd() - 1.5) * amp * (0.45 + 0.55 * (1 - L));
      const c = (rnd() - 0.5) * amp * 0.35; // faint chroma noise
      d[i] = d[i] * vig + n + c;
      d[i + 1] = d[i + 1] * vig + n;
      d[i + 2] = d[i + 2] * vig + n - c;
    }
    if (performance.now() - t0 > budgetMs) {
      await yieldTask();
      t0 = performance.now();
    }
  }
  ctx.putImageData(img, 0, 0);
}

/* ---------- caption ---------- */
function drawCaption(ctx, W, H, caption, fontFamily) {
  const S = H / 2160;
  const pad = 110 * S;
  const fam = fontFamily || 'sans-serif';
  const ink = 'rgba(222,234,240,0.82)';
  const dim = 'rgba(170,196,204,0.58)';
  const ember = 'rgba(226,164,99,0.85)';
  const hair = 'rgba(208,222,230,0.45)';
  ctx.save();
  ctx.globalCompositeOperation = 'source-over';
  ctx.textBaseline = 'alphabetic';
  const set = (size, weight, track, color) => {
    ctx.font = `${weight} ${size}px ${fam}`;
    if ('letterSpacing' in ctx) ctx.letterSpacing = `${size * track}px`;
    ctx.fillStyle = color;
  };
  // bottom-left: instrument · filters / coordinates / discoverer / masthead
  const x = pad;
  let y = H - pad;
  set(19 * S, 300, 0.32, dim);
  ctx.fillText(`宇宙百科全书${caption.code ? `  ·  ${caption.code}` : ''}`, x, y);
  ctx.strokeStyle = hair;
  ctx.lineWidth = Math.max(1, S);
  ctx.beginPath();
  ctx.moveTo(x, y - 30 * S);
  ctx.lineTo(x + 300 * S, y - 30 * S);
  ctx.stroke();
  y -= 58 * S;
  if (caption.discoverer) {
    set(24 * S, 300, 0.1, ink);
    ctx.fillText(`发现者 ${caption.discoverer}`, x, y);
    y -= 44 * S;
  }
  set(26 * S, 300, 0.14, ink);
  ctx.fillText(caption.coords, x, y);
  y -= 46 * S;
  set(18 * S, 400, 0.28, ember);
  ctx.fillText('NIRCam  ·  F090W  F200W  F444W', x, y);
  // bracket + ember rule
  const top = y - 40 * S;
  ctx.strokeStyle = hair;
  ctx.beginPath();
  ctx.moveTo(x - 30 * S, top + 44 * S);
  ctx.lineTo(x - 30 * S, top);
  ctx.lineTo(x + 12 * S, top);
  ctx.stroke();
  ctx.strokeStyle = ember;
  ctx.beginPath();
  ctx.moveTo(x, top + 14 * S);
  ctx.lineTo(x + 68 * S, top + 14 * S);
  ctx.stroke();
  // bottom-right: compass (N up, E left — sky orientation) + scale bar
  const ax = W - pad - 20 * S;
  const ay = H - pad - 10 * S;
  const al = 64 * S;
  ctx.strokeStyle = 'rgba(214,230,236,0.7)';
  ctx.lineWidth = Math.max(1, 1.3 * S);
  ctx.beginPath();
  ctx.moveTo(ax, ay);
  ctx.lineTo(ax, ay - al);
  ctx.moveTo(ax, ay);
  ctx.lineTo(ax - al, ay);
  // arrow heads
  const hh = 9 * S;
  ctx.moveTo(ax - hh * 0.7, ay - al + hh);
  ctx.lineTo(ax, ay - al);
  ctx.lineTo(ax + hh * 0.7, ay - al + hh);
  ctx.moveTo(ax - al + hh, ay - hh * 0.7);
  ctx.lineTo(ax - al, ay);
  ctx.lineTo(ax - al + hh, ay + hh * 0.7);
  ctx.stroke();
  set(18 * S, 400, 0.1, dim);
  ctx.fillText('N', ax - 6 * S, ay - al - 14 * S);
  ctx.fillText('E', ax - al - 30 * S, ay + 6 * S);
  const sbw = 180 * S;
  const sx = ax - al - 60 * S - sbw;
  ctx.beginPath();
  ctx.moveTo(sx, ay);
  ctx.lineTo(sx + sbw, ay);
  ctx.moveTo(sx, ay - 7 * S);
  ctx.lineTo(sx, ay + 7 * S);
  ctx.moveTo(sx + sbw, ay - 7 * S);
  ctx.lineTo(sx + sbw, ay + 7 * S);
  ctx.stroke();
  set(17 * S, 300, 0.16, dim);
  ctx.fillText(caption.scale || '0.5 光年', sx, ay - 18 * S);
  ctx.restore();
}

/**
 * Compose the press image.
 * @param {{ W:number, H:number, seed:number, civ?: { beauty: HTMLCanvasElement, alpha: Uint8Array, width:number, height:number, stars: {x:number,y:number,k?:number,occ?:number}[] } | null, caption?: object, fontFamily?: string }} o
 * @returns {Promise<HTMLCanvasElement>}
 */
export async function composeJwst({ W, H, seed = 1, civ = null, caption = null, fontFamily }) {
  seed >>>= 0;
  const plan = planScene(seed, W, H, civ);
  const NW = Math.min(W, Math.max(960, Math.round(W / 2)));
  const NH = Math.round((NW * H) / W);
  const neb = await renderNebula(plan, seed, NW, NH);
  await yieldTask();
  const out = document.createElement('canvas');
  out.width = W;
  out.height = H;
  const ctx = out.getContext('2d', { willReadFrequently: true });
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, W, H);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(fieldToCanvas(neb), 0, 0, W, H);
  await yieldTask();
  drawStarField(ctx, W, H, plan, neb, seed);
  await yieldTask();
  if (civ) compositeCiv(ctx, W, H, plan, civ, neb);
  await yieldTask();
  drawBrightStars(ctx, W, H, plan, neb, seed);
  await yieldTask();
  bloom(ctx, W, H);
  await yieldTask();
  await sensor(ctx, W, H, seed);
  if (caption) drawCaption(ctx, W, H, caption, fontFamily);
  return out;
}

export function canvasToBlob(canvas, type = 'image/jpeg', quality = 0.92) {
  return new Promise((resolve) => canvas.toBlob((b) => resolve(b), type, quality));
}

export function downscale(canvas, width) {
  const h = Math.round((width * canvas.height) / canvas.width);
  const c = document.createElement('canvas');
  c.width = width;
  c.height = h;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(canvas, 0, 0, width, h);
  return c;
}
