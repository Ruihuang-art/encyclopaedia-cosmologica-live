/**
 * ui17 archive-card image: ONE designed portrait card (1242×2208, phone-sized) per claim, composed on
 * a canvas in the kiosk at archive time and PUT to /api/card/<code>.jpg (the archive card's QR).
 * Content: the visitor's civ exactly as rendered (a frame grabbed from the full-quality create page,
 * scaled + centre-cropped only — no edits), coordinates, the site logo (/brand/mark.png +
 * 《宇宙百科全书》 ENCYCLOPAEDIA COSMOLOGICA), discoverer, discovery time and code. Thin-line HUD.
 */
export const CARD_W = 1242;
export const CARD_H = 2208;

export type CardData = {
  code: string;
  coords: { l: string; b: string; dist: string };
  who: string;
  when: string;
  /** the civ render (canvas / image); null → a quiet placeholder field */
  render: CanvasImageSource | null;
  renderW?: number;
  renderH?: number;
};

const C = {
  bg0: "#02050a",
  ivory: "#e9f1f4",
  cyan: "#9fc9da",
  cyanHot: "#cfe9f3",
  muted: "rgba(159,201,218,0.55)",
  hair: "rgba(169,203,217,0.38)",
  amber: "#e2a463",
  amberHot: "#f0b878",
};
const SANS =
  '"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans SC","Noto Sans CJK SC",system-ui,sans-serif';
const DISP = `"Galactica","AlienRunic",${SANS}`;
const MONO = `"Galactica","AlienRunic",ui-monospace,Menlo,monospace`;

function loadImg(src: string): Promise<HTMLImageElement | null> {
  return new Promise((res) => {
    const i = new Image();
    i.onload = () => res(i);
    i.onerror = () => res(null);
    i.src = src;
  });
}

type Ctx = CanvasRenderingContext2D & { letterSpacing?: string };
function text(
  g: Ctx,
  s: string,
  x: number,
  y: number,
  font: string,
  color: string,
  opts: { track?: number; align?: CanvasTextAlign; base?: CanvasTextBaseline } = {},
) {
  g.font = font;
  g.fillStyle = color;
  g.textAlign = opts.align ?? "left";
  g.textBaseline = opts.base ?? "alphabetic";
  if ("letterSpacing" in g) g.letterSpacing = `${opts.track ?? 0}px`;
  g.fillText(s, x, y);
  if ("letterSpacing" in g) g.letterSpacing = "0px";
}
const line = (g: Ctx, pts: number[], color: string, w = 1.5) => {
  g.beginPath();
  g.moveTo(pts[0]!, pts[1]!);
  for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i]!, pts[i + 1]!);
  g.strokeStyle = color;
  g.lineWidth = w;
  g.stroke();
};

