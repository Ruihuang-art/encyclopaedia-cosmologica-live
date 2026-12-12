import { useEffect, useRef, useState } from "react";
import {
  SHOW_CHAPTERS,
  SHOW_CLOSE_AT,
  SHOW_DURATION,
  SHOW_EDGE_AT,
  SHOW_ENTER_AT,
  SHOW_MOVE_AT,
  SHOW_PANORAMA_AT,
  SHOW_PULLBACK_AT,
  beatAt,
  formatShowClock,
  sampleShow,
} from "@/lib/show";
import { useShow } from "@/lib/show-store";
import { useNav } from "@/lib/nav-store";
import { siteUrl } from "@/lib/site";
import { pullShowClock, pushShowClock } from "@/lib/show-sync";
import { Plate } from "./PlateFrame";

export function CinemaClock() {
  const mode = useShow((s) => s.mode);
  const role = useShow((s) => s.role);

  useEffect(() => {
    if (mode !== "cinema" || role !== "lead") return;
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    const loop = (now: number) => {
      const dt = Math.min(0.08, (now - last) / 1000);
      last = now;
      const st = useShow.getState();
      if (st.playing) {
        const next = st.t + dt;
        if (next >= SHOW_DURATION) useShow.setState({ t: SHOW_DURATION, playing: false });
        else useShow.setState({ t: next });
      }
      acc += dt;
      if (acc >= 0.6) {
        acc = 0;
        const cur = useShow.getState();
        void pushShowClock({ data: { t: cur.t, playing: cur.playing } }).catch(() => {});
      }
      const pose = sampleShow(useShow.getState().t);
      const nav = useNav.getState();
      if (pose.kind === "fly") {
        useNav.setState({
          phase: "transit",
          selectedId: pose.id,
          cruise: false,
          guide: false,
          flightRequest: null,
          telemetry: {
            destId: pose.id,
            progress: pose.progress,
            remaining: 1 - pose.progress,
            speed: 18 + pose.progress * 22,
            cam: { x: pose.cam[0], y: pose.cam[1], z: pose.cam[2] },
          },
        });
      } else if (nav.phase !== "arrived" || nav.selectedId !== pose.id) {
        useNav.getState().arrive(pose.id);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [mode, role]);

  useEffect(() => {
    if (mode !== "cinema" || role !== "follow") return;
    let stop = false;
    const tick = async () => {
      try {
        const clock = await pullShowClock();
        if (stop) return;
        const t = clock.playing ? clock.t + clock.lag_ms / 1000 : clock.t;
        useShow.setState({
          t: Math.max(0, Math.min(SHOW_DURATION, t)),
          playing: clock.playing,
          synced: clock.live,
        });
        const pose = sampleShow(useShow.getState().t);
        const nav = useNav.getState();
        if (pose.kind === "fly") {
          useNav.setState({
            phase: "transit",
            selectedId: pose.id,
            telemetry: {
              destId: pose.id,
              progress: pose.progress,
              remaining: 1 - pose.progress,
              speed: 18,
              cam: { x: pose.cam[0], y: pose.cam[1], z: pose.cam[2] },
            },
          });
        } else if (nav.phase !== "arrived" || nav.selectedId !== pose.id) {
          useNav.getState().arrive(pose.id);
        }
      } catch {
        if (!stop) useShow.setState({ synced: false });
      }
    };
    void tick();
    const id = window.setInterval(() => void tick(), 800);
    return () => {
      stop = true;
      window.clearInterval(id);
    };
  }, [mode, role]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (useShow.getState().role !== "lead") return;
      if (e.key === "h" || e.key === "H") useShow.getState().toggleHud();
      if (e.key === " ") {
        e.preventDefault();
        useShow.getState().toggle();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // QA / lockstep recording hooks (cinema lead only).
  useEffect(() => {
    if (mode !== "cinema" || role !== "lead") return;
    const w = window as Window & {
      __showSeek?: (t: number, play?: boolean) => void;
      __showGet?: () => { t: number; playing: boolean; hud: boolean };
      __showHud?: (on: boolean) => void;
    };
    w.__showSeek = (t, play = true) => useShow.getState().seek(t, play);
    w.__showGet = () => {
      const s = useShow.getState();
      return { t: s.t, playing: s.playing, hud: s.hud };
    };
    w.__showHud = (on) => useShow.setState({ hud: !!on });
    return () => {
      delete w.__showSeek;
      delete w.__showGet;
      delete w.__showHud;
    };
  }, [mode, role]);

  return null;
}

function modeLabel(t: number) {
  if (t >= SHOW_PANORAMA_AT) return { key: "hold", text: "全景" };
  if (t >= SHOW_PULLBACK_AT) return { key: "hold", text: "拉远" };
  if (t >= SHOW_EDGE_AT) return { key: "storm", text: "风暴" };
  const beat = beatAt(t);
  if (beat.kind === "fly") return { key: "jump", text: "跃迁" };
  if (t < SHOW_ENTER_AT) return { key: "boot", text: t < 18 ? "介绍" : "解码" };
  if (t < SHOW_MOVE_AT) return { key: "hold", text: "驻留" };
  return { key: "hold", text: "驻留" };
}

export function CinemaHud() {
  const t = useShow((s) => s.t);
  const playing = useShow((s) => s.playing);
  const hud = useShow((s) => s.hud);
  const beat = beatAt(t);
  const mode = modeLabel(t);
  const phase = t < SHOW_ENTER_AT ? (t < 18 ? "介绍" : "解码") : t < SHOW_MOVE_AT ? "驻留地球" : beat.label;
  // Keep the tour dock dead during the ship-close outro (never pop it as chrome folds away).
  const closing = t >= SHOW_CLOSE_AT;
  const showDock = hud && !closing;

  return (
    <>
      {!closing ? (
      <button
        type="button"
        onClick={() => useShow.getState().toggleHud()}
        className="cinema-hide"
        title="导览台"
      >
        {hud ? "收起" : "导览"}
      </button>
      ) : null}
      {showDock ? (
        <section className="cine-dock pointer-events-auto absolute bottom-3 z-30">
          <Plate mark="stub" variant="dock" className="px-3 py-2">
            <div className="flex items-center gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex items-end justify-between gap-3">
                  <div className="flex min-w-0 items-baseline gap-2">
                    <span className={`cine-mode-pill is-${mode.key}`}>{mode.text}</span>
                    <p className="truncate font-sans text-xs tracking-[0.14em] text-ivory">{phase}</p>
                  </div>
                  <p className="shrink-0 font-mono text-sm tracking-wider text-path-hot tabular-nums">
                    {formatShowClock(t)}
                    <span className="cine-clock-dur"> / {formatShowClock(SHOW_DURATION)}</span>
                  </p>
                </div>
                {/* Hairline chapter ticks — clickable, no progress bar. */}
                <ol className="cine-chapters" aria-label="章节">
                  {SHOW_CHAPTERS.map((ch, i) => {
                    const end = SHOW_CHAPTERS[i + 1]?.t ?? SHOW_DURATION;
                    const state = t >= end ? "done" : t >= ch.t ? "on" : "next";
                    return (
                      <li key={ch.t} data-state={state} title={`${ch.label} · ${formatShowClock(ch.t)}`}>
                        <button
                          type="button"
                          className="cine-chapter-hit"
                          onClick={() => useShow.getState().seek(ch.t)}
                        >
                          <i />
                          <span>{ch.short}</span>
                          <em>{formatShowClock(ch.t)}</em>
                        </button>
                      </li>
                    );
                  })}
                </ol>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => useShow.getState().toggle()}
                    className="hud-btn is-on h-7 px-2 font-display text-2xs tracking-[0.16em] text-cyan-hot"
                  >
                    {playing ? "暂停" : "播放"}
                  </button>
                  {SHOW_CHAPTERS.map((ch) => (
                    <button
                      key={`seek-${ch.t}`}
                      type="button"
                      onClick={() => useShow.getState().seek(ch.t)}
                      className={`hud-btn h-7 px-2 font-display text-2xs tracking-[0.16em] ${
                        t >= ch.t && t < (SHOW_CHAPTERS.find((c) => c.t > ch.t)?.t ?? SHOW_DURATION + 1)
                          ? "text-path-hot"
                          : "text-muted"
                      }`}
                      title={formatShowClock(ch.t)}
                    >
                      {ch.short}
                    </button>
                  ))}
                </div>
              </div>
              <WatchMark />
            </div>
          </Plate>
        </section>
      ) : null}
    </>
  );
}

function WatchMark() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [url] = useState(() => siteUrl("/watch"));
  useEffect(() => {
    void import("qrcode").then((QR) => {
      if (ref.current) {
        void QR.toCanvas(ref.current, url, {
          width: 52,
          margin: 1,
          color: { dark: "#d4e5ee", light: "#060a10" },
        });
      }
    });
  }, [url]);
  return (
    <div className="flex w-[4.2rem] shrink-0 items-center">
      <canvas ref={ref} width={52} height={52} />
    </div>
  );
}
