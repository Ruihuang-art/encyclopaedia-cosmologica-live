import { useEffect, useRef } from "react";

/**
 * Round 2 entry — title sequence renderer (Canvas 2D, hairline geometry, deterministic in time).
 *
 * One pure draw function of the sequence clock, so the same choreography plays in live (clock =
 * seconds since boot), cinema/watch (clock = show.t, seek-safe) and under the virtual recorder:
 *   void → a single hairline point ignites (lens flare) → graduated ring draws → Dyson-sphere
 *   lattice assembles around the point → the gift streaks in and strikes it (ping) → the
 *   Encyclopaedia sigil locks (counter-rotating rings, alien glyph ring, hexagram, film brackets)
 *   → civilization coordinates fan out on leader lines over faint star dust → decode: sigil rises
 *   above the title and its broken ring closes as the title locks (no progress bar) → enter: the
 *   camera pushes through the sigil's aperture while the void opens onto the star map.
 * If the decode starts early (skip) the remaining assembly stages fast-forward instead of popping.
 */

export type SeqClock = {
  now: number; // seconds on the sequence clock
  cues: readonly number[]; // story cue times (5)
  decodeAt: number; // −1 until decoding starts
  lockAt: number; // when the title has finished decoding (−1 unknown)
  enterAt: number; // −1 until the push starts
  holding?: boolean; // enter requested but the map is not ready yet
};

const GLYPHS = "ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟꛈꛉꛊꛋᛪᚡᚤᛩΔΛΞΦΨΩЖЮѢ";
const IVORY = "226,236,241";
const CYAN = "111,188,212";
const AUR = "143,227,207";
const EMBER = "226,164,99";

const cl = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const ss = (v: number) => {
  const x = cl(v);
  return x * x * (3 - 2 * x);
};
const out3 = (v: number) => 1 - (1 - cl(v)) ** 3;

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const LATS = [0, 0.38, -0.38, 0.8, -0.8] as const;
const R0 = rng(3000);
const DUST = Array.from({ length: 420 }, () => [R0() * 2 - 1, R0() * 2 - 1, R0(), R0()] as const);
const COORDS = Array.from({ length: 12 }, (_, i) => {
  // fan out over the flanks (clear of the title card above and the story line below)
  const side = i % 2 === 0 ? 1 : -1;
  const k = Math.floor(i / 2) / 5;
  const a0 = -0.36 * Math.PI + k * 0.5 * Math.PI + (R0() - 0.5) * 0.1;
  const a = side > 0 ? a0 : Math.PI - a0;
  const l = (R0() * 360).toFixed(1).padStart(5, "0");
  const b = ((R0() - 0.5) * 60).toFixed(1);
  return { a, r: 2.3 + R0() * 0.9, l, b, d: R0(), label: `${l} ${Number(b) >= 0 ? "+" : ""}${b}` };
});

/**
 * Colour strings are cached per (rgb, alpha/255): the draw issues ~1–2k fills/strokes a frame and
 * building a fresh `rgba(...)` string for each fed a major GC every few seconds (60–90 ms stalls).
 */
const RGBA = new Map<string, string[]>();
function rgba(rgb: string, a: number) {
  let row = RGBA.get(rgb);
  if (!row) RGBA.set(rgb, (row = new Array<string>(256)));
  const q = a <= 0 ? 0 : a >= 1 ? 255 : Math.round(a * 255);
  return (row[q] ??= `rgba(${rgb},${(q / 255).toFixed(3)})`);
}

let fontKey = -1;
let fontStr = "";
function monoFont(px: number) {
  const k = Math.round(px * 4);
  if (k !== fontKey) {
    fontKey = k;
    fontStr = `${k / 4}px "JetBrains Mono", ui-monospace, monospace`;
  }
  return fontStr;
}