export async function composeArchiveCard(d: CardData): Promise<Blob | null> {
  try {
    await document.fonts?.ready;
  } catch {
    /* fonts optional */
  }
  const cv = document.createElement("canvas");
  cv.width = CARD_W;
  cv.height = CARD_H;
  const g = cv.getContext("2d") as Ctx | null;
  if (!g) return null;
  const W = CARD_W;
  const M = 72; // outer margin

  // ground: deep space, faint vertical falloff
  const bg = g.createLinearGradient(0, 0, 0, CARD_H);
  bg.addColorStop(0, "#040912");
  bg.addColorStop(0.55, C.bg0);
  bg.addColorStop(1, "#03070d");
  g.fillStyle = bg;
  g.fillRect(0, 0, W, CARD_H);
  // a few fixed faint stars (deterministic per code)
  let h = 0;
  for (const ch of d.code) h = Math.imul(h ^ ch.charCodeAt(0), 0x9e3779b1) >>> 0 || 1;
  const rnd = () => ((h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d) >>> 0 || 7), (h % 10000) / 10000);
  for (let i = 0; i < 140; i++) {
    const y = rnd() < 0.5 ? rnd() * 240 : 1520 + rnd() * 680;
    g.fillStyle = `rgba(210,228,236,${(0.15 + rnd() * 0.45).toFixed(2)})`;
    g.fillRect(rnd() * W, y, rnd() < 0.9 ? 1.5 : 2.5, rnd() < 0.9 ? 1.5 : 2.5);
  }

  // outer hairline frame + bright corner Ls + side ticks
  g.strokeStyle = C.hair;
  g.lineWidth = 1.5;
  g.strokeRect(36.5, 36.5, W - 73, CARD_H - 73);
  const L = 64;
  for (const [x, y, sx, sy] of [
    [36, 36, 1, 1],
    [W - 36, 36, -1, 1],
    [W - 36, CARD_H - 36, -1, -1],
    [36, CARD_H - 36, 1, -1],
  ] as const)
    line(g, [x, y + sy * L, x, y, x + sx * L, y], "rgba(234,242,246,0.9)", 2.5);
  for (let y = 300; y < CARD_H - 300; y += 28) {
    const big = (y - 300) % 140 === 0;
    line(g, [36, y, 36 + (big ? 16 : 7), y], "rgba(159,201,218,0.32)", 1.2);
    line(g, [W - 36, y, W - 36 - (big ? 16 : 7), y], "rgba(159,201,218,0.32)", 1.2);
  }

  // header: logo mark + wordmark, archive tag + code
  const mark = await loadImg("/brand/mark.png");
  const hy = 112;
  if (mark) g.drawImage(mark, M, hy - 8, 96, (96 * mark.height) / Math.max(1, mark.width));
  text(g, "宇宙百科全书", M + 120, hy + 44, `500 46px ${SANS}`, C.ivory, { track: 8 });
  text(g, "ENCYCLOPAEDIA COSMOLOGICA", M + 122, hy + 82, `400 19px ${DISP}`, C.cyan, { track: 6 });
  text(g, "文明档案 · ARCHIVE", W - M, hy + 30, `400 20px ${DISP}`, C.amberHot, {
    track: 5,
    align: "right",
  });
  text(g, d.code, W - M, hy + 74, `400 26px ${MONO}`, C.cyanHot, { track: 4, align: "right" });
  line(g, [M, 252, W - M, 252], "rgba(169,203,217,0.28)", 1.2);
  line(g, [M, 252, M + 160, 252], C.amber, 2.5);

  // render window (square, centre crop of the captured frame — scaled only)
  const rx = M;
  const ry = 300;
  const rw = W - 2 * M;
  const rh = rw; // 1098 × 1098
  g.fillStyle = "#000";
  g.fillRect(rx, ry, rw, rh);
  if (d.render) {
    const sw = d.renderW ?? (d.render as HTMLCanvasElement).width;
    const sh = d.renderH ?? (d.render as HTMLCanvasElement).height;
    const s = Math.max(rw / sw, rh / sh);
    const cw = rw / s;
    const ch = rh / s;
    g.imageSmoothingQuality = "high";
    g.drawImage(d.render, (sw - cw) / 2, (sh - ch) / 2, cw, ch, rx, ry, rw, rh);
  } else {
    const rg = g.createRadialGradient(W / 2, ry + rh * 0.48, 10, W / 2, ry + rh * 0.48, rw * 0.6);
    rg.addColorStop(0, "rgba(111,182,207,0.22)");
    rg.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = rg;
    g.fillRect(rx, ry, rw, rh);
  }
  // edge vignette for the HUD labels only (the subject stays untouched in the middle)
  const vg = g.createLinearGradient(0, ry, 0, ry + 120);
  vg.addColorStop(0, "rgba(2,5,10,0.55)");
  vg.addColorStop(1, "rgba(2,5,10,0)");
  g.fillStyle = vg;
  g.fillRect(rx, ry, rw, 120);
  g.strokeStyle = "rgba(169,203,217,0.45)";
  g.lineWidth = 1.5;
  g.strokeRect(rx + 0.75, ry + 0.75, rw - 1.5, rh - 1.5);
  const k = 46;
  for (const [x, y, sx, sy] of [
    [rx, ry, 1, 1],
    [rx + rw, ry, -1, 1],
    [rx + rw, ry + rh, -1, -1],
    [rx, ry + rh, 1, -1],
  ] as const)
    line(
      g,
      [x + sx * -10, y + sy * k, x + sx * -10, y + sy * -10, x + sx * k, y + sy * -10],
      C.ivory,
      2,
    );
  // corner reticles + boresight caret
  for (const [x, y] of [
    [rx + 54, ry + 54],
    [rx + rw - 54, ry + 54],
    [rx + rw - 54, ry + rh - 54],
    [rx + 54, ry + rh - 54],
  ] as const) {
    line(g, [x - 13, y, x - 5, y], "rgba(211,224,231,0.55)", 1.4);
    line(g, [x + 5, y, x + 13, y], "rgba(211,224,231,0.55)", 1.4);
    line(g, [x, y - 13, x, y - 5], "rgba(211,224,231,0.55)", 1.4);
    line(g, [x, y + 5, x, y + 13], "rgba(211,224,231,0.55)", 1.4);
  }
  line(g, [W / 2 - 12, ry - 18, W / 2, ry - 6, W / 2 + 12, ry - 18], C.amberHot, 2);
  text(g, "实时渲染 · FIRST LIGHT", rx + 36, ry + 54, `400 20px ${DISP}`, "rgba(207,233,243,0.9)", {
    track: 4,
  });
  text(
    g,
    `${d.coords.l} ${d.coords.b}`,
    rx + rw - 36,
    ry + 54,
    `400 20px ${MONO}`,
    "rgba(207,233,243,0.85)",
    {
      track: 3,
      align: "right",
    },
  );

  // data block
  let y = ry + rh + 112;
  text(g, "发现者 · DISCOVERER", M, y, `400 20px ${DISP}`, C.muted, { track: 5 });
  y += 78;
  text(g, d.who, M, y, `500 68px ${SANS}`, C.ivory, { track: 6 });
  y += 44;
  line(g, [M, y, W - M, y], "rgba(169,203,217,0.25)", 1.2);
  line(g, [M, y, M + 96, y], C.amber, 2.5);
  const rows: [string, string, string][] = [
    ["坐标", "GALACTIC L / B", `${d.coords.l}  ${d.coords.b}`],
    ["距离", "DISTANCE", d.coords.dist],
    ["发现于", "DISCOVERED", d.when || "—"],
    ["档案编号", "ARCHIVE CODE", d.code],
  ];
  y += 30;
  for (const [cn, en, v] of rows) {
    y += 76;
    text(g, cn, M, y, `400 28px ${SANS}`, C.cyan, { track: 4 });
    text(g, en, M, y + 30, `400 15px ${DISP}`, C.muted, { track: 4 });
    text(g, v, W - M, y + 8, `400 36px ${MONO}`, C.cyanHot, { track: 3, align: "right" });
    line(g, [M, y + 52, W - M, y + 52], "rgba(169,203,217,0.14)", 1);
  }

  // footer
  const fy = CARD_H - 120;
  line(g, [M, fy - 52, W - M, fy - 52], "rgba(169,203,217,0.25)", 1.2);
  text(
    g,
    "文明观测站 · 你发现的文明已写入宇宙档案",
    M,
    fy,
    `400 24px ${SANS}`,
    "rgba(233,241,244,0.78)",
    { track: 3 },
  );
  text(g, "3D 模型由 Tripo 生成", W - M, fy, `400 20px ${SANS}`, "rgba(159,201,218,0.6)", {
    track: 2,
    align: "right",
  });
  text(
    g,
    "ENCYCLOPAEDIA COSMOLOGICA · STUDIO",
    M,
    fy + 38,
    `400 15px ${DISP}`,
    "rgba(159,201,218,0.45)",
    { track: 5 },
  );

  return new Promise((res) => cv.toBlob((b) => res(b), "image/jpeg", 0.92));
}

/** compose + store; resolves to the same-origin path once stored */
export async function storeArchiveCard(d: CardData): Promise<string | null> {
  const blob = await composeArchiveCard(d);
  if (!blob) return null;
  const path = `/api/card/${d.code}.jpg`;
  const r = await fetch(path, {
    method: "PUT",
    headers: { "content-type": "image/jpeg" },
    body: blob,
  });
  return r.ok ? path : null;
}
