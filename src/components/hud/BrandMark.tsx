/** Logo mark. `play` starts the one-shot decode; it does not restart on its own. */
export function BrandMark({ className = "", play = true }: { className?: string; play?: boolean }) {
  return (
    <span className={`brand-mark ${play ? "is-play" : ""} ${className}`} aria-hidden>
      <img src="/brand/mark.png" alt="" className="brand-mark-img" draggable={false} />
      <span className="brand-mark-tear" />
      <span className="brand-mark-scan" />
    </span>
  );
}