export function drawTitle(ctx: CanvasRenderingContext2D, W: number, H: number, dpr: number, c: SeqClock, img?: HTMLImageElement | null): boolean {
  const { now, cues, decodeAt: D, enterAt: E } = c;
  const hair = Math.max(1, dpr * 0.85);
  // stage progress with fast-forward when the decode starts before a stage's cue
  const prog = (start: number, dur: number, k: number) => {
    let s = start;
    let d = dur;
    if (D >= 0 && D < s) {
      s = D + 0.12 * k;
      d = dur * 0.45;
    }
    return cl((now - s) / d);
  };
  const pe = E >= 0 ? Math.max(0, now - E) : 0;
  const entering = E >= 0;
  const bgA = entering ? 1 - ss((pe - 0.12) / 0.85) : 1;

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, W, H);
  if (bgA > 0.001) {
    ctx.fillStyle = `rgba(3,4,9,${bgA})`;
    ctx.fillRect(0, 0, W, H);
  }

  const S0 = Math.min(W, H) * 0.115;
  const pd = D >= 0 ? ss((now - D) / 1.5) : 0;
  const push = entering ? Math.exp(ss(pe / 2.1) ** 1.7 * 3.1) : 1;
  const fadeAll = entering ? 1 - ss((pe - 0.18) / 0.95) : 1;
  if (fadeAll <= 0.001 && bgA <= 0.001) return false;
  const S = S0 * (1 - 0.36 * pd) * push;
  const cx = W / 2;
  // on the push the sigil's core glides to the view centre, where the map emerges from a point
  const cy = H * (0.42 - 0.12 * pd) + (entering ? (H * 0.5 - H * (0.42 - 0.12 * pd)) * ss(pe / 0.8) : 0);
  const breathe = 0.93 + 0.07 * Math.sin(now * 1.3);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  let lastStroke = "";
  let lastW = -1;
  const stroke = (rgb: string, a: number, w = hair) => {
    const c = rgba(rgb, cl(a * fadeAll));
    if (c !== lastStroke) ctx.strokeStyle = lastStroke = c;
    if (w !== lastW) ctx.lineWidth = lastW = w;
  };
  const gradStroke = (g: CanvasGradient) => {
    ctx.strokeStyle = g;
    lastStroke = "";
  };

  // --- star dust: foreshadows the map; parallax outward on the push ---
  const pc = prog(cues[4] ?? 14, 3.0, 5);
  const dustA = (0.1 + 0.35 * pc + 0.15 * pd) * (entering ? 1 - ss(pe / 1.2) : 1);
  if (dustA > 0.01) {
    const dpush = entering ? Math.exp(ss(pe / 2.1) ** 1.5 * 1.4) : 1;
    for (const [x, y, s, tw] of DUST) {
      const px = cx + x * W * 0.55 * dpush;
      const py = H * 0.45 + y * H * 0.55 * dpush;
      const a = dustA * (0.25 + 0.75 * s) * (0.75 + 0.25 * Math.sin(now * (0.6 + tw) + tw * 40));
      ctx.fillStyle = rgba(s > 0.85 ? IVORY : CYAN, a * (s > 0.85 ? 0.9 : 0.5));
      const r = (0.5 + s * 0.9) * dpr;
      ctx.fillRect(px - r / 2, py - r / 2, r, r);
    }
  }

  // --- ignition: one hairline point, a lens flare ---
  const u0 = out3((now - 0.25) / 1.1);
  if (u0 > 0) {
    const flare = W * 0.36 * u0 * (1 - 0.65 * ss((now - 1.4) / 1.6)) * (entering ? 1 + pe * 3 : 1);
    const fg = ctx.createLinearGradient(cx - flare, cy, cx + flare, cy);
    fg.addColorStop(0, `rgba(${IVORY},0)`);
    fg.addColorStop(0.5, `rgba(${IVORY},${0.55 * fadeAll})`);
    fg.addColorStop(1, `rgba(${IVORY},0)`);
    gradStroke(fg);
    ctx.lineWidth = lastW = hair;
    ctx.beginPath();
    ctx.moveTo(cx - flare, cy);
    ctx.lineTo(cx + flare, cy);
    ctx.stroke();
    const vf = H * 0.05 * u0;
    const vg = ctx.createLinearGradient(cx, cy - vf, cx, cy + vf);
    vg.addColorStop(0, `rgba(${IVORY},0)`);
    vg.addColorStop(0.5, `rgba(${IVORY},${0.35 * fadeAll})`);
    vg.addColorStop(1, `rgba(${IVORY},0)`);
    gradStroke(vg);
    ctx.beginPath();
    ctx.moveTo(cx, cy - vf);
    ctx.lineTo(cx, cy + vf);
    ctx.stroke();
  }

  // --- outer graduated ring ---
  const p1 = prog(0.9, 2.3, 1);
  const R1 = S * 1.62;
  if (p1 > 0) {
    const rot = now * 0.02;
    stroke(IVORY, 0.62 * breathe);
    ctx.beginPath();
    ctx.arc(cx, cy, R1, -Math.PI / 2 + rot, -Math.PI / 2 + rot + Math.PI * 2 * out3(p1));
    ctx.stroke();
    const pt = cl((p1 - 0.35) / 0.65);
    for (let k = 0; k < 72; k++) {
      if (k / 72 > pt) break;
      const a = -Math.PI / 2 + rot + (k / 72) * Math.PI * 2;
      const L = k % 6 === 0 ? 0.07 : 0.028;
      stroke(k % 18 === 0 ? EMBER : IVORY, k % 6 === 0 ? 0.7 : 0.38);
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * R1, cy + Math.sin(a) * R1);
      ctx.lineTo(cx + Math.cos(a) * R1 * (1 + L), cy + Math.sin(a) * R1 * (1 + L));
      ctx.stroke();
    }
  }

  // --- Dyson-sphere lattice ---
  const p2 = prog(cues[1] ?? 3.4, 3.4, 2);
  const tilt = 0.4;
  const phi = now * 0.11;
  const ct = Math.cos(tilt);
  const st = Math.sin(tilt);
  const P = (x: number, y: number, z: number) => {
    const y2 = y * ct - z * st;
    const z2 = y * st + z * ct;
    return [cx + x * S, cy - y2 * S, z2] as const;
  };
  const N = 56;
  // meridian (kind 0, param al) or latitude (kind 1, param lat) ring; no per-point allocation
  const circle = (kind: 0 | 1, prm: number, frac: number, rgb: string, a: number) => {
    const n = Math.floor(N * frac);
    const ca = Math.cos(prm);
    const sa = Math.sin(prm);
    let px = 0, py = 0, pz = 0;
    for (let i = 0; i <= n; i++) {
      const t = (i / N) * Math.PI * 2;
      let x: number, y: number, z: number;
      if (kind === 0) {
        x = Math.sin(t) * ca;
        y = Math.cos(t);
        z = Math.sin(t) * sa;
      } else {
        x = Math.cos(t + phi) * ca;
        y = sa;
        z = Math.sin(t + phi) * ca;
      }
      const qx = cx + x * S;
      const qy = cy - (y * ct - z * st) * S;
      const qz = y * st + z * ct;
      if (i > 0) {
        stroke(rgb, a * (0.22 + 0.78 * ((pz + qz) * 0.25 + 0.5)));
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(qx, qy);
        ctx.stroke();
      }
      px = qx;
      py = qy;
      pz = qz;
    }
  };
  if (p2 > 0) {
    for (let k = 0; k < 8; k++) {
      const al = phi + (k * Math.PI) / 8;
      const f = out3(p2 * 1.5 - k * 0.06);
      if (f <= 0) continue;
      circle(0, al, f, CYAN, 0.62);
    }
    for (let k = 0; k < LATS.length; k++) {
      const f = out3(p2 * 1.4 - 0.25 - k * 0.07);
      if (f <= 0) continue;
      circle(1, LATS[k]!, f, k === 0 ? IVORY : CYAN, k === 0 ? 0.8 : 0.5);
    }
    // panel nodes at the lattice crossings (front-facing ones bright)
    const pn = cl((p2 - 0.55) / 0.45);
    if (pn > 0) {
      for (let k = 0; k < 8; k++) {
        const al = phi + (k * Math.PI) / 8;
        for (const lat of [0.38, -0.38, 0]) {
          for (const side of [1, -1]) {
            const r = Math.cos(lat);
            const q = P(side * r * Math.cos(al), Math.sin(lat), side * r * Math.sin(al));
            if (q[2] < -0.1) continue;
            const a = pn * (0.35 + 0.65 * q[2]) * breathe;
            ctx.fillStyle = rgba(IVORY, cl(a * fadeAll));
            const rr = 1.6 * dpr;
            ctx.fillRect(q[0] - rr / 2, q[1] - rr / 2, rr, rr);
          }
        }
      }
    }
  }

  // --- core star ---
  const coreA = u0 * (0.55 + 0.45 * p2) * fadeAll;
  if (coreA > 0) {
    const gr = (6 + 26 * p2) * dpr * Math.sqrt(push);
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, gr);
    g.addColorStop(0, `rgba(255,248,236,${coreA})`);
    g.addColorStop(0.18, `rgba(${IVORY},${coreA * 0.5})`);
    g.addColorStop(1, `rgba(${CYAN},0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, gr, 0, Math.PI * 2);
    ctx.fill();
  }

  // --- the gift: a streak strikes the sphere ---
  const c2 = cues[2] ?? 7.2;
  const travel = 1.9;
  const pg = prog(c2, travel, 3);
  const skipped = D >= 0 && D < c2;
  if (pg > 0 && pg < 1 && !skipped) {
    const u = pg * pg;
    const x0 = cx + W * 0.62;
    const y0 = cy - H * 0.62;
    const mx = cx + W * 0.08;
    const my = cy - H * 0.5;
    const at = (t: number) => [(1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * mx + t * t * cx, (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * my + t * t * cy] as const;
    let prev = at(Math.max(0, u - 0.28));
    for (let i = 1; i <= 24; i++) {
      const t = Math.max(0, u - 0.28) + (Math.min(u, 0.28) * i) / 24;
      const q = at(t);
      stroke(AUR, (i / 24) ** 2 * 0.9, hair * (0.6 + (i / 24) * 0.9));
      ctx.beginPath();
      ctx.moveTo(prev[0], prev[1]);
      ctx.lineTo(q[0], q[1]);
      ctx.stroke();
      prev = q;
    }
    const h = at(u);
    const g = ctx.createRadialGradient(h[0], h[1], 0, h[0], h[1], 10 * dpr);
    g.addColorStop(0, `rgba(240,255,250,${0.95 * fadeAll})`);
    g.addColorStop(1, `rgba(${AUR},0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(h[0], h[1], 10 * dpr, 0, Math.PI * 2);
    ctx.fill();
  }
  const impact = skipped ? -1 : now - (c2 + travel);
  if (impact > 0 && impact < 1.6) {
    const u = out3(impact / 1.6);
    stroke(AUR, (1 - u) * 0.8, hair * 1.2);
    ctx.beginPath();
    ctx.arc(cx, cy, S * (0.3 + 2.4 * u), 0, Math.PI * 2);
    ctx.stroke();
    stroke(IVORY, (1 - u) * 0.4);
    ctx.beginPath();
    ctx.arc(cx, cy, S * (0.2 + 1.5 * u), 0, Math.PI * 2);
    ctx.stroke();
  }

  // --- the Encyclopaedia sigil: counter-rotating rings + glyph ring ---
  const ps = prog(c2 + travel, 1.5, 4);
  const lock = c.lockAt >= 0 ? ss((now - c.lockAt) / 0.9) : 0;
  if (ps > 0) {
    // ring A: three broken arcs that close into a full circle when the title locks
    const RA = S * 1.22;
    const ra = now * 0.16;
    const gap = (1 - lock) * 0.5;
    stroke(AUR, 0.75 * ps * breathe, hair * (1 + 0.6 * lock));
    for (let k = 0; k < 3; k++) {
      const a0 = ra + (k * Math.PI * 2) / 3 + gap / 2;
      const span = ((Math.PI * 2) / 3 - gap) * out3(ps);
      ctx.beginPath();
      ctx.arc(cx, cy, RA, a0, a0 + span);
      ctx.stroke();
    }
    // ring B: hairline + micro ticks, counter-rotating
    const RB = S * 1.38;
    const rb = -now * 0.055;
    stroke(IVORY, 0.42 * ps);
    ctx.beginPath();
    ctx.arc(cx, cy, RB, 0, Math.PI * 2 * out3(ps));
    ctx.stroke();
    for (let k = 0; k < 120; k += 1) {
      if (k / 120 > ps) break;
      const a = rb + (k / 120) * Math.PI * 2;
      const L = k % 10 === 0 ? 0.045 : 0.018;
      stroke(IVORY, k % 10 === 0 ? 0.5 : 0.22);
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * RB, cy + Math.sin(a) * RB);
      ctx.lineTo(cx + Math.cos(a) * RB * (1 - L), cy + Math.sin(a) * RB * (1 - L));
      ctx.stroke();
    }
    // ring C: two ember arcs, slow
    const RC = S * 1.86;
    const rc = now * 0.035;
    stroke(EMBER, 0.55 * ps);
    for (let k = 0; k < 2; k++) {
      const a0 = rc + k * Math.PI;
      ctx.beginPath();
      ctx.arc(cx, cy, RC, a0, a0 + 0.7 * out3(ps));
      ctx.stroke();
    }
    // glyph ring: alien glyphs; they cycle while the signal is unread and settle on lock
    const n = 40;
    const RG = S * 1.5;
    const fs = Math.max(9 * dpr, S * 0.085);
    ctx.font = monoFont(fs);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const settle = Math.max(lock, D < 0 ? prog(cues[3] ?? 10.8, 1.6, 5) * (1 - ss((now - (cues[4] ?? 14)) / 1)) : 0);
    const cyc = Math.floor(now * (D >= 0 && lock < 1 ? 14 : 3));
    for (let k = 0; k < n; k++) {
      if (k / n > ps) break;
      const a = -now * 0.03 + (k / n) * Math.PI * 2;
      const ch = GLYPHS[(k * 7 + (settle > 0.5 ? 0 : cyc + k)) % GLYPHS.length]!;
      ctx.save();
      ctx.translate(cx + Math.cos(a) * RG, cy + Math.sin(a) * RG);
      ctx.rotate(a + Math.PI / 2);
      ctx.fillStyle = rgba(k % 10 === 0 ? EMBER : CYAN, cl((0.35 + 0.35 * settle) * fadeAll));
      ctx.fillText(ch, 0, 0);
      ctx.restore();
    }
  }

  // --- 《宇宙百科全书》: hexagram + film brackets lock ---
  const pb = prog(cues[3] ?? 10.8, 1.6, 5);
  if (pb > 0) {
    const RH = S * 1.38;
    const rh = -now * 0.055;
    stroke(IVORY, 0.36 * breathe);
    for (let tri = 0; tri < 2; tri++) {
      for (let e = 0; e < 3; e++) {
        const f = cl(pb * 3.2 - (tri * 3 + e) * 0.35);
        if (f <= 0) continue;
        const a0 = rh + tri * (Math.PI / 3) + (e * Math.PI * 2) / 3 - Math.PI / 2;
        const a1 = a0 + (Math.PI * 2) / 3;
        const x0 = cx + Math.cos(a0) * RH;
        const y0 = cy + Math.sin(a0) * RH;
        const x1 = cx + Math.cos(a1) * RH;
        const y1 = cy + Math.sin(a1) * RH;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x0 + (x1 - x0) * f, y0 + (y1 - y0) * f);
        ctx.stroke();
      }
    }
    const B = S * 2.05;
    const bl = S * 0.32 * out3(pb);
    stroke(IVORY, 0.55);
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]] as const) {
      ctx.beginPath();
      ctx.moveTo(cx + sx * B, cy + sy * (B - bl));
      ctx.lineTo(cx + sx * B, cy + sy * B);
      ctx.lineTo(cx + sx * (B - bl), cy + sy * B);
      ctx.stroke();
    }
    const flash = Math.exp(-(((now - (cues[3] ?? 10.8) - 0.9) / 0.35) ** 2)) * (D >= 0 && D < (cues[3] ?? 10.8) ? 0 : 1);
    if (flash > 0.01) {
      stroke(AUR, flash * 0.7, hair * 2);
      ctx.beginPath();
      ctx.arc(cx, cy, S * 1.22, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  // --- civilization coordinates on leader lines (story beat 5) ---
  const coordA = pc * (1 - pd);
  if (coordA > 0.01) {
    const fs = Math.max(9 * dpr, S0 * 0.085);
    ctx.font = monoFont(fs);
    ctx.textBaseline = "middle";
    COORDS.forEach((p, i) => {
      const f = cl(pc * 2.2 - i * 0.09);
      if (f <= 0) return;
      const r0 = S * 2.08;
      const r1 = S * p.r;
      const ca = Math.cos(p.a);
      const sa = Math.sin(p.a);
      const x0 = cx + ca * r0;
      const y0 = cy + sa * r0;
      const x1 = cx + ca * (r0 + (r1 - r0) * out3(f));
      const y1 = cy + sa * (r0 + (r1 - r0) * out3(f));
      stroke(CYAN, 0.45 * coordA);
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
      if (f >= 1) {
        const tw = 0.7 + 0.3 * Math.sin(now * 2 + i);
        ctx.fillStyle = rgba(i % 4 === 0 ? EMBER : IVORY, cl(coordA * tw * fadeAll));
        ctx.beginPath();
        ctx.arc(x1, y1, 1.8 * dpr, 0, Math.PI * 2);
        ctx.fill();
        ctx.textAlign = ca >= 0 ? "left" : "right";
        ctx.fillStyle = rgba(IVORY, cl(0.5 * coordA * fadeAll));
        ctx.fillText(p.label, x1 + (ca >= 0 ? 8 : -8) * dpr, y1);
      }
    });
  }

  // --- brand mark wakes in the core when decoding starts (tear, then steady) ---
  if (img && img.complete && img.naturalWidth > 0 && D >= 0) {
    const u = cl((now - D - 0.3) / 1.2);
    if (u > 0) {
      const sz = S * 0.62;
      const a = u * fadeAll * (entering ? 1 - ss(pe / 0.5) : 1);
      const slices = 7;
      for (let i = 0; i < slices; i++) {
        const jitter = (1 - u) * Math.sin(now * 37 + i * 9.1) * sz * 0.25;
        const sy = (img.naturalHeight / slices) * i;
        const sh = img.naturalHeight / slices;
        ctx.globalAlpha = cl(a * (u < 1 ? 0.6 + 0.4 * Math.sin(now * 23 + i) ** 2 : 1));
        ctx.drawImage(img, 0, sy, img.naturalWidth, sh, cx - sz / 2 + jitter, cy - sz / 2 + (sz / slices) * i, sz, sz / slices + 0.5);
      }
      ctx.globalAlpha = 1;
    }
  }

  // --- hold: if the map is not ready yet when entering is requested, the sigil breathes ---
  if (c.holding) {
    stroke(AUR, 0.35 + 0.3 * Math.sin(now * 3), hair);
    ctx.beginPath();
    ctx.arc(cx, cy, S * (1.05 + 0.03 * Math.sin(now * 3)), 0, Math.PI * 2);
    ctx.stroke();
  }

  // --- enter: bloom through the aperture ---
  if (entering && pe < 0.6) {
    const f = Math.exp(-((pe / 0.22) ** 2));
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, S * 2.4);
    g.addColorStop(0, `rgba(255,250,240,${0.55 * f})`);
    g.addColorStop(1, `rgba(${AUR},0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, S * 2.4, 0, Math.PI * 2);
    ctx.fill();
  }
  return true;
}

/** Full-bleed canvas that redraws the title sequence every animation frame from `clock()`. */
export function TitleCanvas({ clock, className = "" }: { clock: () => SeqClock | null; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const clockRef = useRef(clock);
  clockRef.current = clock;
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const img = new Image();
    img.src = "/brand/mark.png";
    // Pre-rasterise the glyph ring (runes / Cyrillic / Vai fall back to system fonts): the first
    // fillText of these at ~9 s otherwise costs a ~100 ms font-fallback + glyph-raster frame.
    const warm = () => {
      try {
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const s0 = Math.min(cv.clientWidth * dpr, cv.clientHeight * dpr) * 0.115;
        const oc = document.createElement("canvas");
        oc.width = 64;
        oc.height = 64;
        const o = oc.getContext("2d");
        if (!o) return;
        const sizes = new Set([Math.max(9 * dpr, s0 * 0.085), Math.max(9 * dpr, s0 * 0.64 * 0.085), 9 * dpr]);
        for (const fs of sizes) {
          o.font = monoFont(fs);
          for (const ch of GLYPHS) o.fillText(ch, 8, 32);
          o.fillText("0123456789.+- ", 8, 32);
        }
      } catch {
        /* best effort */
      }
    };
    warm();
    void document.fonts?.load(`16px "JetBrains Mono"`, GLYPHS).then(warm, () => {});
    let raf = 0;
    let blank = false;
    const frame = () => {
      raf = requestAnimationFrame(frame);
      const c = clockRef.current();
      if (!c) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = Math.round(cv.clientWidth * dpr);
      const h = Math.round(cv.clientHeight * dpr);
      if (!w || !h) return;
      if (cv.width !== w || cv.height !== h) {
        cv.width = w;
        cv.height = h;
        blank = false;
      }
      // once fully faded the canvas stays mounted but idle (no per-frame full-screen clear)
      if (blank && c.enterAt >= 0 && c.now - c.enterAt > 1.5) return;
      blank = !drawTitle(ctx, w, h, dpr, c, img);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={ref} className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} aria-hidden />;
}
