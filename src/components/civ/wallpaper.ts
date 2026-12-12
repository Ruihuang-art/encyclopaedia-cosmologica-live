/**
 * Telescope wallpaper job (hero-on-stars): same seed → 猪's demo at hero view (optional wider FOV
 * so the whole structure fits) → beauty frame + star positions → composeHeroOnStars keeps his
 * structure+nebula pixel-exact, fills only empty black sky with a denser starfield, replaces the
 * crude horizontal 3D flare with JWST 6+2 spikes + soft bloom. Wallpaper/thumbnail only — live
 * 3D panel untouched. Cached on the kiosk by seed (WALL_VERSION bump invalidates old files).
 */
import { canvasToBlob, downscale } from "./jwst.js";
import { composeHeroOnStars } from "./heroOnStars.js";
import { applyHeroView, demoReady, demoSrc, grabFrame, hideHud, hookOf } from "./pigDemo";

export type WallCaption = { name: string; coords: string; discoverer: string };
export type Wallpaper = {
  thumb: string;
  full: string;
  width: number;
  height: number;
  cached: boolean;
};
export type CivCapture = {
  beauty: HTMLCanvasElement;
  alpha: Uint8Array;
  width: number;
  height: number;
  stars: { x: number; y: number; k: number; occ: number }[];
};

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

type Obj3 = { visible: boolean; isSprite?: boolean; children?: Obj3[] };
type V3 = {
  clone(): V3;
  project(c: unknown): V3;
  x: number;
  y: number;
  z: number;
  fromArray?(a: number[]): V3;
};
type FullHook = {
  scene: Obj3 & { background: unknown };
  camera: unknown;
  renderer: {
    setRenderTarget(t: null): void;
    setClearColor(c: number, a: number): void;
    render(s: unknown, c: unknown): void;
    domElement: HTMLCanvasElement;
  };
  starHalo?: Obj3;
  starCore?: Obj3;
  jetGroup?: Obj3;
  starPos?: V3;
  getNebula?: () => { root?: Obj3 } | null;
  getConfig?: () => { stars?: { center: number[]; radius: number }[] } | null;
  getStarOcc?: () => number;
};

/**
 * Coverage alpha of his structure: render his scene twice directly (no composer) with the nebula
 * volume, star sprites and jets hidden — clear black, then clear white. Opaque structure pixels
 * match; sky pixels differ by 255 → alpha = 1 − (white − black) / 255. Restores everything.
 */
function structureAlpha(h: FullHook, w: number, hgt: number): Uint8Array | null {
  const { renderer, scene, camera } = h;
  const hide: Obj3[] = [];
  const neb = h.getNebula?.();
  for (const o of [neb?.root, h.starHalo, h.starCore, h.jetGroup]) if (o) hide.push(o);
  for (const o of scene.children ?? []) if (o.isSprite) hide.push(o);
  const vis = hide.map((o) => o.visible);
  const bg = scene.background;
  const grab = () => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = hgt;
    const x = c.getContext("2d", { willReadFrequently: true })!;
    x.drawImage(renderer.domElement, 0, 0, w, hgt);
    return x.getImageData(0, 0, w, hgt).data;
  };
  try {
    hide.forEach((o) => (o.visible = false));
    scene.background = null;
    renderer.setRenderTarget(null);
    renderer.setClearColor(0x000000, 1);
    renderer.render(scene, camera);
    const k = grab();
    renderer.setClearColor(0xffffff, 1);
    renderer.render(scene, camera);
    const wt = grab();
    const a = new Uint8Array(w * hgt);
    for (let i = 0, j = 0; i < a.length; i++, j += 4) {
      const diff = (wt[j]! - k[j]! + (wt[j + 1]! - k[j + 1]!) + (wt[j + 2]! - k[j + 2]!)) / 3;
      a[i] = Math.max(0, Math.min(255, 255 - diff));
    }
    return a;
  } catch {
    return null;
  } finally {
    hide.forEach((o, i) => (o.visible = vis[i]!));
    scene.background = bg;
    renderer.setClearColor(0x000000, 1); // his own clear colour (main.js: pure black)
  }
}

