import { useCallback, useEffect, useMemo, useRef, useState, Fragment } from "react";
import { Play, Square } from "lucide-react";
import {
  BY_ID,
  CIVILIZATIONS,
  DOSSIERS,
  TYPE_LABEL,
  TYPE_SHORT,
  VOYAGE_PATH,
  coordNo,
  isVoyageId,
  nextInCatalog,
  nextVoyage,
  voyageCivs,
  voyageIndex,
  type Kardashev,
} from "@/lib/civilizations";
import { useNav, type TypeFilter } from "@/lib/nav-store";
import { GestureToggle } from "./GestureHud";
import { LearnMore } from "./VisitSheet";
import { Link } from "@tanstack/react-router";
import { useShow } from "@/lib/show-store";
import { BrandMark } from "./BrandMark";
import { ClipReveal } from "./ClipReveal";
import { PlateStroke, usePresence } from "./PlateFrame";
import { AboveScans } from "./ShipDress";

function TypeChip({ t, active, onClick }: { t: TypeFilter; active: boolean; onClick: () => void }) {
  const label = t === "all" ? "全部" : t === "ref" ? "SOL" : t;
  return (
    <button
      type="button"
      onClick={onClick}
      className={`hud-btn h-8 min-w-8 px-2.5 font-display text-2xs tracking-[0.18em] ${
        active ? "is-on text-cyan-hot" : "text-muted hover:text-ivory"
      }`}
    >
      {label}
    </button>
  );
}

