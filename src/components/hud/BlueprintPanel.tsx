import { useEffect, useState } from "react";
import { useNav } from "@/lib/nav-store";
import { PlateStroke, usePresence } from "./PlateFrame";
import { LearnMore } from "./VisitSheet";

const PLATES = ["/karl/inner.jpg", "/karl/side.png"];

export function BlueprintPanel() {
  const open = useNav((s) => s.blueprintOpen);
  const setOpen = useNav((s) => s.setBlueprintOpen);
  const publicSite = useNav((s) => s.publicSite);
  const [cut, setCut] = useState(0);
  const [ready, setReady] = useState(false);
  const [held, setHeld] = useState(true);

  useEffect(() => {
    if (!open) return;
    let alive = true;
    let left = PLATES.length;
    setReady(false);
    setHeld(true);
    const finish = () => {
      left -= 1;
      if (alive && left <= 0) setReady(true);
    };
    for (const src of PLATES) {
      const img = new Image();
      img.onload = finish;
      img.onerror = finish;
      img.src = src;
    }
    const t = window.setTimeout(() => {
      if (alive) setHeld(false);
    }, 680);
    return () => {
      alive = false;
      window.clearTimeout(t);
    };
  }, [open]);

  const { shown, leaving } = usePresence(open ? true : null, 260);
  if (!shown) return null;
  const pct = Math.round(cut * 100);
  const live = ready && !held;

  return (
    <section className={`print-card holo-frame pointer-events-auto absolute ${leaving ? "pf-leave" : ""} bottom-4 right-4 top-24 z-30 flex w-[min(32rem,calc(100vw-2rem))] flex-col overflow-hidden`}>
      <PlateStroke variant="rail" />
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
        <div>
          <p className="font-mono text-micro tracking-[0.32em] text-cyan">KARL · SDF</p>
          <h2 className="mt-1 font-sans text-xl text-ivory">卡尔号图纸</h2>
        </div>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="font-sans text-micro tracking-widest text-muted"
        >
          关闭
        </button>
      </div>
      <div className="no-scrollbar flex-1 overflow-y-auto p-4">
        <div className={`clip-reveal relative aspect-[16/9] overflow-hidden border border-cyan/20 ${live ? "is-live" : "is-load"}`}>
          <img src="/karl/inner.jpg" alt="" className="absolute inset-0 h-full w-full object-contain" />
          <img
            src="/karl/side.png"
            alt=""
            className="absolute inset-0 h-full w-full object-contain"
            style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}
          />
          {live ? (
            <span
              className="pointer-events-none absolute inset-y-0 z-[2] w-px bg-cyan-hot"
              style={{ left: `${pct}%` }}
            />
          ) : null}
          <span className="clip-glitch" aria-hidden />
          {live ? (
            <p className="pointer-events-none absolute left-3 top-3 z-[2] font-mono text-micro tracking-[0.28em] text-cyan">
              {pct < 8 ? "SCHEMATIC" : pct > 92 ? "HULL" : "CUT"}
            </p>
          ) : null}
        </div>
        <label className="mt-3 block">
          <span className="mb-1 flex justify-between font-display text-micro tracking-[0.22em] text-muted">
            <span>图纸</span>
            <span>原生</span>
          </span>
          <input
            type="range"
            min={0}
            max={100}
            value={pct}
            onChange={(e) => setCut(Number(e.target.value) / 100)}
            className="hud-range w-full"
          />
        </label>
        {publicSite ? (
          <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-4">
            <p className="font-sans text-xs text-muted">完整图纸在展览现场展开。</p>
            <LearnMore />
          </div>
        ) : null}
      </div>
    </section>
  );
}
