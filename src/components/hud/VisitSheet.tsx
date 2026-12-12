import { TICKET_URL } from "@/lib/site";
import { useVisit } from "@/lib/visit-store";
import { PlateStroke } from "./PlateFrame";

export function LearnMore({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => useVisit.getState().setOpen(true)}
      className={`hud-btn h-8 px-3 font-display text-2xs tracking-[0.22em] text-path-hot ${className}`}
    >
      了解更多
    </button>
  );
}

export function VisitSheet() {
  const open = useVisit((s) => s.open);
  if (!open) return null;
  return (
    <div className="pointer-events-auto absolute inset-0 z-[80] flex items-end justify-center bg-[#070f18]/80 px-4 pb-8 sm:items-center">
      <section className="relative w-[min(26rem,100%)] p-5">
        <PlateStroke />
        <p className="font-display text-micro tracking-[0.32em] text-cyan">EXHIBITION</p>
        <h2 className="mt-2 font-sans text-xl tracking-[0.08em] text-ivory">到现场，走进这张星图</h2>
        <p className="mt-3 font-sans text-sm leading-relaxed text-muted">
          公元 3000 年，地球建成戴森球。这份百科记下了高级文明的坐标，以及前往它们的暗物质飞船图纸。展览里可以沿主航线航行，也可以成为创作百科的一员，跟八万年后的文明对话。
        </p>
        {TICKET_URL ? (
          <a
            href={TICKET_URL}
            target="_blank"
            rel="noreferrer"
            className="hud-btn is-on mt-5 flex h-11 items-center justify-center font-display text-2xs tracking-[0.28em] text-cyan-hot"
          >
            购买展览门票
          </a>
        ) : (
          <p className="mt-5 border border-line px-3 py-3 text-center font-display text-2xs tracking-[0.22em] text-cyan">
            购票通道即将开放
          </p>
        )}
        <button
          type="button"
          onClick={() => useVisit.getState().setOpen(false)}
          className="mt-3 w-full font-display text-micro tracking-[0.22em] text-muted"
        >
          回到星图
        </button>
      </section>
    </div>
  );
}