export function TopBar() {
  const filter = useNav((s) => s.filter);
  const setFilter = useNav((s) => s.setFilter);
  const returnOverview = useNav((s) => s.returnOverview);
  const phase = useNav((s) => s.phase);
  const indexOpen = useNav((s) => s.indexOpen);
  const setIndexOpen = useNav((s) => s.setIndexOpen);
  const cruise = useNav((s) => s.cruise);
  const startCruise = useNav((s) => s.startCruise);
  const stopCruise = useNav((s) => s.stopCruise);
  const guide = useNav((s) => s.guide);
  const blueprintOpen = useNav((s) => s.blueprintOpen);
  const setBlueprintOpen = useNav((s) => s.setBlueprintOpen);
  const setCreateOpen = useNav((s) => s.setCreateOpen);
  const cinema = useShow((s) => s.mode === "cinema");
  const publicSite = useNav((s) => s.publicSite);
  const archiveOpen = useNav((s) => s.selectedArchive);
  const [gate, setGate] = useState<"shut" | "ask" | "open">("shut");
  const [code, setCode] = useState("");

  useEffect(() => {
    if (sessionStorage.getItem("oaza-editions") === "1") setGate("open");
  }, []);

  const unlock = (value: string) => {
    setCode(value);
    if (value.trim() === "50") {
      sessionStorage.setItem("oaza-editions", "1");
      setGate("open");
    }
  };

  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-3 p-4 pt-[max(1rem,env(safe-area-inset-top))] sm:p-6">
      <div className="pointer-events-auto flex items-center gap-3">
        <button type="button" onClick={() => setGate((g) => (g === "open" ? "open" : g === "ask" ? "shut" : "ask"))} className="bg-transparent p-0" aria-label="标志">
          <BrandMark className="h-11 w-11 sm:h-12 sm:w-12" />
        </button>
        <div>
        <h1 className="whitespace-nowrap font-title text-[clamp(1.1rem,4vw,1.75rem)] tracking-[0.08em] text-ivory">
          宇宙百科全书
        </h1>
        <p className="mt-1 font-sans text-micro tracking-[0.28em] text-cyan">文明指南</p>
        {publicSite ? (
          <p className="mt-1 font-title text-[10px] tracking-[0.2em] text-muted">ENCYCLOPAEDIA COSMOLOGICA</p>
        ) : null}
        </div>
      </div>
      <div className="pointer-events-auto flex flex-col items-end gap-2">
        {publicSite ? null : (
          <div className="pointer-events-auto flex flex-wrap justify-end gap-2">
            {(["all", "I", "II", "III"] as TypeFilter[]).map((t) => (
              <TypeChip key={t} t={t} active={filter === t} onClick={() => setFilter(t)} />
            ))}
          </div>
        )}
        {cinema ? (
          <div className="flex flex-wrap justify-end gap-2">
            <p className="hud-btn px-3 py-2 font-display text-2xs tracking-[0.22em] text-cyan">原片同步</p>
            <Link to="/" className="hud-btn px-3 py-2 font-display text-2xs tracking-[0.22em] text-ivory">
              返回星图
            </Link>
          </div>
        ) : (
          <div className="flex flex-wrap justify-end gap-2">
          <button
            type="button"
            id="voyage-cruise"
            onClick={() => (cruise ? stopCruise() : startCruise())}
            className={`hud-btn flex items-center gap-1.5 px-3 py-2 font-display text-2xs tracking-[0.22em] ${
              cruise ? "is-on text-cyan-hot" : "text-ivory"
            } ${guide && !cruise ? "guide-pulse" : ""}`}
          >
            {cruise ? <Square className="size-3" strokeWidth={1.75} /> : <Play className="size-3" strokeWidth={1.75} />}
            {cruise ? (
              <>
                中止<span className="hidden sm:inline">巡航</span>
              </>
            ) : (
              <>
                <span className="sm:hidden">巡航</span>
                <span className="hidden sm:inline">沿航线巡航</span>
              </>
            )}
          </button>
          {gate === "ask" ? (
            <input
              type="password"
              inputMode="numeric"
              value={code}
              autoFocus={gate === "ask"}
              placeholder="口令"
              onChange={(e) => unlock(e.target.value)}
              className="hud-btn h-9 w-24 bg-transparent px-2 font-mono text-sm tracking-[0.28em] text-ivory outline-none"
            />
          ) : null}
          {gate === "open" ? (
            <Link to="/studio" className="hud-btn px-3 py-2 font-display text-2xs tracking-[0.22em] text-ivory">
              创作
            </Link>
          ) : gate === "ask" ? (
            <span className="hud-btn px-3 py-2 font-display text-2xs tracking-[0.22em] text-muted">创作</span>
          ) : null}
          {gate === "open" ? (
            <Link to="/cinema" className="hud-btn px-3 py-2 font-display text-2xs tracking-[0.22em] text-path-hot">
              原片
            </Link>
          ) : gate === "ask" ? (
            <span className="hud-btn px-3 py-2 font-display text-2xs tracking-[0.22em] text-muted">原片</span>
          ) : null}
          {publicSite ? null : <GestureToggle />}
          {publicSite ? null : (
            <button
              type="button"
              onClick={() => setCreateOpen(true)}
              className="hud-btn px-3 py-2 font-display text-2xs tracking-[0.22em] text-path-hot"
            >
              建档
            </button>
          )}
          <button
            type="button"
            onClick={() => setBlueprintOpen(!blueprintOpen)}
            className={`hud-btn px-3 py-2 font-display text-2xs tracking-[0.22em] ${
              blueprintOpen ? "is-on text-cyan-hot" : "text-ivory"
            }`}
          >
            图纸
          </button>
          <button
            type="button"
            onClick={() => setIndexOpen(!indexOpen)}
            className="hud-btn px-3 py-2 font-display text-2xs tracking-[0.22em] text-ivory"
          >
            {indexOpen ? "收起目录" : "目录"}
          </button>
          {phase !== "boot" ? (
            <button
              type="button"
              id="back-overview"
              onClick={returnOverview}
              className="hud-btn px-3 py-2 font-display text-2xs tracking-[0.22em] text-cyan"
            >
              返回星图
            </button>
          ) : null}
        </div>
        )}
      </div>
    </header>
  );
}

