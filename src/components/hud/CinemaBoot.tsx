import { useCallback, useRef } from "react";
import { SHOW_DECODE_AT, SHOW_ENTER_AT, SHOW_STORY, decodeAt, storyIndex } from "@/lib/show";
import { useShow } from "@/lib/show-store";
import { TitleCanvas, type SeqClock } from "./TitleSequence";

const LINES = [
  { text: "ENCYCLOPAEDIA COSMOLOGICA", lag: 1.15, scramble: 0.45, char: 0.045 },
  { text: "宇宙百科全书", lag: 2.9, scramble: 0.4, char: 0.09 },
  { text: "文明指南", lag: 4.15, scramble: 0.35, char: 0.09 },
] as const;
const CUES = SHOW_STORY.map((s) => s.t);
/** 文明指南 resolves at lag + scramble + chars·char ≈ 4.86 s into the decode. */
const LOCK_AT = SHOW_DECODE_AT + LINES[2].lag + LINES[2].scramble + LINES[2].text.length * LINES[2].char;
const PUSH = 2.7;

function lineAt(i: 0 | 1 | 2, elapsed: number, locked: [boolean, boolean, boolean]) {
  const line = LINES[i];
  if (locked[i]) return line.text;
  if (elapsed < line.lag) return "\u00a0";
  const shown = decodeAt(line.text, elapsed - line.lag, line.scramble, line.char);
  if (shown === line.text) locked[i] = true;
  return locked[i] ? line.text : shown;
}

/**
 * Cinema / watch entry: the same title sequence as live, driven by show.t (seek-safe), inside the
 * console's viewport. Story 0:00–0:18, decode 0:18–0:28, enter 0:28 — unchanged; at 0:28 the camera
 * pushes through the sigil (CameraRig adds the matching 3D dolly) while 宇宙脉络 grows from Earth.
 */
export function CinemaBoot({ armed = true }: { armed?: boolean }) {
  const t = useShow((s) => s.t);
  const locked = useRef<[boolean, boolean, boolean]>([false, false, false]);
  const clock = useCallback((): SeqClock => {
    const now = useShow.getState().t;
    return {
      now,
      cues: CUES,
      decodeAt: now >= SHOW_DECODE_AT ? SHOW_DECODE_AT : -1,
      lockAt: now >= LOCK_AT ? LOCK_AT : -1,
      enterAt: now >= SHOW_ENTER_AT ? SHOW_ENTER_AT : -1,
    };
  }, []);
  if (t < SHOW_DECODE_AT - 0.4) locked.current = [false, false, false];
  // After the push the (fully transparent, idle) title canvas stays mounted: tearing the
  // full-screen layer down while the map runs cost a ~250 ms compositor hitch at 0:30.7.
  if (t >= SHOW_ENTER_AT + PUSH)
    return (
      <div className="pointer-events-none absolute inset-0 z-[26]" aria-hidden>
        <div className="cine-story cine-seq">
          <TitleCanvas clock={clock} />
        </div>
      </div>
    );

  const textFade = t >= SHOW_ENTER_AT ? Math.max(0, 1 - (t - SHOW_ENTER_AT) / 0.45) : 1;
  const decoding = t >= SHOW_DECODE_AT;
  const idx = storyIndex(Math.min(t, SHOW_DECODE_AT - 0.01));
  const elapsed = t - SHOW_DECODE_AT;
  const unlocked = t >= LOCK_AT + 0.6;

  return (
    <div className="pointer-events-none absolute inset-0 z-[26]">
      <div className="cine-story cine-seq">
        <TitleCanvas clock={clock} />
        <div className="relative h-full w-full" style={{ opacity: armed ? textFade : 0 }}>
          {!decoding ? (
            <div className="absolute inset-x-0 top-[72%] flex justify-center">
              <div className="story-slate seq-slate relative h-24 w-[min(40rem,92%)]">
                {SHOW_STORY.map((s, i) => {
                  const dist = i - idx;
                  const on = dist === 0;
                  return (
                    <p
                      key={s.t}
                      className="pointer-events-none absolute left-1/2 top-1/2 w-[min(36rem,92%)] text-center font-sans leading-relaxed"
                      style={{
                        fontSize: "1.02rem",
                        opacity: on ? 1 : 0,
                        filter: on ? "none" : "blur(1.6px)",
                        transform: `translate(-50%, calc(-50% + ${dist * 0.9}rem))`,
                        transition: "opacity 0.6s ease, transform 0.6s ease, filter 0.6s ease",
                      }}
                    >
                      {s.text}
                    </p>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="absolute inset-x-0 top-[56%] flex flex-col items-center text-center">
              <p className="font-title text-xs tracking-[0.32em] text-cyan sm:text-sm">{lineAt(0, elapsed, locked.current)}</p>
              <h1 className="mt-4 font-title text-4xl tracking-[0.1em] sm:text-5xl">{lineAt(1, elapsed, locked.current)}</h1>
              <p className="mt-3 font-title tracking-[0.2em] text-cyan">{lineAt(2, elapsed, locked.current)}</p>
              <p className="boot-signal mt-7 font-display text-micro tracking-[0.22em] text-cyan">
                {unlocked ? "信号已解锁" : "解码地外文明信号中"}
              </p>
              <p className="mt-2 font-display text-micro tracking-[0.28em] text-ivory/70">载入文明坐标</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
