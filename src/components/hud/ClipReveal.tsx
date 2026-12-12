import { useEffect, useRef, useState } from "react";

/** Archive clip. A tearing decode plate holds until the first frame is in, and at least a short beat. */
export function ClipReveal({
  src,
  poster,
  className = "",
  fit = "cover",
}: {
  src: string;
  poster?: string;
  className?: string;
  fit?: "cover" | "contain";
}) {
  const [ready, setReady] = useState(false);
  const [held, setHeld] = useState(true);
  const live = ready && !held;

  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setReady(false);
    setHeld(true);
    const v = videoRef.current;
    if (v && v.readyState >= 2) setReady(true);
    const t = window.setTimeout(() => setHeld(false), 680);
    return () => window.clearTimeout(t);
  }, [src]);

  return (
    <div className={`clip-reveal ${live ? "is-live" : "is-load"} ${poster ? "has-poster" : ""} ${className}`}>
      {poster ? (
        <img
          src={poster}
          alt=""
          decoding="async"
          className={`clip-poster ${fit === "contain" ? "object-contain" : "object-cover"}`}
        />
      ) : null}
      <video
        key={src}
        ref={videoRef}
        src={src}
        poster={poster || undefined}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onCanPlay={() => setReady(true)}
        className={`h-full w-full ${fit === "contain" ? "object-contain" : "object-cover"}`}
      />
      <span className="clip-glitch" aria-hidden />
    </div>
  );
}