export function CivIndex() {
  const filter = useNav((s) => s.filter);
  const query = useNav((s) => s.query);
  const setQuery = useNav((s) => s.setQuery);
  const selectedId = useNav((s) => s.selectedId);
  const flyTo = useNav((s) => s.flyTo);
  const indexOpen = useNav((s) => s.indexOpen);
  const setIndexOpen = useNav((s) => s.setIndexOpen);
  const setFilter = useNav((s) => s.setFilter);
  const publicSite = useNav((s) => s.publicSite);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CIVILIZATIONS.filter((c) => {
      if (filter !== "all" && c.type !== filter) return false;
      if (!q) return true;
      return (
        c.nameZh.includes(query.trim()) ||
        c.nameEn.toLowerCase().includes(q) ||
        c.arm.includes(query.trim())
      );
    });
  }, [filter, query]);

  const { shown: indexShown, leaving: indexLeaving } = usePresence(indexOpen ? true : null, 260);

  return (
    <aside
      className={`holo-frame z-20 flex-col overflow-hidden transition-[opacity,transform] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${indexLeaving ? "pf-leave" : ""} ${
        indexShown
          ? "pointer-events-auto absolute inset-x-4 bottom-4 top-28 flex opacity-100 lg:inset-x-auto lg:bottom-[calc(1.5rem+var(--dossier-h,0px)+var(--dossier-gap,0px))] lg:left-6 lg:top-28 lg:w-72"
          : "pointer-events-none hidden opacity-0"
      }`}
    >
      <PlateStroke variant="rail" />
      <div className="flex items-center justify-between gap-2 border-b border-line px-4 py-3">
        <p className="font-sans text-micro tracking-[0.14em] text-cyan">坐标目录</p>
        <button
          type="button"
          className="font-sans text-micro tracking-widest text-muted"
          onClick={() => setIndexOpen(false)}
        >
          关闭
        </button>
      </div>
      {publicSite ? (
        <div className="flex gap-2 border-b border-line px-4 py-2">
          {(["all", "I", "II", "III"] as TypeFilter[]).map((t) => (
            <TypeChip key={t} t={t} active={filter === t} onClick={() => setFilter(t)} />
          ))}
        </div>
      ) : null}
      <label className="sr-only" htmlFor="civ-search">
        搜索文明
      </label>
      <input
        id="civ-search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="搜索坐标 / 臂 / 名称"
        className="h-11 border-b border-line bg-transparent px-4 font-mono text-xs text-ivory outline-none placeholder:text-faint"
      />
      <ul className="index-list no-scrollbar min-h-0 flex-1 overflow-y-auto py-2">
        {list.map((c) => {
          const active = c.id === selectedId;
          const onPath = isVoyageId(c.id);
          return (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => flyTo(c.id)}
                className={`flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors duration-150 ${
                  active ? "bg-cyan/15" : "hover:bg-ivory/5"
                }`}
              >
                <span
                  className={`w-8 shrink-0 font-mono text-micro tracking-widest ${
                    c.type === "III" ? "text-ice" : c.type === "II" ? "text-magenta" : "text-cyan"
                  }`}
                >
                  {TYPE_SHORT[c.type]}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-mono text-sm tracking-wider text-ivory">{coordNo(c)}</span>
                  <span className="block truncate font-display text-micro tracking-[0.16em] text-muted">
                    {onPath ? "航线 · " : ""}
                    {c.coords.dist}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
        {list.length === 0 ? (
          <li className="px-4 py-8 text-center font-mono text-2xs tracking-widest text-muted">无匹配坐标</li>
        ) : null}
      </ul>
    </aside>
  );
}

function WorldReadout({ id }: { id: string }) {
  const file = DOSSIERS[id];
  if (!file) {
    return <p className="font-display text-micro tracking-[0.24em] text-faint">档案待载入</p>;
  }
  return (
    <dl className={`mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 font-mono text-[11px] leading-snug ${file.alien ? "alien-readout" : ""}`}>
      <dt className="tracking-[0.18em] text-muted">ID</dt>
      <dd className="truncate text-ice">{file.world}</dd>
      {file.rows.map((row) => (
        <Fragment key={row.k}>
          <dt className="tracking-[0.18em] text-muted">{row.k}</dt>
          <dd className="truncate text-ivory">{row.v}</dd>
        </Fragment>
      ))}
    </dl>
  );
}

/**
 * Publishes the arrival card's height as `--dossier-h` so the coordinate index
 * (same left column) ends above it instead of sliding underneath.
 */
function useDossierHeightVar() {
  const ro = useRef<ResizeObserver | null>(null);
  return useCallback((el: HTMLDivElement | null) => {
    const root = document.documentElement;
    ro.current?.disconnect();
    ro.current = null;
    if (!el) {
      root.style.removeProperty("--dossier-h");
      return;
    }
    const set = () => root.style.setProperty("--dossier-h", `${Math.ceil(el.getBoundingClientRect().height)}px`);
    set();
    ro.current = new ResizeObserver(set);
    ro.current.observe(el);
  }, []);
}

/** Warm the dossier stills once at idle (≈1.6 MB total) so every arrival card has its picture instantly. */
let postersWarmed = false;
function warmPosters() {
  if (postersWarmed || typeof window === "undefined") return;
  postersWarmed = true;
  const go = () => {
    for (const f of Object.values(DOSSIERS)) {
      const src = f.poster ?? f.image;
      if (src) new Image().src = src;
    }
    new Image().src = "/dyson-earth.jpg";
  };
  const ric = (window as unknown as { requestIdleCallback?: (cb: () => void) => void }).requestIdleCallback;
  if (ric) ric(go);
  else window.setTimeout(go, 1200);
}

/** Prefetch the next waypoint's clip at low priority while the current card is read. */
function usePrefetchClip(src: string | null | undefined) {
  useEffect(() => {
    if (!src || typeof document === "undefined") return;
    if (document.head.querySelector(`link[data-clip-prefetch="${src}"]`)) return;
    const l = document.createElement("link");
    l.rel = "prefetch";
    l.href = src;
    l.setAttribute("data-clip-prefetch", src);
    document.head.appendChild(l);
  }, [src]);
}

export function Dossier() {
  const phase = useNav((s) => s.phase);
  const selectedId = useNav((s) => s.selectedId);
  const flightRequest = useNav((s) => s.flightRequest);
  const flyTo = useNav((s) => s.flyTo);
  const publicSite = useNav((s) => s.publicSite);
  const liveCiv = selectedId ? BY_ID[selectedId] : null;
  // A pending flight request means the camera is about to leave: never flash the next card for a frame.
  // Only an arrival shows the card: 返回星图 keeps selectedId (the rail remembers the hop), and the old
  // `|| phase === "overview"` made the card exit on tap and then pop back once the camera reached the overview.
  const open = !!liveCiv && !flightRequest && phase === "arrived";
  const { shown, leaving } = usePresence(open && liveCiv ? liveCiv.id : null, 260);
  const civ = shown ? BY_ID[shown] : null;
  const measure = useDossierHeightVar();
  useEffect(warmPosters, []);
  const nextId = civ ? (isVoyageId(civ.id) ? nextVoyage(civ.id, 1) : nextInCatalog(civ.id, 1))?.id : null;
  usePrefetchClip(nextId ? (nextId === "sol" ? "/dyson-earth.mp4" : DOSSIERS[nextId]?.video) : null);

  if (!civ) return null;

  const onPath = isVoyageId(civ.id);
  const prev = onPath ? nextVoyage(civ.id, -1) : nextInCatalog(civ.id, -1);
  const next = onPath ? nextVoyage(civ.id, 1) : nextInCatalog(civ.id, 1);
  const hop = onPath ? voyageIndex(civ.id) + 1 : null;
  const keepTitle = onPath && (hop === 1 || hop === VOYAGE_PATH.length);
  const file = DOSSIERS[civ.id];
  const square = civ.id === "orion-watch" || civ.id === "zhenghe" || civ.id === "dyson-bloom";
  const clip =
    civ.id === "sol"
      ? { src: "/dyson-earth.mp4", poster: "/dyson-earth.jpg", tall: false, contain: false }
      : file?.video
        ? {
            src: file.video,
            poster: file.poster ?? file.image ?? "",
            tall: square || civ.id === "centaurus-bridge",
            contain: square || civ.id === "centaurus-bridge" || civ.id === "taiji-shell",
          }
        : null;

  return (
    <div ref={measure} className="pointer-events-none absolute bottom-6 left-6 z-30 w-[min(20.5rem,calc(100vw-2.5rem))]">
      <AboveScans seed={civ.id} />
      <section key={civ.id} className="pointer-events-auto max-h-[min(32rem,calc(100dvh-7rem))] overflow-y-auto" id="arrival-card" data-leaving={leaving ? "1" : undefined}>
      <div className={`relative px-4 py-4 ${leaving ? "pf-leave" : ""}`}>
      <PlateStroke variant="card" />
      {clip ? (
        <ClipReveal
          src={clip.src}
          poster={clip.poster}
          fit={clip.contain || clip.tall ? "contain" : "cover"}
          className={`mb-3 border border-cyan/30 ${clip.tall ? "h-64" : clip.contain ? "h-52" : "h-40"}`}
        />
      ) : null}
      <div className="flex items-start gap-3">
        {!clip && file?.image ? (
          <div className="relative h-20 w-20 shrink-0 overflow-hidden border border-cyan/30">
            <img src={file.image} alt="" className="h-full w-full object-cover" />
          </div>
        ) : null}
        <div className="min-w-0 flex-1">
          {keepTitle ? (
            <>
              <p className="font-display text-micro tracking-[0.32em] text-cyan">
                {TYPE_LABEL[civ.type as Kardashev]}
                {hop ? `  ${String(hop).padStart(2, "0")}/${String(VOYAGE_PATH.length).padStart(2, "0")}` : ""}
              </p>
              <h2 className="mt-1 font-title text-lg tracking-[0.06em] text-ivory">{civ.nameZh}</h2>
            </>
          ) : (
            <p className="font-mono text-micro tracking-wider text-path-hot">
              L {civ.coords.l} · B {civ.coords.b} · {civ.coords.dist}
            </p>
          )}
          <WorldReadout id={civ.id} />
        </div>
      </div>
      <div className="mt-3 flex gap-3">
        <button
          type="button"
          id="dossier-prev"
          disabled={!prev || leaving}
          onClick={() => prev && flyTo(prev.id)}
          className="hud-btn h-8 flex-1 font-display text-2xs tracking-[0.22em] text-ivory disabled:opacity-30"
        >
          上一航点
        </button>
        <button
          type="button"
          id="dossier-next"
          disabled={!next || leaving}
          onClick={() => next && flyTo(next.id)}
          className="hud-btn is-on h-8 flex-1 font-display text-2xs tracking-[0.22em] text-cyan-hot disabled:opacity-30"
        >
          下一航点
        </button>
      </div>
      {publicSite ? <LearnMore className="mt-2 w-full" /> : null}
      </div>
    </section>
    </div>
  );
}

export function VoyageRail() {
  const phase = useNav((s) => s.phase);
  const selectedId = useNav((s) => s.selectedId);
  const flyTo = useNav((s) => s.flyTo);
  const indexOpen = useNav((s) => s.indexOpen);
  const stops = voyageCivs();
  if (phase !== "overview" || indexOpen) return null;
  const idx = selectedId ? voyageIndex(selectedId) : -1;

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6">
      <div className="pointer-events-auto relative mx-auto max-w-4xl px-1 py-2">
        <div className="mb-2 flex items-center justify-between gap-3">
          <p className="font-display text-micro tracking-[0.32em] text-cyan">航线 · 地球到边缘</p>
          <p className="font-mono text-micro tabular-nums tracking-widest text-muted">
            {idx >= 0 ? `${idx + 1} / ${stops.length}` : `${stops.length} 航点`}
          </p>
        </div>
        <ol className="no-scrollbar flex items-stretch gap-0 overflow-x-auto">
          {stops.map((c, i) => {
            const active = c.id === selectedId;
            const passed = idx >= 0 && i <= idx;
            return (
              <li key={c.id} className="flex min-w-0 flex-1 items-center">
                {i > 0 ? (
                  <span className={`mx-1 h-px min-w-3 flex-1 ${passed ? "bg-pass" : "bg-line"}`} />
                ) : null}
                <button
                  type="button"
                  id={`voyage-stop-${c.id}`}
                  onClick={() => flyTo(c.id)}
                  className={`flex min-w-[2.6rem] shrink-0 flex-col items-center gap-1 px-1 py-1 sm:min-w-[3.4rem] ${
                    active ? "text-path-hot" : passed ? "text-pass" : "text-muted"
                  }`}
                >
                  <span
                    className={`size-1.5 rounded-full ${
                      active ? "bg-path-hot" : passed ? "bg-pass" : "border border-path/40 bg-transparent"
                    }`}
                  />
                  <span className="truncate font-mono text-micro tracking-[0.08em] sm:text-2xs">
                    {i === 0 || i === stops.length - 1 ? (i === 0 ? "地球" : "边缘") : c.coords.l}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

const CHEVRONS = Array.from({ length: 11 }, (_, i) => i);

export function TransitHud() {
  const phase = useNav((s) => s.phase);
  const telemetry = useNav((s) => s.telemetry);
  const cruise = useNav((s) => s.cruise);
  const active = phase === "transit" && !!telemetry;
  const last = useRef(telemetry);
  if (active) last.current = telemetry;
  const { shown, leaving } = usePresence(active ? "on" : null, 220);
  const t = last.current;
  if (!shown || !t) return null;
  const dest =
    t.destId === "overview" ? null : BY_ID[t.destId];
  const title = dest ? coordNo(dest) : "宇宙全图";
  const pct = Math.round(t.progress * 100);
  const hop = dest && isVoyageId(dest.id) ? voyageIndex(dest.id) + 1 : null;

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-8 z-20 flex justify-center px-4 lg:bottom-28">
      <div className={`transit-hud relative w-full max-w-lg px-5 py-3 ${leaving ? "pf-leave" : ""}`} data-cruise={cruise ? "1" : "0"}>
        <PlateStroke variant="transit" />
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="font-sans text-micro tracking-[0.28em] text-cyan">
              <i className="transit-node" aria-hidden />
              {cruise ? "巡航中" : "航行中"}
              {hop ? ` · ${hop}/${VOYAGE_PATH.length}` : ""}
            </p>
            <p className="mt-1 font-sans text-xl text-ivory">{title}</p>
          </div>
          <p className="transit-pct font-mono tabular-nums text-cyan-hot">
            {String(pct).padStart(2, "0")}
            <small>%</small>
          </p>
        </div>
        <div className="transit-vector" aria-hidden>
          <b />
          <span>
            {CHEVRONS.map((i) => (
              <i key={i} style={{ animationDelay: `${i * 0.09}s` }} />
            ))}
          </span>
          <b className="is-dest" />
        </div>
        <div className="mt-2 flex justify-between font-mono text-micro tabular-nums tracking-wider text-muted">
          <span>航速 {t.speed.toFixed(1)} c</span>
          <span>余 {t.remaining.toFixed(1)}</span>
        </div>
      </div>
    </div>
  );
}

export function HoverTip() {
  const hover = useNav((s) => s.hover);
  const phase = useNav((s) => s.phase);
  if (!hover || phase === "boot") return null;
  const civ = BY_ID[hover.id];
  if (!civ) return null;
  return (
    <div
      className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-full border border-cyan/30 bg-panel/95 px-2.5 py-1.5"
      style={{ left: hover.x, top: hover.y - 12 }}
    >
      <p className="font-sans text-sm text-ivory">
        {coordNo(civ)}
      </p>
      <p className="font-mono text-micro tracking-wider text-muted">
        {TYPE_SHORT[civ.type]} · {civ.arm}
        {isVoyageId(civ.id) ? " · 航线" : ""}
      </p>
    </div>
  );
}

export function CornerTelemetry() {
  return null;
}

const EDGE_TICKS = Array.from({ length: 120 }, (_, i) => i);

/**
 * Edge of the universe: when the voyage reaches its last stop the frame closes in
 * (deep vignette) and a graduated horizon ring draws once around the scene.
 * Purely atmospheric: no text, no interaction.
 */
export function EdgeMoment() {
  const phase = useNav((s) => s.phase);
  const selectedId = useNav((s) => s.selectedId);
  const atEdge = phase === "arrived" && selectedId === VOYAGE_PATH[VOYAGE_PATH.length - 1];
  const { shown, leaving } = usePresence(atEdge ? true : null, 600);
  if (!shown) return null;
  return (
    <div className={`edge-moment pointer-events-none absolute inset-0 z-10 ${leaving ? "is-leaving" : ""}`} aria-hidden>
      <svg viewBox="-100 -100 200 200" className="edge-ring">
        <circle className="edge-draw" r="86" fill="none" />
        <circle className="edge-draw is-inner" r="80.5" fill="none" />
        <g className="edge-ticks">
          {EDGE_TICKS.map((i) => {
            const a = (i / EDGE_TICKS.length) * Math.PI * 2;
            const major = i % 10 === 0;
            const r0 = major ? 86.8 : 86.6;
            const r1 = major ? 90 : 88;
            return (
              <line
                key={i}
                x1={Math.round(Math.cos(a) * r0 * 1000) / 1000}
                y1={Math.round(Math.sin(a) * r0 * 1000) / 1000}
                x2={Math.round(Math.cos(a) * r1 * 1000) / 1000}
                y2={Math.round(Math.sin(a) * r1 * 1000) / 1000}
                className={major ? "is-major" : undefined}
              />
            );
          })}
        </g>
      </svg>
    </div>
  );
}
