import { useEffect, useRef } from "react";
import { useGesture } from "@/lib/gesture-store";
import { useNav } from "@/lib/nav-store";
import { startGestures } from "@/lib/gestures";

export function GestureToggle() {
  const status = useGesture((s) => s.status);
  const setStatus = useGesture((s) => s.setStatus);

  const onClick = async () => {
    if (status === "live" || status === "requesting") {
      window.dispatchEvent(new Event("galactica-stop-gestures"));
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia) {
      setStatus("error", "当前环境无法开启相机");
      return;
    }
    setStatus("requesting");
    window.dispatchEvent(new Event("galactica-start-gestures"));
  };

  const live = status === "live";
  const label =
    status === "requesting"
      ? "开启中"
      : live
        ? "关闭手势"
        : status === "denied"
          ? "相机被拒"
          : "手势";

  return (
    <button
      type="button"
      id="gesture-toggle"
      onClick={onClick}
      className={`hud-btn px-3 py-2 font-display text-2xs tracking-[0.22em] ${
        live ? "is-on text-cyan-hot" : "text-ivory"
      }`}
    >
      {label}
    </button>
  );
}

function ProgressRing({ value, color }: { value: number; color: string }) {
  const r = 14;
  const c = 2 * Math.PI * r;
  return (
    <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 36 36" aria-hidden>
      <circle cx="18" cy="18" r={r} fill="none" stroke="rgba(124, 200, 221,0.18)" strokeWidth="1.4" />
      <circle
        cx="18"
        cy="18"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="1.6"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - value)}
        strokeLinecap="square"
      />
    </svg>
  );
}

const HINTS = [
  { id: "orbit", zh: "张开手掌", act: "环视" },
  { id: "pinch", zh: "捏合", act: "远近" },
  { id: "point", zh: "指向停留", act: "进入" },
  { id: "exit", zh: "握拳", act: "返回" },
] as const;

export function GestureHud() {
  const status = useGesture((s) => s.status);
  const label = useGesture((s) => s.label);
  const kind = useGesture((s) => s.kind);
  const error = useGesture((s) => s.error);
  const point = useGesture((s) => s.point);
  const dwell = useGesture((s) => s.dwell);
  const confirm = useGesture((s) => s.confirm);
  const phase = useNav((s) => s.phase);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stopRef = useRef<null | (() => void)>(null);

  useEffect(() => {
    const start = async () => {
      const video = videoRef.current;
      const overlay = canvasRef.current;
      if (!video || !overlay) return;
      try {
        stopRef.current = await startGestures(video, overlay);
      } catch (err) {
        const name = err instanceof Error ? err.name : "";
        if (name === "NotAllowedError" || name === "PermissionDeniedError") {
          useGesture.getState().setStatus("denied", "相机权限被拒绝，可继续触控导航");
        } else {
          useGesture.getState().setStatus("error", "手势模块未能启动，可继续触控导航");
        }
      }
    };
    const stop = () => {
      stopRef.current?.();
      stopRef.current = null;
    };
    const onStart = () => void start();
    window.addEventListener("galactica-start-gestures", onStart);
    window.addEventListener("galactica-stop-gestures", stop);
    return () => {
      window.removeEventListener("galactica-start-gestures", onStart);
      window.removeEventListener("galactica-stop-gestures", stop);
      stop();
    };
  }, []);

  const showPip = status === "live" || status === "requesting";
  const hint =
    status === "live"
      ? label
      : status === "off"
        ? "触控拖拽 · 可选手势"
        : error ?? "";

  return (
    <>
      {point && status === "live" && kind === "point" ? (
        <div
          className="pointer-events-none absolute z-30 size-11 -translate-x-1/2 -translate-y-1/2"
          style={{
            left: `${(point.x * 0.5 + 0.5) * 100}%`,
            top: `${(-point.y * 0.5 + 0.5) * 100}%`,
          }}
        >
          <ProgressRing value={dwell} color="#d9eef5" />
          <span className="absolute inset-[14px] border border-ice/90" />
          <span className="absolute left-1/2 top-[8px] h-[calc(100%-16px)] w-px -translate-x-1/2 bg-cyan/40" />
          <span className="absolute top-1/2 left-[8px] h-px w-[calc(100%-16px)] -translate-y-1/2 bg-cyan/40" />
        </div>
      ) : null}

      {status === "live" && kind === "exit" && confirm > 0 ? (
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-30 size-16 -translate-x-1/2 -translate-y-1/2">
          <ProgressRing value={confirm} color="#f3d9b4" />
        </div>
      ) : null}

      <div className="pointer-events-none absolute right-4 top-28 z-20 flex flex-col items-end gap-2 sm:right-6">
        <div
          className={`holo-frame relative overflow-hidden ${
            showPip ? "h-[3.6rem] w-[6.2rem] opacity-100" : "h-0 w-0 opacity-0"
          } transition-[opacity,width,height] duration-300`}
        >
          <span className="holo-corner tl" />
          <span className="holo-corner tr" />
          <span className="holo-corner bl" />
          <span className="holo-corner br" />
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            style={{
              transform: "scaleX(-1)",
              filter: "brightness(0.12) contrast(1.12) saturate(0.12)",
            }}
            playsInline
            muted
          />
          <div className="pointer-events-none absolute inset-0 bg-void/60" />
          <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
          <span className="absolute left-2 top-1.5 inline-flex items-center gap-1 font-display text-micro tracking-[0.24em] text-cyan/80">
            <span className="inline-block size-1.5 bg-cyan" />
            手势
          </span>
        </div>

        {hint ? (
          <p className="max-w-[11rem] text-right font-sans text-micro tracking-[0.18em] text-muted">
            {hint}
            {phase === "arrived" && status === "live" && kind !== "exit" ? " · 握拳返回" : ""}
          </p>
        ) : null}
      </div>

      {phase !== "transit" && phase !== "arrived" ? (
      <div className="pointer-events-none absolute right-4 top-[7.6rem] z-20 flex flex-col items-end gap-1.5 sm:right-6 sm:top-[8.2rem]">
        <ul className="flex flex-col items-end gap-1.5">
          {HINTS.map((h) => {
            const on = status === "live" && kind === h.id;
            return (
              <li
                key={h.id}
                className={`flex items-baseline gap-1.5 font-display text-micro tracking-[0.2em] ${
                  on ? "text-cyan-hot" : "text-muted"
                }`}
              >
                <span className={`inline-block size-1 ${on ? "bg-cyan-hot" : "bg-muted/70"}`} />
                <span>{h.zh}</span>
                <span className={on ? "text-ivory" : "text-faint"}>{h.act}</span>
              </li>
            );
          })}
        </ul>
      </div>
      ) : null}
    </>
  );
}