/** his star(s) projected to frame pixels (primary first) */
function starPixels(h: FullHook, w: number, hgt: number) {
  const out: { x: number; y: number; k: number; occ: number }[] = [];
  const proj = (v: V3 | null | undefined, k: number) => {
    if (!v) return;
    const p = v.clone().project(h.camera);
    if (p.z > 1 || p.x < -1.2 || p.x > 1.2 || p.y < -1.2 || p.y > 1.2) return;
    out.push({
      x: ((p.x + 1) / 2) * w,
      y: ((1 - p.y) / 2) * hgt,
      k,
      occ: out.length ? 0 : Number(h.getStarOcc?.() ?? 0) || 0,
    });
  };
  proj(h.starPos, 1);
  const cfg = h.getConfig?.();
  const r0 = cfg?.stars?.[0]?.radius || 1;
  if (h.starPos && cfg?.stars && cfg.stars.length > 1) {
    for (const st of cfg.stars.slice(1)) {
      const v = h.starPos.clone();
      if (v.fromArray)
        proj(v.fromArray(st.center), Math.max(0.35, Math.min(1, (st.radius / r0) * 0.9)));
    }
  }
  return out;
}

/** Load his page for `seed` hidden at w×h CSS px (his pixel ratio cap is 1 → w×h pixels). */
export async function captureCiv(
  seed: number,
  w: number,
  h: number,
  signal?: AbortSignal,
  opts?: { fovk?: number; ver?: string },
): Promise<CivCapture | null> {
  const f = document.createElement("iframe");
  f.src = demoSrc(seed, { ver: opts?.ver, quality: "full" });
  f.tabIndex = -1;
  f.setAttribute("aria-hidden", "true");
  // inside the viewport (offscreen iframes may be throttled) but invisible and inert
  f.style.cssText = `position:fixed;left:0;top:0;width:${w}px;height:${h}px;border:0;opacity:0;pointer-events:none;z-index:-1;`;
  document.body.appendChild(f);
  try {
    const t0 = Date.now();
    while (!demoReady(f)) {
      if (signal?.aborted || Date.now() - t0 > 180000) return null;
      hideHud(f);
      await sleep(300);
    }
    hideHud(f);
    const hook = hookOf(f);
    if (hook) hook.controls.autoRotate = false; // hold the hero view for the exposure
    applyHeroView(f, { fovk: opts?.fovk ?? 1 });
    // a few of his frames on the final camera (damping settles), then take one
    for (let i = 0; i < 4; i++)
      await new Promise((r) => f.contentWindow?.requestAnimationFrame(() => r(null)));
    if (signal?.aborted) return null;
    const beauty = await grabFrame(f);
    if (!beauty || beauty.width < w * 0.98) return null;
    // alpha + star positions inside one of his frames (right after his render, same task)
    const full = hook as unknown as FullHook | null;
    const extra = await new Promise<{ alpha: Uint8Array | null; stars: CivCapture["stars"] }>(
      (res) => {
        f.contentWindow?.requestAnimationFrame(() => {
          if (!full?.renderer || !full.scene) return res({ alpha: null, stars: [] });
          res({
            alpha: structureAlpha(full, beauty.width, beauty.height),
            stars: starPixels(full, beauty.width, beauty.height),
          });
        });
      },
    );
    const alpha = extra.alpha ?? lumaAlpha(beauty);
    return { beauty, alpha, width: beauty.width, height: beauty.height, stars: extra.stars };
  } finally {
    f.remove();
  }
}

