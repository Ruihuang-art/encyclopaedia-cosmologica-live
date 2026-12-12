import { memo, useLayoutEffect, useRef } from "react";

const GLYPHS = "ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟꛈꛉꛊꛋᛪᚡᚤᛩΔΛΞΦΨΩЖЮѢ";

function scramble(text: string, tick: number) {
  return Array.from(text)
    .map((ch, i) => {
      if (ch === " " || ch === "·" || ch === "《" || ch === "》" || ch === "/" || ch === "-") return ch;
      return GLYPHS[(tick + i * 11) % GLYPHS.length]!;
    })
    .join("");
}

function paint(text: string, elapsed: number, scrambleMs: number, charMs: number, flicker: number) {
  const target = Array.from(text);
  if (elapsed < scrambleMs) return scramble(text, flicker);
  const resolved = Math.min(target.length, Math.floor((elapsed - scrambleMs) / charMs) + 1);
  return target
    .map((ch, i) => {
      if (ch === " " || ch === "·" || ch === "《" || ch === "》" || ch === "/" || ch === "-") return ch;
      if (i < resolved) return ch;
      return GLYPHS[(flicker + i * 11) % GLYPHS.length]!;
    })
    .join("");
}

export const DecodeTitle = memo(function DecodeTitle({
  text,
  className = "",
  delay = 0,
  scrambleMs = 900,
  charMs = 85,
  onDone,
}: {
  text: string;
  className?: string;
  delay?: number;
  scrambleMs?: number;
  charMs?: number;
  nonce?: string;
  onDone?: () => void;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const doneRef = useRef(false);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const host = el.closest("#boot-decode") as HTMLElement | null;
    let iv = 0;
    let obs: MutationObserver | null = null;
    let cancelled = false;

    const showFinal = () => {
      el.dataset.locked = "1";
      el.style.visibility = "visible";
      el.textContent = text;
      el.classList.remove("is-scrambling");
      el.classList.add("is-done");
      if (!doneRef.current) {
        doneRef.current = true;
        onDone?.();
      }
    };

    const locked =
      doneRef.current ||
      el.dataset.locked === "1" ||
      host?.dataset.done === "1" ||
      document.documentElement.dataset.bootDone === "1";
    if (locked) {
      showFinal();
      return;
    }

    const start = () => {
      if (cancelled || doneRef.current || el.dataset.locked === "1") return;
      if (host?.hidden) return;
      const origin = Number(document.documentElement.dataset.bootClock || 0);
      if (!origin) return;
      if (el.dataset.ticking === "1") return;
      el.dataset.ticking = "1";
      const total = delay + scrambleMs + Array.from(text).length * charMs + 80;
      const step = () => {
        if (doneRef.current || el.dataset.locked === "1") return;
        const now = performance.now();
        if (now - origin >= total) {
          window.clearInterval(iv);
          showFinal();
          return;
        }
        const local = now - origin - delay;
        if (local < 0) {
          el.style.visibility = "hidden";
          if (el.textContent !== text) el.textContent = text;
          return;
        }
        el.style.visibility = "visible";
        const next = paint(text, local, scrambleMs, charMs, Math.floor(now / 40));
        if (el.textContent !== next) el.textContent = next;
      };
      step();
      iv = window.setInterval(step, 32);
    };

    start();
    if (!cancelled && el.dataset.locked !== "1" && el.dataset.ticking !== "1") {
      obs = new MutationObserver(start);
      const watch: Element[] = [];
      if (host) watch.push(host);
      watch.push(document.documentElement);
      for (const node of watch) obs.observe(node, { attributes: true, attributeFilter: ["hidden", "data-boot-clock"] });
    }

    return () => {
      cancelled = true;
      obs?.disconnect();
      if (document.documentElement.dataset.enterMap === "1") window.clearInterval(iv);
    };
  }, [text, delay, scrambleMs, charMs, onDone]);

  return (
    <span
      ref={ref}
      className={`decode-title is-scrambling ${className}`}
      aria-label={text}
      data-delay={delay}
      data-scramble={scrambleMs}
      data-char={charMs}
      suppressHydrationWarning
    />
  );
});
