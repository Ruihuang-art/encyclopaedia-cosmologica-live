import { useEffect, useState } from "react";
import {
  bootEpoch,
  bootReady,
  BOOT_MAX_MS,
  BOOT_MIN_MS,
  bootGate,
  releaseOpticsMount,
  opticsMountDue,
  armBootPerf,
  bootMark,
  releaseShip,
  waitSmoothFrames,
} from "@/lib/boot-gate";
import { useShow } from "@/lib/show-store";

/**
 * Brief middle-viewport veil while the scene warms. Corners + rules only — no reticle /
 * title spectacle. The long soft boot lives on the peripheral ship chrome (CineFrame).
 * Clipped to the Shell hole so SPECTRUM / HELM / SYSTEMS / side bays stay visible.
 */
export function BootHud({ leaving = false }: { leaving?: boolean }) {
  const [delay] = useState(() => (typeof window === "undefined" ? 0 : -(performance.now() - bootEpoch()) / 1000));
  return (
    <div
      className="boot-hud pointer-events-none absolute inset-0 z-[60]"
      data-leaving={leaving ? "1" : "0"}
      style={{ ["--bd" as string]: `${Math.min(0, delay)}s` }}
      aria-hidden
    >
      <div className="bh-corner bh-tl" />
      <div className="bh-corner bh-tr" />
      <div className="bh-corner bh-bl" />
      <div className="bh-corner bh-br" />
      <div className="bh-rule bh-rule-top" />
      <div className="bh-rule bh-rule-bot" />
      <div className="bh-vrule bh-vrule-l" />
      <div className="bh-vrule bh-vrule-r" />
    </div>
  );
}

/**
 * Parks the show clock until the scene is warm, then soft-fades the middle veil and starts
 * the show. Peripheral ship chrome keeps assembling on its own longer timeline.
 */
export function CinemaPreboot({ onStart }: { onStart: () => void }) {
  const [state, setState] = useState<"boot" | "leaving" | "done">("boot");
  useEffect(() => {
    let live = true;
    const stopPerf = armBootPerf();
    void (document.fonts?.ready ?? Promise.resolve()).then(() => (bootGate.fonts = true));
    const t0 = bootEpoch();
    const id = window.setInterval(() => {
      const el = performance.now() - t0;
      if (!live) return;
      if (opticsMountDue()) releaseOpticsMount();
      if (el < BOOT_MIN_MS) return;
      if (bootReady() || el > BOOT_MAX_MS) {
        window.clearInterval(id);
        bootMark("leaving");
        setState("leaving");
        releaseOpticsMount();
        window.setTimeout(() => {
          if (!live) return;
          bootMark("start");
          onStart();
          requestAnimationFrame(() => bootMark("start+1raf"));
          // the start long task lands here while the ship chrome is still parked on frame 0;
          // once frames are smooth again, rewind the show and let the assembly play from 0.
          void waitSmoothFrames().then(() => {
            if (!live) return;
            // Mid-show seek (tour/recorder) must keep its t — never rewind into boot unfold.
            const cur = useShow.getState().t;
            if (cur < 16) useShow.getState().seek(0, true);
            releaseShip();
          });
        }, 450);
        window.setTimeout(() => { if (live) { bootMark("done"); setState("done"); } }, 1100);
      }
    }, 100);
    return () => {
      live = false;
      window.clearInterval(id);
      stopPerf?.();
    };
  }, [onStart]);
  if (state === "done") return null;
  return <BootHud leaving={state === "leaving"} />;
}
