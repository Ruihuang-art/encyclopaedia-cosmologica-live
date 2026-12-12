import { useEffect, useRef, useState, type ReactNode } from "react";
import { DecodeText } from "@/components/hud/DecodeText";
import { Mark, PlateStroke } from "@/components/hud/PlateFrame";
import {
  clearArchiveNotify,
  looksLikeEmail,
  rememberArchiveNotify,
} from "@/lib/archive-notify";
import type { ClaimView } from "@/lib/claims";
import { mapAnchor } from "@/lib/map-lite";
import { CARD_QR, cardQrUrl } from "@/lib/studio-config";
import { discoveryTime, ThumbSlot } from "./CivDossier";
import { demoSrc, hideHud } from "@/components/civ/pigDemo";
import { useQrPath } from "./TripoCredit";

/**
 * Keeps an absolutely positioned box beside the map anchor + a hairline leader from the marker to
 * the box. ui13: driven from the map's render loop (mapAnchor.listeners, called right after the
 * projection in the same frame as the WebGL draw) — the card never trails its marker by a frame;
 * the box size comes from a ResizeObserver (no offsetWidth reads per frame → no forced layout
 * while DecodeText rewrites text). Transform + `d` attribute writes only, and only on change.
 * The box goes right of the marker, or left if it would leave the screen; clamped clear of the
 * heading tape (top) and the bottom HUD row.
 */
