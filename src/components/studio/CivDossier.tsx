import { useEffect, useState, type ReactNode } from "react";
import { DecodeText } from "@/components/hud/DecodeText";
import { Mark, PlateStroke } from "@/components/hud/PlateFrame";
import type { ClaimView } from "@/lib/claims";

/** Kiosk-local discovery time, e.g. 2026.10.06 14:05 */
export function discoveryTime(iso: string): string {
  const d = new Date(iso);
  if (!iso || Number.isNaN(d.getTime())) return "";
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

/**
 * Thumbnail slot of the dossier. Priority: `wallpaper` (telescope-style 4K wallpaper,
 * next chunk) → `still` (frame captured from the live render) → empty hairline frame.
 */
export function ThumbSlot({ wallpaper, still }: { wallpaper?: ReactNode; still?: string }) {
  return (
    <div
      data-slot="dossier-wallpaper"
      className="relative mt-3 aspect-video w-full overflow-hidden border border-white/10 bg-black/40 dossier-thumb"
    >
      {wallpaper ??
        (still ? (
          <img src={still} alt="" className="h-full w-full object-cover" draggable={false} />
        ) : null)}
      {!wallpaper && !still ? (
        <svg
          aria-hidden
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 160 90"
          preserveAspectRatio="none"
        >
          <g
            fill="none"
            stroke="#6fb6cf"
            strokeOpacity="0.45"
            strokeWidth="0.6"
            vectorEffect="non-scaling-stroke"
          >
            <path d="M4 14V4h10M146 4h10v10M156 76v10h-10M14 86H4V76" />
            <circle cx="80" cy="45" r="14" strokeOpacity="0.25" />
            <path d="M80 27v6M80 57v6M62 45h6M92 45h6" strokeOpacity="0.35" />
          </g>
        </svg>
      ) : null}
    </div>
  );
}

/**
 * 百科档案页: a discovered civilization's encyclopedia dossier. No auto-generated civ name,
 * rune transliteration or form/star line is shown (user decision, chunk 8): coordinates only, credited to the visitor
 * who discovered it and created the page (发现者 / 档案创建者) with the discovery time.
 * `variant="carousel"` is the attract-loop card beside the live render: thumbnail,
 * coordinates and discoverer only.
 */
export function CivDossier({
  view,
  label,
  variant = "full",
  fresh = false,
  still,
  wallpaper,
  layout = "card",
  aside,
  children,
}: {
  view: ClaimView;
  label: string;
  variant?: "full" | "carousel";
  /** "dock": frameless two-column body for the console dock under the panel */
  layout?: "card" | "dock";
  /** dock layout: extra right column (e.g. the 探索新文明 call) */
  aside?: ReactNode;
  /** just created by this visitor: credit line is emphasised */
  fresh?: boolean;
  still?: string;
  wallpaper?: ReactNode;
  children?: ReactNode;
}) {
  const { coords } = view;
  const who = view.nickname?.trim() || "匿名观测者";
  const when = discoveryTime(view.createdAt);
  const full = variant === "full";
  if (layout === "dock") {
    return (
      <div className={`studio-dossier-grid grid items-start gap-5 ${aside ? "is-aside" : ""}`}>
        <div className="min-w-0">
          <p
            className={`font-display text-micro tracking-[0.16em] ${fresh ? "text-cyan" : "text-path"}`}
          >
            {label}
          </p>
          <span className="mt-1 block h-px w-14 bg-[#e2a463]" />
          <ThumbSlot wallpaper={wallpaper} still={still} />
        </div>
        <div className="min-w-0">
          <div className="mt-1">
            <p className="font-display text-micro tracking-[0.18em] text-muted">坐标</p>
            {full ? (
              <p className="mt-1 whitespace-nowrap font-mono text-lg tracking-[0.1em] text-cyan">
                <DecodeText text={`${coords.l} ${coords.b}`} duration={700} />{" "}
                <span className="text-base text-muted">{coords.dist}</span>
              </p>
            ) : (
              <p className="mt-0.5 whitespace-nowrap font-mono text-xs tracking-[0.12em] text-cyan">
                {`${coords.l} ${coords.b}`} <span className="block text-muted">{coords.dist}</span>
              </p>
            )}
          </div>
          <div className="mt-2 border-t border-white/10 pt-2">
            <p className="font-display text-micro tracking-[0.18em] text-muted">
              {full ? "发现者 / 档案创建者" : "发现者"}
            </p>
            <p
              className={`mt-1 font-sans tracking-[0.1em] ${fresh ? "text-lg text-path-hot" : "text-base text-ivory"}`}
            >
              <DecodeText text={who} delay={260} />
            </p>
            {full && when ? (
              <p className="mt-0.5 font-mono text-2xs tracking-[0.14em] text-muted">
                发现于 <span className="text-cyan">{when}</span>
              </p>
            ) : null}
          </div>
          {children ? (
            <div className="mt-3 flex gap-2 *:mt-0 *:min-w-0 *:flex-1">{children}</div>
          ) : null}
        </div>
        {aside ? <div className="flex self-stretch">{aside}</div> : null}
      </div>
    );
  }
  return (
    <section className="tron-frame slant pointer-events-auto w-full px-6 pb-5 pt-6">
      <PlateStroke />
      <Mark />
      <p
        className={`font-display text-micro tracking-[0.16em] ${fresh ? "text-cyan" : "text-path"}`}
      >
        {label}
      </p>
      <span className="mt-1 block h-px w-14 bg-[#e2a463]" />
      <ThumbSlot wallpaper={wallpaper} still={still} />
      <dl className="mt-3 grid grid-cols-[4.5rem_1fr] gap-x-3 gap-y-1 font-mono text-xs tracking-[0.12em]">
        <dt className="text-muted">坐标</dt>
        <dd className="text-cyan">
          {`${coords.l} ${coords.b}`} <span className="text-muted">{coords.dist}</span>
        </dd>
      </dl>
      <div className="mt-3 border-t border-white/10 pt-3">
        <p className="font-display text-micro tracking-[0.18em] text-muted">
          {full ? "发现者 / 档案创建者" : "发现者"}
        </p>
        <p
          className={`mt-1 font-sans tracking-[0.1em] ${fresh ? "text-lg text-path-hot" : "text-base text-ivory"}`}
        >
          <DecodeText text={who} delay={260} />
        </p>
        {full && when ? (
          <p className="mt-1 font-mono text-2xs tracking-[0.14em] text-muted">
            发现于 <span className="text-cyan">{when}</span>
          </p>
        ) : null}
      </div>
      {children}
    </section>
  );
}

/**
 * 下载壁纸: downloads the full-size telescope wallpaper (server cache URL gets
 * ?download=1 for an attachment response; a local blob URL downloads directly).
 * Click feedback: the button lights up and reads 已开始下载 for a moment.
 */
export function WallpaperDownload({
  href,
  seed,
  name,
  onPress,
}: {
  href: string;
  seed: number;
  /** file-name tag (coordinate code, never the auto name) */
  name: string;
  onPress?: () => void;
}) {
  const [hit, setHit] = useState(false);
  useEffect(() => {
    if (!hit) return;
    const id = window.setTimeout(() => setHit(false), 2600);
    return () => window.clearTimeout(id);
  }, [hit]);
  const url = href.startsWith("blob:")
    ? href
    : `${href}${href.includes("?") ? "&" : "?"}download=1`;
  return (
    <a
      href={url}
      download={`宇宙百科全书-${name}-${seed >>> 0}.jpg`}
      onClick={() => {
        onPress?.();
        setHit(true);
      }}
      className={`hud-btn mt-3 flex h-10 w-full items-center justify-center font-display text-2xs tracking-[0.2em] transition-colors ${
        hit ? "is-on text-path-hot" : "text-cyan"
      }`}
    >
      {hit ? <DecodeText text="已开始下载" duration={380} /> : "下载壁纸"}
    </a>
  );
}