/** fallback (older snapshot without renderer/scene on the hook): soft luminance key */
function lumaAlpha(c: HTMLCanvasElement): Uint8Array {
  const d = c
    .getContext("2d", { willReadFrequently: true })!
    .getImageData(0, 0, c.width, c.height).data;
  const a = new Uint8Array(c.width * c.height);
  for (let i = 0, j = 0; i < a.length; i++, j += 4)
    a[i] = Math.min(255, (d[j]! + d[j + 1]! + d[j + 2]!) * 0.5);
  return a;
}

export const wallUrl = (seed: number, kind: "full" | "thumb") =>
  `/api/wallpaper/${seed >>> 0}${kind === "thumb" ? ".thumb" : ""}.jpg`;

/** Already rendered on this kiosk? (thumb probe; tiny) */
export async function probeWallpaper(seed: number): Promise<Wallpaper | null> {
  try {
    const r = await fetch(wallUrl(seed, "thumb"), { cache: "no-store" });
    if (!r.ok) return null;
    await r.arrayBuffer();
    return {
      thumb: wallUrl(seed, "thumb"),
      full: wallUrl(seed, "full"),
      width: 0,
      height: 0,
      cached: true,
    };
  } catch {
    return null;
  }
}

async function put(seed: number, kind: "full" | "thumb", blob: Blob): Promise<boolean> {
  try {
    const r = await fetch(wallUrl(seed, kind), {
      method: "PUT",
      headers: { "content-type": "image/jpeg" },
      body: blob,
    });
    return r.ok;
  } catch {
    return false;
  }
}

function pageFont(): string {
  try {
    return getComputedStyle(document.body).fontFamily || "sans-serif";
  } catch {
    return "sans-serif";
  }
}

/** Render, compose and cache one wallpaper. Returns null if cancelled. */
export async function renderWallpaper(
  seed: number,
  caption: WallCaption,
  {
    sizes = [
      [3840, 2160],
      [1920, 1080],
    ] as [number, number][],
    upload = true,
    signal,
    civFrac = 0.42,
    ver,
  }: {
    sizes?: [number, number][];
    upload?: boolean;
    signal?: AbortSignal;
    civFrac?: number;
    /** render build of the claim (pigDemo RenderVer) */
    ver?: string;
  } = {},
): Promise<Wallpaper | null> {
  let civ: CivCapture | null = null;
  let W = 0;
  let H = 0;
  // full-frame hero beauty (not a small civ crop). fovk 1.7 = same camera, wider FOV.
  for (const [w, h] of sizes) {
    if (signal?.aborted) return null;
    const cw = Math.min(1920, w);
    const ch = Math.round((cw * 9) / 16);
    civ = await captureCiv(seed, cw, ch, signal, { fovk: 1.7, ver });
    if (civ) {
      W = w;
      H = h;
      break;
    }
  }
  if (!civ || signal?.aborted) return null;
  const out: HTMLCanvasElement = await composeHeroOnStars({
    W,
    H,
    seed,
    beauty: civ.beauty,
    stars: civ.stars,
    caption: { code: caption.name, coords: caption.coords, discoverer: caption.discoverer },
    fontFamily: pageFont(),
  });
  if (signal?.aborted) return null;
  const full: Blob | null = await canvasToBlob(out, "image/jpeg", 0.92);
  const thumbBlob: Blob | null = await canvasToBlob(downscale(out, 640), "image/jpeg", 0.86);
  if (!full || !thumbBlob) return null;
  const width = out.width;
  const height = out.height;
  if (upload) {
    const okFull = await put(seed, "full", full);
    const okThumb = okFull && (await put(seed, "thumb", thumbBlob));
    if (okFull && okThumb)
      return {
        thumb: wallUrl(seed, "thumb"),
        full: wallUrl(seed, "full"),
        width,
        height,
        cached: true,
      };
  }
  return {
    thumb: URL.createObjectURL(thumbBlob),
    full: URL.createObjectURL(full),
    width,
    height,
    cached: false,
  };
}