function useAnchorFollow(
  box: React.RefObject<HTMLDivElement | null>,
  lead: React.RefObject<SVGPathElement | null>,
  dot: React.RefObject<SVGGElement | null>,
) {
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let lx = -1;
    let ly = -1;
    let lw = -1;
    let lh = -1;
    let w = el.offsetWidth;
    let h = el.offsetHeight;
    let W = window.innerWidth;
    let H = window.innerHeight;
    const place = () => {
      const ax = mapAnchor.ok ? mapAnchor.x : W * 0.36;
      const ay = mapAnchor.ok ? mapAnchor.y : H * 0.46;
      // sub-pixel changes are invisible: skip them (the idle map re-projects every frame)
      if (Math.abs(ax - lx) < 0.25 && Math.abs(ay - ly) < 0.25 && w === lw && h === lh) return;
      lx = ax;
      ly = ay;
      lw = w;
      lh = h;
      const gap = Math.max(56, W * 0.034);
      const right = ax + gap + w <= W - W * 0.025;
      // clamp inside the viewport (the camera may still be settling when the card appears)
      const mxL = W * 0.02;
      const x = Math.max(mxL, Math.min(W - w - mxL, right ? ax + gap : ax - gap - w));
      const top = H * 0.075;
      const bottom = H - H * 0.13;
      const y = Math.max(top, Math.min(bottom - h, ay - h * 0.32));
      el.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`;
      const side = right ? "r" : "l";
      if (el.dataset.side !== side) el.dataset.side = side;
      // leader: marker → short diagonal → horizontal run into the card's near edge (at a row)
      const ex = right ? x : x + w;
      const ey = Math.max(y + 28, Math.min(y + h - 28, ay));
      const mx = ax + (right ? 1 : -1) * Math.min(gap * 0.45, Math.abs(ey - ay) + 14);
      lead.current?.setAttribute(
        "d",
        `M${ax.toFixed(1)} ${ay.toFixed(1)}L${mx.toFixed(1)} ${ey.toFixed(1)}L${ex.toFixed(1)} ${ey.toFixed(1)}`,
      );
      dot.current?.setAttribute("transform", `translate(${ax.toFixed(1)} ${ay.toFixed(1)})`);
    };
    const ro = new ResizeObserver(() => {
      w = el.offsetWidth;
      h = el.offsetHeight;
      place();
    });
    ro.observe(el);
    const onResize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      place();
    };
    window.addEventListener("resize", onResize);
    mapAnchor.listeners.add(place);
    place();
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", onResize);
      mapAnchor.listeners.delete(place);
    };
  }, [box, lead, dot]);
}

/**
 * Map-anchored archive card (ui12). `carousel`: the attract loop's card at each claimed civ
 * (thumbnail, coordinates, discoverer, time). `archive`: the visitor's new card after the 建档
 * ceremony — same fields, amber, plus the 扫码保存你的档案卡 slot (`data-slot="qr-slot"`): a pending
 * state (hairline QR frame, 档案卡生成中) until the composed archive-card image is stored, then a real
 * QR of cardQrUrl(code) and a preview of the card image in the thumbnail slot. No auto names.
 * After 建立档案 the card is centered and one step larger than the corner chip (not a full-screen
 * page). The departure line stays on one line. The left field is this civ's own view. Empty email
 * still finishes the card.
 */
export function MapCard({
  view,
  variant,
  thumb,
  still,
  onClose,
  onTouch,
  onView,
  cardImg = null,
}: {
  /** ui17: stored archive-card image (same-origin path) — preview + QR once present */
  cardImg?: string | null;
  view: ClaimView;
  variant: "carousel" | "archive";
  thumb?: string | null;
  still?: string;
  onClose?: () => void;
  onTouch?: () => void;
  /** ui13: open the read-only live 3D view of this claim (进入观测) */
  onView?: () => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const lead = useRef<SVGPathElement>(null);
  const dot = useRef<SVGGElement>(null);
  useAnchorFollow(box, lead, dot);
  // The QR is the save link for this archive (the stored card image), not a decoration,
  // and it does not wait on the image upload.
  const qrUrl = variant === "archive" && CARD_QR.enabled ? cardQrUrl(view.code) : null;
  const qr = useQrPath(qrUrl);
  const archive = variant === "archive";
  const who = view.nickname?.trim() || "匿名观测者";
  const when = discoveryTime(view.createdAt);
  const thumbNode: ReactNode =
    archive && cardImg ? (
      <img
        src={cardImg}
        alt=""
        decoding="async"
        data-slot="card-preview"
        className="h-full w-full bg-black object-contain"
        draggable={false}
      />
    ) : thumb ? (
      <img
        src={thumb}
        alt=""
        decoding="async"
        className="h-full w-full object-cover"
        draggable={false}
      />
    ) : undefined;

  if (archive) {
    return (
      <div className="pointer-events-none fixed inset-0 z-[30] grid place-items-center">
        <div
          data-slot="archive-card"
          data-size="center"
          className="map-card pointer-events-auto w-[48rem] max-w-[92vw]"
          onPointerDown={() => onTouch?.()}
        >
          <section className="tron-frame slant relative w-full px-7 pb-6 pt-6">
            <PlateStroke variant="card" amber />
            <Mark />
            <div className="flex items-baseline justify-between gap-6">
              <p className="font-display text-micro tracking-[0.2em] text-path">档案已归档 · ARCHIVED</p>
              <p className="font-mono text-[0.7rem] tracking-[0.2em] text-[#9fc9da]/55">{view.code}</p>
            </div>
            <span className="mt-2 block h-px w-16 bg-[#e2a463]" />
            <ArchiveDepart view={view} onTouch={onTouch} />
            <div className="mt-4 grid grid-cols-[minmax(0,1fr)_13.5rem] items-start gap-6">
              <div className="min-w-0">
                <ArchivePicture seed={view.seed} thumb={thumb} />
                <dl className="mt-3 grid grid-cols-[4.2rem_1fr] gap-x-3 gap-y-1.5 font-mono text-xs tracking-[0.12em]">
                  <dt className="font-display text-micro tracking-[0.18em] text-muted">坐标</dt>
                  <dd className="whitespace-nowrap text-cyan">
                    <DecodeText text={`${view.coords.l} ${view.coords.b}`} duration={700} />{" "}
                    <span className="text-muted">{view.coords.dist}</span>
                  </dd>
                  <dt className="font-display text-micro tracking-[0.18em] text-muted">发现者</dt>
                  <dd className="font-sans tracking-[0.1em] text-path-hot">
                    <DecodeText text={who} delay={240} />
                  </dd>
                  {when ? (
                    <>
                      <dt className="font-display text-micro tracking-[0.18em] text-muted">发现于</dt>
                      <dd className="text-cyan/90">{when}</dd>
                    </>
                  ) : null}
                </dl>
              </div>
              <div className="flex min-w-0 flex-col">
                <div
                  className="map-card-qr relative grid aspect-square w-full place-items-center p-2"
                  data-slot="qr-slot"
                  data-state={qr ? "ready" : "pending"}
                >
                  <span className="absolute inset-0 border border-[#9fc9da]/25" aria-hidden />
                  <span className="mcq-corner absolute -left-1 -top-1 h-3 w-3 border-l border-t border-[#f0b878]" aria-hidden />
                  <span className="mcq-corner absolute -right-1 -top-1 h-3 w-3 border-r border-t border-[#9fc9da]/70" aria-hidden />
                  <span className="mcq-corner absolute -bottom-1 -left-1 h-3 w-3 border-b border-l border-[#9fc9da]/70" aria-hidden />
                  <span className="mcq-corner absolute -bottom-1 -right-1 h-3 w-3 border-b border-r border-[#f0b878]" aria-hidden />
                  {qr ? (
                    <div className="mcq-in bg-[#e9f1f4] p-1.5" data-slot="card-qr" data-url={qrUrl ?? ""}>
                      <svg
                        viewBox={`0 0 ${qr.n} ${qr.n}`}
                        className="block h-[9.5rem] w-[9.5rem]"
                        shapeRendering="crispEdges"
                        aria-label={qrUrl ?? ""}
                      >
                        <path d={qr.d} fill="#03050a" />
                      </svg>
                    </div>
                  ) : (
                    <p className="font-display text-micro tracking-[0.16em] text-cyan/60">档案卡生成中</p>
                  )}
                </div>
                <p className="mt-3 font-sans text-sm tracking-[0.12em] text-ivory">{qr ? "扫码保存这张档案" : "档案卡生成中"}</p>
                <button
                  type="button"
                  onClick={onClose}
                  data-primary-tap
                  className="hud-btn mt-4 h-11 w-full font-display text-2xs tracking-[0.2em] text-cyan"
                >
                  回到轮播
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    );
  }


  return (
    <>
      <svg
        aria-hidden
        className="map-card-lead pointer-events-none absolute inset-0 z-[8] h-full w-full overflow-visible"
      >
        <path
          ref={lead}
          className="mcl-path"
          fill="none"
          stroke={archive ? "#e2a463" : "#9fc9da"}
          strokeOpacity="0.7"
          strokeWidth="1"
          pathLength={1}
        />
        <g ref={dot}>
          <circle className="mcl-ring" r="11" fill="none" stroke="#d3e0e7" strokeOpacity="0.55" />
          <path d="M-17 0h-5M17 0h5M0 -17v-5M0 17v5" stroke="#9fc9da" strokeOpacity="0.6" />
          <circle r="2" fill={archive ? "#f0b878" : "#d3e0e7"} />
        </g>
      </svg>
      <div
        ref={box}
        data-slot={archive ? "archive-card" : "map-card"}
        className={`map-card pointer-events-auto absolute left-0 top-0 z-[9] ${archive ? "w-[38rem]" : "w-[23rem]"}`}
        style={{ transform: "translate3d(-9999px,-9999px,0)" }}
        onPointerDown={() => onTouch?.()}
      >
        <section className="tron-frame slant relative w-full px-6 pb-5 pt-6">
          <PlateStroke variant="card" amber={archive} />
          <Mark />
          <div className="flex items-baseline justify-between gap-4">
            <p
              className={`font-display text-micro tracking-[0.16em] ${archive ? "text-path" : "text-cyan"}`}
            >
              {archive ? "档案已归档 · ARCHIVED" : "宇宙百科 · 文明档案"}
            </p>
            <p className="font-mono text-[0.625rem] tracking-[0.2em] text-[#9fc9da]/55">
              {view.code}
            </p>
          </div>
          <span className="mt-1 block h-px w-14 bg-[#e2a463]" />
          {archive ? <ArchiveDepart view={view} onTouch={onTouch} /> : null}
          <div className={archive ? "mt-1 grid grid-cols-[minmax(0,1fr)_12.5rem] gap-6" : ""}>
            <div className="min-w-0">
              <ThumbSlot wallpaper={thumbNode} still={still} />
              <dl className="mt-3 grid grid-cols-[4.2rem_1fr] gap-x-3 gap-y-1.5 font-mono text-xs tracking-[0.12em]">
                <dt className="font-display text-micro tracking-[0.18em] text-muted">坐标</dt>
                <dd className="whitespace-nowrap text-cyan">
                  <DecodeText text={`${view.coords.l} ${view.coords.b}`} duration={700} />{" "}
                  <span className="text-muted">{view.coords.dist}</span>
                </dd>
                <dt className="font-display text-micro tracking-[0.18em] text-muted">发现者</dt>
                <dd
                  className={`font-sans tracking-[0.1em] ${archive ? "text-path-hot" : "text-ivory"}`}
                >
                  <DecodeText text={who} delay={240} />
                </dd>
                {when ? (
                  <>
                    <dt className="font-display text-micro tracking-[0.18em] text-muted">发现于</dt>
                    <dd className="text-cyan/90">{when}</dd>
                  </>
                ) : null}
              </dl>
              {onView ? <ViewEntry amber={archive} onView={onView} /> : null}
            </div>
            {archive ? (
              <div className="flex min-w-0 flex-col">
                {/* 扫码保存你的档案卡: pending until the composed card image is stored (CARD_QR) */}
                <div
                  className="map-card-qr relative mt-3 grid aspect-square w-full place-items-center p-2"
                  data-slot="qr-slot"
                  data-state={qr ? "ready" : "pending"}
                >
                  <span className="absolute inset-0 border border-[#9fc9da]/25" aria-hidden />
                  <span
                    className="mcq-corner absolute -left-1 -top-1 h-3 w-3 border-l border-t border-[#f0b878]"
                    aria-hidden
                  />
                  <span
                    className="mcq-corner absolute -right-1 -top-1 h-3 w-3 border-r border-t border-[#9fc9da]/70"
                    aria-hidden
                  />
                  <span
                    className="mcq-corner absolute -bottom-1 -left-1 h-3 w-3 border-b border-l border-[#9fc9da]/70"
                    aria-hidden
                  />
                  <span
                    className="mcq-corner absolute -bottom-1 -right-1 h-3 w-3 border-b border-r border-[#f0b878]"
                    aria-hidden
                  />
                  {qr ? (
                    <div
                      className="mcq-in bg-[#e9f1f4] p-2"
                      data-slot="card-qr"
                      data-url={qrUrl ?? ""}
                    >
                      <svg
                        viewBox={`0 0 ${qr.n} ${qr.n}`}
                        className="block h-[10rem] w-[10rem]"
                        shapeRendering="crispEdges"
                        aria-label={qrUrl ?? ""}
                      >
                        <path d={qr.d} fill="#03050a" />
                      </svg>
                    </div>
                  ) : (
                    <div
                      className="mcq-pending relative grid h-full w-full place-items-center text-center"
                      aria-hidden
                    >
                      {/* QR-like finder squares, hairline only (no code) */}
                      <svg
                        viewBox="0 0 100 100"
                        className="absolute inset-[10%] h-[80%] w-[80%] opacity-60"
                      >
                        <g
                          fill="none"
                          stroke="#9fc9da"
                          strokeOpacity="0.35"
                          strokeWidth="0.8"
                          vectorEffect="non-scaling-stroke"
                        >
                          <rect x="2" y="2" width="22" height="22" />
                          <rect x="8" y="8" width="10" height="10" />
                          <rect x="76" y="2" width="22" height="22" />
                          <rect x="82" y="8" width="10" height="10" />
                          <rect x="2" y="76" width="22" height="22" />
                          <rect x="8" y="82" width="10" height="10" />
                          <path
                            d="M34 4h10M50 4h6M34 14h4M62 10h8M4 34v8M4 52v6M14 40v12M96 36v10M90 54v8M34 96h12M56 90h10M76 80h8"
                            strokeOpacity="0.25"
                          />
                        </g>
                      </svg>
                      <svg viewBox="0 0 100 100" className="mcq-spin relative h-16 w-16">
                        <g fill="none" strokeWidth="0.8">
                          <circle
                            cx="50"
                            cy="50"
                            r="40"
                            stroke="#9fc9da"
                            strokeOpacity="0.5"
                            strokeDasharray="1.5 5"
                          />
                          <circle cx="50" cy="50" r="22" stroke="#6fb6cf" strokeOpacity="0.3" />
                          <path
                            d="M50 6v8M50 86v8M6 50h8M86 50h8"
                            stroke="#e2a463"
                            strokeOpacity="0.8"
                          />
                        </g>
                      </svg>
                      <span className="mcq-sweep absolute inset-x-[10%] top-[10%] h-px" />
                    </div>
                  )}
                </div>
                <p className="mt-3 font-sans text-sm tracking-[0.14em] text-ivory">
                  {qr ? "扫码保存你的档案卡" : "档案卡生成中"}
                </p>
                <p className="mt-0.5 font-display text-micro tracking-[0.2em] text-cyan/75">
                  {qr ? "ARCHIVE CARD · 长按保存" : "COMPOSING · 即将可扫"}
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  data-primary-tap
                  className="hud-btn mt-auto h-10 w-full font-display text-2xs tracking-[0.2em] text-cyan"
                  style={{ marginTop: "auto" }}
                >
                  回到轮播
                </button>
              </div>
            ) : null}
          </div>
        </section>
      </div>
    </>
  );
}

/**
 * Departure on the visitor's archive card. The line is fixed. The email is optional:
 * empty finishes the card, an address that looks like mail is kept with this archive
 * (seed + coordinates), and a bad string is a soft hint that does not block leaving.
 */

/**
 * This archive's own civ, same seed as the claim. Shown directly (not faded out behind
 * the card). A creation/carousel still, when it actually has light in it, sits in front
 * so the panel is never an empty well.
 */
function ArchivePicture({ seed, thumb }: { seed: number; thumb?: string | null }) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [still, setStill] = useState<string | null>(null);
  useEffect(() => {
    const src = thumb?.trim();
    if (!src) return;
    let live = true;
    const img = new Image();
    img.onload = () => {
      if (!live) return;
      const c = document.createElement("canvas");
      c.width = 48;
      c.height = 27;
      const g = c.getContext("2d");
      if (!g) return;
      g.drawImage(img, 0, 0, 48, 27);
      const px = g.getImageData(0, 0, 48, 27).data;
      let lit = 0;
      for (let i = 0; i < px.length; i += 16) {
        if (px[i]! + px[i + 1]! + px[i + 2]! > 48) lit++;
      }
      if (lit > 8) setStill(src);
    };
    img.src = src;
    return () => {
      live = false;
    };
  }, [thumb]);
  return (
    <div
      className="archive-view relative aspect-video w-full overflow-hidden border border-white/10 bg-[#070b12]"
      data-slot="archive-view"
    >
      <iframe
        ref={frameRef}
        title="这颗星"
        src={demoSrc(seed, { quality: "full" })}
        onLoad={() => {
          const f = frameRef.current;
          if (f) hideHud(f);
        }}
        className="absolute inset-0 z-[1] h-full w-full border-0"
        style={{ opacity: 1 }}
      />
      {still ? (
        <img
          src={still}
          alt=""
          data-slot="archive-still"
          className="absolute inset-0 z-[2] h-full w-full object-cover"
          draggable={false}
        />
      ) : null}
    </div>
  );
}

function ArchiveDepart({
  view,
  onTouch,
  full = false,
}: {
  view: ClaimView;
  onTouch?: () => void;
  /** full-viewport plate: the line and the field read at ceremonial size */
  full?: boolean;
}) {
  const [email, setEmail] = useState("");
  const [hint, setHint] = useState<"" | "bad">("");
  const keep = (raw: string) => {
    const t = raw.trim();
    if (!t) {
      setHint("");
      clearArchiveNotify(view.code);
      return;
    }
    if (!looksLikeEmail(t)) {
      setHint("bad");
      return;
    }
    setHint("");
    rememberArchiveNotify({
      code: view.code,
      seed: view.seed,
      l: view.coords.l,
      b: view.coords.b,
      dist: view.coords.dist,
      email: t,
    });
  };
  return (
    <div
      className={full ? "mt-8 max-w-[46rem] border-b border-[#e2a463]/30 pb-8" : "mt-3 border-b border-[#e2a463]/30 pb-3"}
      data-slot="archive-depart"
    >
      <p
        className="whitespace-nowrap font-sans text-[1.35rem] leading-none tracking-[0.06em] text-ivory"
        data-slot="fermi-line"
      >
        2029 年，搭乘费米探索者，飞向人马座。
      </p>
      <p
        className={
          full
            ? "mt-4 font-sans text-lg leading-relaxed tracking-[0.12em] text-[#9fc9da]/80"
            : "mt-1.5 font-sans text-xs leading-relaxed tracking-[0.08em] text-[#9fc9da]/75"
        }
      >
        若你愿意，留下邮箱。出发时通知你。
      </p>
      <input
        type="email"
        inputMode="email"
        autoComplete="email"
        spellCheck={false}
        name="notify-email"
        data-slot="archive-email"
        aria-required="false"
        placeholder="邮箱（可选）"
        value={email}
        onFocus={() => onTouch?.()}
        onChange={(e) => {
          setEmail(e.target.value);
          if (hint) setHint("");
          onTouch?.();
        }}
        onBlur={() => keep(email)}
        className={
          full
            ? "mt-5 h-14 w-full max-w-xl border border-[#9fc9da]/35 bg-transparent px-4 font-mono text-base tracking-[0.06em] text-ivory outline-none placeholder:tracking-[0.14em] placeholder:text-[#9fc9da]/40 focus:border-[#e2a463]/80"
            : "mt-2 h-9 w-full border border-[#9fc9da]/30 bg-transparent px-2 font-mono text-xs tracking-[0.06em] text-ivory outline-none placeholder:tracking-[0.12em] placeholder:text-[#9fc9da]/40 focus:border-[#e2a463]/80"
        }
      />
      {hint === "bad" ? (
        <p className="mt-1 font-sans text-[0.7rem] tracking-[0.08em] text-[#9fc9da]/50">
          这不像邮箱，先不记下。
        </p>
      ) : null}
    </div>
  );
}

/**
 * 进入观测: premium hairline HUD entry into the read-only live 3D view of a claim — reticle glyph,
 * two-line label, chevron run; corner brackets close in on hover / press. Full-width row.
 */
export function ViewEntry({ amber, onView }: { amber?: boolean; onView: () => void }) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onView();
      }}
      data-primary-tap
      data-slot="view-entry"
      className={`mc-entry group relative mt-4 flex h-14 w-full items-center gap-3 px-4 text-left touch-manipulation focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#9fc9da]/80 ${amber ? "is-amber" : ""}`}
    >
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        preserveAspectRatio="none"
      >
        <rect className="mce-box" x="0.5" y="0.5" width="99%" height="96%" fill="none" />
      </svg>
      <span aria-hidden className="mce-c tl" />
      <span aria-hidden className="mce-c br" />
      <svg aria-hidden viewBox="0 0 40 40" className="mce-ico relative h-8 w-8 shrink-0">
        <g fill="none" strokeWidth="1.2">
          <circle cx="20" cy="20" r="13" className="mce-ring" strokeDasharray="3 4" />
          <circle cx="20" cy="20" r="6.5" className="mce-core" />
          <path d="M20 2v6M20 32v6M2 20h6M32 20h6" className="mce-tick" />
          <circle cx="20" cy="20" r="1.6" className="mce-dot" stroke="none" />
        </g>
      </svg>
      <span className="relative min-w-0 flex-1">
        <span className="block font-sans text-[0.95rem] tracking-[0.16em] text-ivory">
          进入观测
        </span>
        <span className="mt-0.5 block font-display text-micro tracking-[0.2em] text-cyan/75">
          查看 3D 文明 · LIVE
        </span>
      </span>
      <svg aria-hidden viewBox="0 0 44 12" className="mce-run relative h-3 w-11 shrink-0">
        <path d="M0 6h30" strokeWidth="1" className="mce-tick" />
        <path d="M30 1l5 5-5 5M37 1l5 5-5 5" fill="none" strokeWidth="1.2" className="mce-chev" />
      </svg>
    </button>
  );
}
