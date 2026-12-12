/**
 * Hero-on-stars wallpaper compose (wallpaper stage only).
 * Keeps the first-person hero beauty pixel-exact for structure + its own nebula;
 * soft-mattes only the empty black sky and fills it with a denser starfield;
 * suppresses the crude horizontal 3D flare and draws JWST 6+2 spikes + soft bloom
 * on the bright core. Live 3D panel / carousel are never touched.
 */
import { canvasToBlob, downscale } from './jwst.js';

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** separable box blur of Float32 / Uint8 map → Float32 */
function blur1(src, w, h, r) {
  if (r < 1) return Float32Array.from(src);
  const tmp = new Float32Array(w * h);
  const out = new Float32Array(w * h);
  const n = 2 * r + 1;
  for (let y = 0; y < h; y++) {
    let acc = 0;
    const row = y * w;
    for (let x = -r; x <= r; x++) acc += src[row + Math.min(w - 1, Math.max(0, x))];
    for (let x = 0; x < w; x++) {
      tmp[row + x] = acc / n;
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

function dilateBool(mask, w, h, iters) {
  let cur = mask;
  for (let k = 0; k < iters; k++) {
    const next = new Uint8Array(w * h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      let v = 0;
      for (let dy = -1; dy <= 1 && !v; dy++) for (let dx = -1; dx <= 1; dx++) {
        const xx = Math.min(w - 1, Math.max(0, x + dx));
        const yy = Math.min(h - 1, Math.max(0, y + dy));
        if (cur[yy * w + xx]) v = 1;
      }
      next[y * w + x] = v;
    }
    cur = next;
  }
  return cur;
}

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
    g.addColorStop(0, `rgba(${r},${gg},${b},${alpha * 0.55})`);
    g.addColorStop(0.08, `rgba(${r},${gg},${b},${alpha * 0.32})`);
    g.addColorStop(0.35, `rgba(${r},${gg},${b},${alpha * 0.1})`);
    g.addColorStop(1, `rgba(${r},${gg},${b},0)`);
    ctx.strokeStyle = g;
    ctx.lineWidth = wid * wk;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(ex, ey);
    ctx.stroke();
  }
}

function jwstStar(ctx, x, y, power, S, tint) {
  const len = (80 + 1100 * Math.pow(power, 1.5)) * S;
  const wid = Math.max(1.0, (1.4 + 5.0 * power) * S);
  const a = 0.4 + 0.6 * power;
  for (let i = 0; i < 6; i++) spike(ctx, x, y, -Math.PI / 2 + (i * Math.PI) / 3, len, wid, tint, a);
  spike(ctx, x, y, 0, len * 0.42, wid * 0.75, tint, a * 0.6);
  spike(ctx, x, y, Math.PI, len * 0.42, wid * 0.75, tint, a * 0.6);
  const rc = (6 + 40 * power) * S;
  let g = ctx.createRadialGradient(x, y, 0, x, y, rc);
  g.addColorStop(0, `rgba(255,255,255,${Math.min(1, 0.85 + 0.15 * power)})`);
  g.addColorStop(0.22, `rgba(${tint[0]},${tint[1]},${tint[2]},${0.6 * a})`);
  g.addColorStop(1, `rgba(${tint[0]},${tint[1]},${tint[2]},0)`);
  ctx.fillStyle = g;
  ctx.fillRect(x - rc, y - rc, rc * 2, rc * 2);
  const rh = rc * 5;
  g = ctx.createRadialGradient(x, y, rc * 0.4, x, y, rh);
  g.addColorStop(0, `rgba(${tint[0]},${tint[1]},${tint[2]},${0.16 * a})`);
  g.addColorStop(1, `rgba(${tint[0]},${tint[1]},${tint[2]},0)`);
  ctx.fillStyle = g;
  ctx.fillRect(x - rh, y - rh, rh * 2, rh * 2);
}

function drawCaption(ctx, W, H, caption, fontFamily) {
  if (!caption) return;
  const code = caption.code || '';
  const ff = fontFamily || 'system-ui,sans-serif';
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.fillRect(40, H - 84, 340, 56);
  ctx.fillStyle = 'rgba(200,190,170,0.9)';
  ctx.font = `13px ${ff}`;
  ctx.fillText('NIRCam · F090W  F200W  F444W', 52, H - 62);
  ctx.fillStyle = 'rgba(230,210,180,0.95)';
  ctx.font = `16px ${ff}`;
  ctx.fillText(`宇宙百科全书 · ${code}`, 52, H - 40);
  ctx.strokeStyle = 'rgba(226,164,99,0.85)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(52, H - 28);
  ctx.lineTo(212, H - 28);
  ctx.stroke();
  ctx.restore();
}

/**
 * @param {{ W:number, H:number, seed:number, beauty:HTMLCanvasElement, stars?:{x:number,y:number,k?:number,occ?:number}[], caption?:{code?:string,coords?:string,discoverer?:string}, fontFamily?:string }} opts
 */
export async function composeHeroOnStars({ W, H, seed = 1, beauty, stars = [], caption = null, fontFamily }) {
  const rnd = mulberry32((seed ^ 0xc0ffee) >>> 0);
  const out = document.createElement('canvas');
  out.width = W; out.height = H;
  const ctx = out.getContext('2d', { willReadFrequently: true });

  // scale beauty to output
  const tmp = document.createElement('canvas');
  tmp.width = W; tmp.height = H;
  const tctx = tmp.getContext('2d', { willReadFrequently: true });
  tctx.drawImage(beauty, 0, 0, W, H);
  const img = tctx.getImageData(0, 0, W, H);
  const d = img.data;
  const N = W * H;
  const L = new Float32Array(N);
  const sat = new Float32Array(N);
  for (let i = 0, p = 0; i < N; i++, p += 4) {
    const r = d[p], g = d[p + 1], b = d[p + 2];
    L[i] = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
    sat[i] = (mx - mn) / (mx + 1e-3);
  }

  const sx = stars[0] ? (stars[0].x / beauty.width) * W : W / 2;
  const sy = stars[0] ? (stars[0].y / beauty.height) * H : H / 2;

  // ---- suppress horizontal 3D flare
  const row0 = Math.max(0, Math.round(sy) - 4);
  const row1 = Math.min(H, Math.round(sy) + 5);
  const neigh = new Float32Array(W);
  for (let x = 0; x < W; x++) {
    let a = 0, b = 0, na = 0, nb = 0;
    for (let y = Math.max(0, row0 - 10); y < row0; y++) { a += L[y * W + x]; na++; }
    for (let y = row1; y < Math.min(H, row1 + 10); y++) { b += L[y * W + x]; nb++; }
    neigh[x] = 0.5 * ((na ? a / na : 0) + (nb ? b / nb : 0));
  }
  const flare = new Uint8Array(W);
  for (let x = 0; x < W; x++) {
    let bm = 0;
    for (let y = row0; y < row1; y++) bm = Math.max(bm, L[y * W + x]);
    const rr = Math.abs(x - sx);
    if ((bm > neigh[x] * 1.35 + 4 && rr > 18) || (bm > neigh[x] + 2.5 && rr > 80 && bm > 3)) flare[x] = 1;
  }
  for (let y = row0; y < row1; y++) {
    const wgt = Math.max(0, 1 - Math.abs(y - sy) / 5);
    const yA = Math.max(0, row0 - 7), yB = Math.min(H - 1, row1 + 6);
    for (let x = 0; x < W; x++) {
      if (!flare[x]) continue;
      const content = neigh[x] > 12 || sat[yA * W + x] > 0.2;
      const lw = content ? wgt * 0.55 : wgt;
      const p = (y * W + x) * 4;
      const pA = (yA * W + x) * 4, pB = (yB * W + x) * 4;
      for (let c = 0; c < 3; c++) {
        const src = 0.5 * (d[pA + c] + d[pB + c]);
        d[p + c] = d[p + c] * (1 - lw) + src * lw;
      }
    }
  }
  // refresh L after wipe
  for (let i = 0, p = 0; i < N; i++, p += 4) {
    L[i] = 0.2126 * d[p] + 0.7152 * d[p + 1] + 0.0722 * d[p + 2];
    const mx = Math.max(d[p], d[p + 1], d[p + 2]), mn = Math.min(d[p], d[p + 1], d[p + 2]);
    sat[i] = (mx - mn) / (mx + 1e-3);
  }

  // ---- soft sky matte
  const prot = new Uint8Array(N);
  for (let i = 0; i < N; i++) if (L[i] > 12 || sat[i] > 0.18) prot[i] = 1;
  const protD = dilateBool(prot, W, H, 2);
  // star core
  for (let y = Math.max(0, Math.round(sy) - 22); y < Math.min(H, Math.round(sy) + 23); y++)
    for (let x = Math.max(0, Math.round(sx) - 22); x < Math.min(W, Math.round(sx) + 23); x++)
      if ((x - sx) * (x - sx) + (y - sy) * (y - sy) < 22 * 22) protD[y * W + x] = 1;
  let sky = new Float32Array(N);
  for (let i = 0; i < N; i++) sky[i] = protD[i] ? 0 : 1;
  sky = blur1(sky, W, H, 2);
  for (let i = 0; i < N; i++) { if (protD[i]) sky[i] = 0; sky[i] = Math.min(1, Math.max(0, sky[i])); }
  // deep void far from content → full sky
  const protSoft = blur1(Float32Array.from(protD), W, H, 40);
  for (let i = 0; i < N; i++) if (L[i] < 1.2 && protSoft[i] < 0.04) sky[i] = 1;
  // flare corridor outside content → full sky + wipe beauty
  for (let y = row0; y < row1; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x;
    if (flare[x] && !protD[i]) {
      sky[i] = 1;
      const p = i * 4; d[p] = d[p + 1] = d[p + 2] = 0;
    }
  }
  tctx.putImageData(img, 0, 0);

  // ---- enriched procedural starfield (phone-wallpaper density; only composited where sky matte > 0)
  const field = document.createElement('canvas');
  field.width = W; field.height = H;
  const fctx = field.getContext('2d');
  fctx.fillStyle = '#02040a';
  fctx.fillRect(0, 0, W, H);
  const area = (W * H) / (1920 * 1080);
  const S = H / 2160;

  // faint nebula washes in empty sky — very low opacity, cool + warm, must not compete with civ nebula
  fctx.save();
  fctx.globalCompositeOperation = 'lighter';
  const nWash = 7 + ((rnd() * 4) | 0);
  for (let i = 0; i < nWash; i++) {
    // bias washes toward frame edges / corners so they frame the hero rather than under it
    const edge = rnd();
    let cx, cy;
    if (edge < 0.25) { cx = rnd() * W * 0.35; cy = rnd() * H; }
    else if (edge < 0.5) { cx = W * 0.65 + rnd() * W * 0.35; cy = rnd() * H; }
    else if (edge < 0.75) { cx = rnd() * W; cy = rnd() * H * 0.32; }
    else { cx = rnd() * W; cy = H * 0.68 + rnd() * H * 0.32; }
    // skip if near civ core
    if (Math.hypot(cx - sx, cy - sy) < Math.min(W, H) * 0.28) continue;
    const rx = (0.18 + 0.28 * rnd()) * W;
    const ry = (0.12 + 0.22 * rnd()) * H;
    const warm = rnd() > 0.45;
    const col = warm
      ? [180 + rnd() * 50, 110 + rnd() * 40, 70 + rnd() * 30]
      : [70 + rnd() * 40, 110 + rnd() * 50, 180 + rnd() * 50];
    const al = 0.07 + 0.09 * rnd();
    fctx.save();
    fctx.translate(cx, cy);
    fctx.rotate((rnd() - 0.5) * 1.2);
    const g = fctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, `rgba(${col[0]|0},${col[1]|0},${col[2]|0},${al})`);
    g.addColorStop(0.45, `rgba(${col[0]|0},${col[1]|0},${col[2]|0},${al * 0.35})`);
    g.addColorStop(1, `rgba(${col[0]|0},${col[1]|0},${col[2]|0},0)`);
    fctx.fillStyle = g;
    fctx.scale(rx, ry);
    fctx.beginPath(); fctx.arc(0, 0, 1, 0, Math.PI * 2); fctx.fill();
    fctx.restore();
  }
  // a couple of thinner filament wisps
  for (let i = 0; i < 5; i++) {
    const x0 = rnd() * W, y0 = rnd() * H;
    if (Math.hypot(x0 - sx, y0 - sy) < Math.min(W, H) * 0.3) continue;
    const ang = rnd() * Math.PI * 2;
    const len = (0.25 + 0.4 * rnd()) * Math.max(W, H);
    const warm = rnd() > 0.5;
    const col = warm ? [200, 140, 90] : [90, 140, 210];
    const grd = fctx.createLinearGradient(x0, y0, x0 + Math.cos(ang) * len, y0 + Math.sin(ang) * len);
    const al = 0.06 + 0.07 * rnd();  // filament
    grd.addColorStop(0, `rgba(${col[0]},${col[1]},${col[2]},0)`);
    grd.addColorStop(0.4, `rgba(${col[0]},${col[1]},${col[2]},${al})`);
    grd.addColorStop(1, `rgba(${col[0]},${col[1]},${col[2]},0)`);
    fctx.strokeStyle = grd;
    fctx.lineWidth = 55 + rnd() * 110;
    fctx.lineCap = 'round';
    fctx.beginPath();
    fctx.moveTo(x0, y0);
    fctx.quadraticCurveTo(
      x0 + Math.cos(ang) * len * 0.5 + (rnd() - 0.5) * 80,
      y0 + Math.sin(ang) * len * 0.5 + (rnd() - 0.5) * 80,
      x0 + Math.cos(ang) * len,
      y0 + Math.sin(ang) * len,
    );
    fctx.stroke();
  }
  fctx.restore();
  // soft the washes
  fctx.filter = 'blur(22px)';
  fctx.drawImage(field, 0, 0);
  fctx.filter = 'none';

  // layered star field: faint dust → mid → bright (size/brightness/color mix)
  const layers = [
    { n: Math.round(42000 * area), pow: 2.2, a0: 0.04, a1: 0.4, size: 1, tint: 'cool' },
    { n: Math.round(22000 * area), pow: 1.7, a0: 0.1, a1: 0.75, size: 1, tint: 'mix' },
    { n: Math.round(7000 * area), pow: 1.4, a0: 0.22, a1: 0.95, size: 1.5, tint: 'mix' },
    { n: Math.round(1800 * area), pow: 1.25, a0: 0.4, a1: 1.0, size: 2.2, tint: 'warm' },
  ];
  for (const Lr of layers) {
    for (let i = 0; i < Lr.n; i++) {
      const x = rnd() * W, y = rnd() * H;
      const m = Math.pow(rnd(), Lr.pow);
      const a = Lr.a0 + (Lr.a1 - Lr.a0) * m;
      let r, g, b;
      const roll = rnd();
      if (Lr.tint === 'cool' || (Lr.tint === 'mix' && roll < 0.45)) {
        r = 170 + rnd() * 50; g = 190 + rnd() * 40; b = 230 + rnd() * 25; // blue-white
      } else if (Lr.tint === 'warm' || (Lr.tint === 'mix' && roll > 0.78)) {
        r = 255; g = 200 + rnd() * 40; b = 150 + rnd() * 40; // warm
      } else if (Lr.tint === 'mix' && roll > 0.92) {
        r = 255; g = 160 + rnd() * 40; b = 140 + rnd() * 30; // reddish
      } else {
        r = 230 + rnd() * 25; g = 230 + rnd() * 25; b = 235 + rnd() * 20; // white
      }
      fctx.fillStyle = `rgba(${r|0},${g|0},${b|0},${Math.min(1, a)})`;
      const sz = Lr.size * (0.7 + 0.6 * m);
      if (sz <= 1.1) fctx.fillRect(x | 0, y | 0, 1, 1);
      else {
        fctx.beginPath();
        fctx.arc(x, y, sz * 0.55, 0, Math.PI * 2);
        fctx.fill();
      }
    }
  }
  // slight soften so 1px stars aren't harsh on phone OLED
  fctx.filter = 'blur(0.4px)';
  fctx.drawImage(field, 0, 0);
  fctx.filter = 'none';

  // bright field stars with mini JWST spikes (phone wallpaper anchors)
  fctx.save();
  fctx.globalCompositeOperation = 'lighter';
  fctx.lineCap = 'round';
  let placed = 0;
  for (let i = 0; i < 100 && placed < 40; i++) {
    const x = 30 + rnd() * (W - 60), y = 30 + rnd() * (H - 60);
    const ii = (y | 0) * W + (x | 0);
    if (sky[ii] < 0.65) continue;
    // keep clear of hero core
    if (Math.hypot(x - sx, y - sy) < Math.min(W, H) * 0.22) continue;
    const p = 0.18 + 0.55 * rnd();
    const tint = rnd() > 0.7 ? [255, 220, 180] : rnd() > 0.4 ? [220, 235, 255] : [255, 240, 220];
    jwstStar(fctx, x, y, p, S * (0.4 + 0.35 * rnd()), tint);
    placed++;
  }

  // distant galaxies: elliptical smudges, edge-on disks, tiny spirals
  const nGal = Math.round(280 * area);
  for (let i = 0; i < nGal; i++) {
    const x = rnd() * W, y = rnd() * H;
    if (sky[(y | 0) * W + (x | 0)] < 0.55) continue;
    if (Math.hypot(x - sx, y - sy) < Math.min(W, H) * 0.2) continue;
    const kind = rnd();
    const al = 0.08 + 0.16 * rnd();
    const tint = rnd() > 0.55
      ? [210 + rnd() * 30, 200 + rnd() * 25, 170 + rnd() * 30]  // warm elliptical
      : [170 + rnd() * 30, 190 + rnd() * 30, 220 + rnd() * 30]; // cool
    fctx.save();
    fctx.translate(x, y);
    fctx.rotate(rnd() * Math.PI);
    fctx.globalAlpha = 1;
    if (kind < 0.4) {
      // elliptical smudge
      const a = 3 + 11 * rnd(), b = a * (0.35 + 0.45 * rnd());
      const g = fctx.createRadialGradient(0, 0, 0, 0, 0, a);
      g.addColorStop(0, `rgba(${tint[0]|0},${tint[1]|0},${tint[2]|0},${al})`);
      g.addColorStop(0.5, `rgba(${tint[0]|0},${tint[1]|0},${tint[2]|0},${al * 0.4})`);
      g.addColorStop(1, `rgba(${tint[0]|0},${tint[1]|0},${tint[2]|0},0)`);
      fctx.fillStyle = g;
      fctx.scale(1, b / a);
      fctx.beginPath(); fctx.arc(0, 0, a, 0, Math.PI * 2); fctx.fill();
    } else if (kind < 0.75) {
      // edge-on disk: thin bright line + soft bulge
      const len = 6 + 20 * rnd();
      const g = fctx.createRadialGradient(0, 0, 0, 0, 0, len * 0.35);
      g.addColorStop(0, `rgba(${tint[0]|0},${tint[1]|0},${tint[2]|0},${al * 1.2})`);
      g.addColorStop(1, `rgba(${tint[0]|0},${tint[1]|0},${tint[2]|0},0)`);
      fctx.fillStyle = g;
      fctx.beginPath(); fctx.arc(0, 0, len * 0.35, 0, Math.PI * 2); fctx.fill();
      const lg = fctx.createLinearGradient(-len, 0, len, 0);
      lg.addColorStop(0, `rgba(${tint[0]|0},${tint[1]|0},${tint[2]|0},0)`);
      lg.addColorStop(0.5, `rgba(${tint[0]|0},${tint[1]|0},${tint[2]|0},${al * 0.9})`);
      lg.addColorStop(1, `rgba(${tint[0]|0},${tint[1]|0},${tint[2]|0},0)`);
      fctx.strokeStyle = lg;
      fctx.lineWidth = 0.8 + rnd() * 1.4;
      fctx.beginPath(); fctx.moveTo(-len, 0); fctx.lineTo(len, 0); fctx.stroke();
    } else {
      // tiny face-on spiral hint: core + 2 faint arms
      const a = 4 + 10 * rnd();  // spiral
      const g = fctx.createRadialGradient(0, 0, 0, 0, 0, a);
      g.addColorStop(0, `rgba(${tint[0]|0},${tint[1]|0},${tint[2]|0},${al * 1.1})`);
      g.addColorStop(0.35, `rgba(${tint[0]|0},${tint[1]|0},${tint[2]|0},${al * 0.35})`);
      g.addColorStop(1, `rgba(${tint[0]|0},${tint[1]|0},${tint[2]|0},0)`);
      fctx.fillStyle = g;
      fctx.beginPath(); fctx.arc(0, 0, a, 0, Math.PI * 2); fctx.fill();
      fctx.strokeStyle = `rgba(${tint[0]|0},${tint[1]|0},${tint[2]|0},${al * 0.45})`;
      fctx.lineWidth = 0.7;
      for (let arm = 0; arm < 2; arm++) {
        fctx.beginPath();
        for (let t = 0; t < 10; t++) {
          const ang = arm * Math.PI + t * 0.35;
          const rad = a * 0.25 + t * a * 0.08;
          const px = Math.cos(ang) * rad, py = Math.sin(ang) * rad * 0.7;
          if (t === 0) fctx.moveTo(px, py); else fctx.lineTo(px, py);
        }
        fctx.stroke();
      }
    }
    fctx.restore();
  }
  fctx.restore();

  // ---- composite beauty over field via sky matte
  const fimg = fctx.getImageData(0, 0, W, H);
  const fd = fimg.data;
  const bimg = tctx.getImageData(0, 0, W, H);
  const bd = bimg.data;
  const od = ctx.createImageData(W, H);
  const o = od.data;
  for (let i = 0, p = 0; i < N; i++, p += 4) {
    const s = sky[i], is = 1 - s;
    o[p] = bd[p] * is + fd[p] * s;
    o[p + 1] = bd[p + 1] * is + fd[p + 1] * s;
    o[p + 2] = bd[p + 2] * is + fd[p + 2] * s;
    o[p + 3] = 255;
  }
  ctx.putImageData(od, 0, 0);

  // ---- JWST star on civ core (over everything)
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.lineCap = 'round';
  jwstStar(ctx, sx, sy, 0.95, S * 1.15, [255, 236, 210]);
  for (let k = 1; k < stars.length; k++) {
    const st = stars[k];
    const x = (st.x / beauty.width) * W, y = (st.y / beauty.height) * H;
    if (x > 40 && x < W - 40 && y > 40 && y < H - 40)
      jwstStar(ctx, x, y, 0.25 * (st.k || 0.5), S * 0.5, [255, 236, 210]);
  }
  ctx.restore();

  // soft bloom of bright regions
  const bloomC = document.createElement('canvas');
  bloomC.width = W; bloomC.height = H;
  const bctx = bloomC.getContext('2d');
  bctx.filter = 'blur(6px)';
  bctx.drawImage(out, 0, 0);
  bctx.filter = 'blur(22px)';
  bctx.globalAlpha = 0.5;
  bctx.drawImage(out, 0, 0);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = 0.22;
  ctx.drawImage(bloomC, 0, 0);
  ctx.restore();

  // vignette
  const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.25, W / 2, H / 2, H * 0.85);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(0,0,0,0.28)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);

  // grain
  const gimg = ctx.getImageData(0, 0, W, H);
  const gd = gimg.data;
  for (let i = 0, p = 0; i < N; i++, p += 4) {
    const n = (rnd() - 0.5) * 10 + (rnd() - 0.5) * 4;
    const k = 0.55 + 0.45 * Math.sqrt(Math.min(1, (gd[p] + gd[p + 1] + gd[p + 2]) / 765));
    gd[p] = Math.min(255, Math.max(0, gd[p] + n * k));
    gd[p + 1] = Math.min(255, Math.max(0, gd[p + 1] + n * k * 0.9));
    gd[p + 2] = Math.min(255, Math.max(0, gd[p + 2] + n * k * 1.05));
  }
  ctx.putImageData(gimg, 0, 0);

  drawCaption(ctx, W, H, caption, fontFamily);
  // yield so the UI stays responsive on long jobs
  await new Promise((r) => setTimeout(r, 0));
  return out;
}

export { canvasToBlob, downscale };
