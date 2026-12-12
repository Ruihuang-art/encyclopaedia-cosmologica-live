import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useNav } from "@/lib/nav-store";
import { solo } from "@/lib/solo";
import { DecodeTitle } from "./DecodeTitle";
import { TitleCanvas, type SeqClock } from "./TitleSequence";

const STAGES = [
  { at: 0, zh: "校准宇宙坐标系" },
  { at: 18, zh: "展开放射脉络" },
  { at: 38, zh: "铺设远航航线" },
  { at: 62, zh: "载入文明坐标" },
  { at: 84, zh: "全息投影就绪" },
] as const;

const STORY = [
  { at: 0, text: "公元 3000 年。" },
  { at: 2400, text: "地球建成戴森球，踏入卡尔达肖夫二级文明。" },
  { at: 5200, text: "随后，一份来自地外文明的礼物抵达——" },
  { at: 7800, text: "《宇宙百科全书》。" },
  {
    at: 10200,
    text: "其上记载宇宙中高级文明的坐标，以及建造暗物质飞船、前往这些文明的图纸。",
  },
] as const;

const DURATION = 7200;
const STORY_END = 13800;
const CUES = STORY.map((s) => s.at / 1000);
/** Title decode finishes ~6.4 s after the decode view opens (文明指南 resolves). */
const LOCK_AFTER = 6.4;
const PUSH_MS = 2700;

/**
 * Round 2 entry. The story and decode text are unchanged; the stage is a title sequence drawn on a
 * canvas (TitleSequence) — void, ignition, Dyson lattice, the gift, the Encyclopaedia sigil, then a
 * camera push through the sigil into the star map, where the 3D reveal (RevealRoot push + 宇宙脉络
 * growth from Earth) continues the same shot. The map canvas mounts and compiles behind the void
 * during the story; if it is not ready when 进入百科 is pressed the sigil holds and breathes.
 */
