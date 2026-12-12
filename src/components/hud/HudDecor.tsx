function Bracket({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" aria-hidden>
      <path d="M10 52V16H52" stroke="currentColor" strokeWidth="1.4" />
      <path d="M10 10H28M10 10V28" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function HudDecor() {
  return (
    <div className="pointer-events-none absolute inset-0 z-[15] text-cyan">
      <Bracket className="absolute left-3 top-3 h-20 w-20 opacity-80" />
      <Bracket className="absolute right-3 top-3 h-20 w-20 rotate-90 opacity-80" />
      <Bracket className="absolute bottom-3 left-3 h-20 w-20 -rotate-90 opacity-80" />
      <Bracket className="absolute bottom-3 right-3 h-20 w-20 rotate-180 opacity-80" />
    </div>
  );
}