export function BootLoader() {
  const phase = useNav((s) => s.phase);
  const finishBoot = useNav((s) => s.finishBoot);
  const bootRef = useRef<"story" | "decode">(
    typeof document !== "undefined" && document.documentElement.dataset.bootView === "decode" ? "decode" : "story",
  );
  const [tick, setTick] = useState(0);
  const view = tick < 0 ? "story" : bootRef.current;
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const [canEnter, setCanEnter] = useState(false);
  const exitedRef = useRef(false);
  const stageRef = useRef<HTMLParagraphElement>(null);
  const seq = useRef({ decodeAt: -1, lockAt: -1, enterAt: -1, enterReq: false, holding: false });

  const seqNow = () => {
    const bootAt = Number(document.documentElement.dataset.bootAt || Date.now());
    return (Date.now() - bootAt) / 1000;
  };

  const proceed = () => {
    if (exitedRef.current) return;
    exitedRef.current = true;
    seq.current.holding = false;
    seq.current.enterReq = true;
    document.documentElement.dataset.bootDone = "1";
    document.documentElement.dataset.enterMap = "1";
    finishBoot();
    setLeaving(true);
    window.setTimeout(() => setGone(true), PUSH_MS);
  };

  const enterMap = () => {
    if (exitedRef.current || seq.current.holding) return;
    if (useNav.getState().canvasReady || solo()) {
      proceed();
      return;
    }
    // the map is still compiling: hold on the sigil, push the moment it is ready
    seq.current.holding = true;
    const unsub = useNav.subscribe((s) => {
      if (!s.canvasReady) return;
      unsub();
      proceed();
    });
  };

  const goDecode = useCallback(() => {
    if (bootRef.current === "decode") return;
    bootRef.current = "decode";
    const root = document.documentElement;
    root.dataset.bootView = "decode";
    if (!root.dataset.bootClock && root.dataset.bootDone !== "1") {
      root.dataset.bootClock = String(performance.now());
    }
    setTick((n) => n + 1);
  }, []);

  const onDecoded = useCallback(() => {
    if (seq.current.lockAt < 0) seq.current.lockAt = seqNow();
  }, []);

  useLayoutEffect(() => {
    if (view !== "decode") return;
    if (seq.current.decodeAt < 0) seq.current.decodeAt = seqNow();
    const root = document.documentElement;
    if (!root.dataset.bootClock && root.dataset.bootDone !== "1" && root.dataset.enterMap !== "1") {
      root.dataset.bootClock = String(performance.now());
    }
  }, [view]);

  useEffect(() => {
    if (view !== "story") return;
    const bootAt = Number(document.documentElement.dataset.bootAt || Date.now());
    const left = Math.max(0, STORY_END - (Date.now() - bootAt));
    const id = window.setTimeout(goDecode, left);
    return () => window.clearTimeout(id);
  }, [view, goDecode]);

  const enterRef = useRef(enterMap);
  enterRef.current = enterMap;

  useLayoutEffect(() => {
    const w = window as Window & { __bootEnter?: () => void };
    w.__bootEnter = () => enterRef.current();
    if (document.documentElement.dataset.enterMap === "1") w.__bootEnter();
    return () => {
      delete w.__bootEnter;
    };
  }, []);

  // decode status: the stage line follows the decode clock (no bar, no percentage)
  useLayoutEffect(() => {
    if (view !== "decode") return;
    if (document.documentElement.dataset.bootDone === "1" || document.documentElement.dataset.enterMap === "1") {
      if (stageRef.current) stageRef.current.textContent = "全息投影就绪";
      setCanEnter(true);
      return;
    }
    const t0 = performance.now();
    let finished = false;
    const step = () => {
      const elapsed = performance.now() - t0;
      const pct = Math.min(100, 8 + Math.min(1, elapsed / DURATION) * 92);
      const current = [...STAGES].reverse().find((s) => pct >= s.at) ?? STAGES[0];
      if (stageRef.current && stageRef.current.textContent !== current.zh) stageRef.current.textContent = current.zh;
      if (!finished && elapsed >= DURATION + 280) {
        finished = true;
        document.documentElement.dataset.bootDone = "1";
        setCanEnter(true);
      }
    };
    step();
    const iv = window.setInterval(step, 100);
    return () => window.clearInterval(iv);
  }, [view]);

  const clock = useCallback((): SeqClock => {
    const now = seqNow();
    const s = seq.current;
    if (s.enterReq && s.enterAt < 0) s.enterAt = now; // first frame after the map took over
    return {
      now,
      cues: CUES,
      decodeAt: s.decodeAt,
      lockAt: s.lockAt >= 0 ? s.lockAt : s.decodeAt >= 0 && document.documentElement.dataset.bootDone === "1" ? s.decodeAt + LOCK_AFTER : -1,
      enterAt: s.enterAt,
      holding: s.holding,
    };
  }, []);

  if (gone || (phase !== "boot" && !exitedRef.current)) return null;

  return (
    <div className={`absolute inset-0 z-50 text-ivory ${leaving ? "pointer-events-none is-leaving" : ""}`} data-boot-seq="">
      <TitleCanvas clock={clock} />
      <div className="boot-copy relative z-10 h-full w-full">
        <div id="boot-story" hidden={view !== "story"} className="absolute inset-0">
          <div className="boot-title-card absolute inset-x-0 top-[7%] text-center">
            <p className="font-display text-micro tracking-[0.42em] text-cyan/70">ENCYCLOPAEDIA COSMOLOGICA</p>
            <p className="mt-2 font-sans text-xs tracking-[0.16em] text-muted">文明纪事</p>
          </div>
          <div className="absolute inset-x-0 top-[71%] flex flex-col items-center px-6 text-center">
            <div className="story-slate seq-slate relative h-24 w-[min(44rem,92vw)]">
              {STORY.map((s, i) => {
                const nextAt = STORY[i + 1]?.at ?? STORY_END;
                return (
                  <p
                    key={s.at}
                    className={`story-line pointer-events-none absolute inset-x-6 top-1/2 font-sans text-[0.95rem] leading-relaxed sm:text-base ${
                      i === 0 ? "is-first" : ""
                    } ${i === STORY.length - 1 ? "is-last" : ""}`}
                    style={{ ["--story-dur" as string]: `${Math.max(900, nextAt - s.at)}ms`, animationDelay: `${s.at}ms` }}
                  >
                    {s.text}
                  </p>
                );
              })}
            </div>
            <button
              type="button"
              data-skip-intro=""
              onClick={goDecode}
              className="boot-skip mt-6 h-10 min-w-[8rem] px-7 font-sans text-xs tracking-[0.18em] text-cyan-hot"
            >
              跳过介绍
            </button>
          </div>
        </div>
        <div id="boot-decode" className="absolute inset-x-0 top-[53%] flex flex-col items-center px-6 text-center" hidden={view !== "decode"}>
          <div className="seq-title">
            <p className="font-title text-xs tracking-[0.32em] text-cyan sm:text-sm">
              <DecodeTitle text="ENCYCLOPAEDIA COSMOLOGICA" nonce="d" delay={280} scrambleMs={0} charMs={150} />
            </p>
            <h1 className="mt-4 font-title text-4xl tracking-[0.1em] sm:text-5xl">
              <DecodeTitle text="宇宙百科全书" nonce="d" delay={4480} scrambleMs={0} charMs={160} />
            </h1>
            <p className="mt-3 font-title tracking-[0.2em] text-cyan">
              <DecodeTitle text="文明指南" nonce="d" delay={5680} scrambleMs={0} charMs={160} onDone={onDecoded} />
            </p>
          </div>
          <p id="boot-status" className="boot-signal mt-7 font-display text-micro tracking-[0.22em] text-cyan">
            解码地外文明信号中
          </p>
          <p id="boot-stage" ref={stageRef} className="mt-2 font-display text-micro tracking-[0.18em] text-ivory/70">
            校准宇宙坐标系
          </p>
          <button
            id="boot-enter"
            type="button"
            data-enter-map=""
            onClick={enterMap}
            className={`${canEnter ? "" : "boot-enter-wait"} boot-skip relative z-30 mt-7 h-11 min-w-[9rem] px-7 font-sans text-sm tracking-[0.22em] text-cyan-hot`}
          >
            进入百科
          </button>
        </div>
      </div>
    </div>
  );
}
