import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useCallback, useEffect, useMemo, useRef, useState, type ComponentType } from "react";
import * as THREE from "three";
import { OVERVIEW } from "@/lib/civilizations";
import { useNav } from "@/lib/nav-store";
import { GalaxyScene } from "./GalaxyScene";
import { solo } from "@/lib/solo";
import { sceneFocus } from "@/lib/scene-focus";
import { CameraRig } from "./CameraRig";
import { FirstFramePing, GestureBridge } from "./GestureBridge";
import { perfWrapRenderer } from "@/lib/studio-perf";
import { mapAnchor, mapLite, LITE_IDLE_FPS } from "@/lib/map-lite";
import { bootGate, onOpticsMount } from "@/lib/boot-gate";

/** cinema pre-roll: count rendered frames so the boot gate knows the scene is warm */
function BootFrames() {
  useFrame(() => {
    bootGate.frames++;
  });
  return null;
}

/** Compile every material once so entering never stalls.
 *  Cinema: wait ~1.8s so BootHud hairline motion stays compositor-smooth for the first
 *  beats; the compile hitch still lands under the overlay, well before BOOT_MIN. */
function Warmup() {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const camera = useThree((s) => s.camera);
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    const cinema = typeof window !== "undefined" && window.location.pathname.startsWith("/cinema");
    let raf = 0;
    let timer = 0;
    const run = () => {
      try {
        gl.compile(scene, camera);
      } catch {
        /* compile is an optimisation only */
      }
      invalidate();
    };
    if (cinema) {
      timer = window.setTimeout(() => {
        raf = requestAnimationFrame(run);
      }, 1800);
    } else {
      raf = requestAnimationFrame(run);
    }
    return () => {
      if (timer) window.clearTimeout(timer);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [gl, scene, camera, invalidate]);
  return null;
}

/**
 * Studio carousel: shift the projection centre so the camera's target sits in the
 * free area beside the civ panel (fractions of the viewport; eased, so leaving the
 * carousel recentres smoothly). Uses camera.setViewOffset — no extra render pass.
 */
function ViewShift({ x, y }: { x: number; y: number }) {
  const cur = useRef({ x: 0, y: 0 });
  useEffect(() => mapLite.kick(3000), [x, y]); // lite map: render every frame while easing
  useFrame(({ camera, size }, dt) => {
    const k = 1 - Math.exp(-Math.min(dt, 0.1) * 2.2);
    const c = cur.current;
    c.x += (x - c.x) * k;
    c.y += (y - c.y) * k;
    const cam = camera as THREE.PerspectiveCamera;
    if (Math.abs(c.x) < 1e-4 && Math.abs(c.y) < 1e-4) {
      if (cam.view?.enabled) cam.clearViewOffset();
      return;
    }
    const w = size.width;
    const h = size.height;
    cam.setViewOffset(w, h, -c.x * w, -c.y * h, w, h);
  });
  return null;
}

/** studio: project mapAnchor.target into viewport px on every rendered frame (after CameraRig / ViewShift) */
function MapAnchor() {
  const v = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ camera, size }) => {
    const t = mapAnchor.target;
    if (!t) {
      mapAnchor.ok = false;
      return;
    }
    camera.updateMatrixWorld();
    v.set(t[0], t[1], t[2]).project(camera);
    mapAnchor.ok = v.z < 1 && Math.abs(v.x) < 1.6 && Math.abs(v.y) < 1.6;
    mapAnchor.x = ((v.x + 1) / 2) * size.width;
    mapAnchor.y = ((1 - v.y) / 2) * size.height;
    mapAnchor.stamp++;
    for (const f of mapAnchor.listeners) f();
  });
  return null;
}

/**
 * Lite map render loop (studio): frameloop "demand"; invalidates every display frame while the
 * camera flies / a flight was just requested / the view shift eases / a marker lights up
 * (mapLite.kick or any nav flight/highlight change → 5 s), else only LITE_IDLE_FPS.
 */
function LiteDriver({ paused = false }: { paused?: boolean }) {
  const invalidate = useThree((s) => s.invalidate);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;
  useEffect(() => {
    if (!paused) mapLite.kick(3000); // resume: render every frame for a moment
  }, [paused]);
  useEffect(() => {
    let raf = 0;
    let last = 0;
    const unsub = useNav.subscribe((s, prev) => {
      if (
        s.phase !== prev.phase ||
        s.flightRequest !== prev.flightRequest ||
        s.highlight !== prev.highlight ||
        s.freshClaim !== prev.freshClaim
      )
        mapLite.kick(5000);
    });
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (pausedRef.current) return; // studio create view: map paused (frameloop "never")
      const st = useNav.getState();
      const busy = st.phase === "transit" || st.flightRequest != null || t < mapLite.busyUntil;
      if (busy || t - last >= 1000 / LITE_IDLE_FPS - 4) {
        last = t;
        invalidate();
      }
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      unsub();
    };
  }, [invalidate]);
  return null;
}

/**
 * Attract carousel, full nebula on the other canvas: cap this map so the two never
 * both run unlocked. invalidate() from OrbitControls is swallowed; a clock draws at
 * BUDGET_HOT_FPS while flying / dragging (mapLite.busyUntil) and BUDGET_IDLE_FPS when
 * the camera is just idling. Composer stays off (caller passes optics={false}).
 */
const BUDGET_HOT_FPS = 30;
const BUDGET_IDLE_FPS = 12;

function BudgetClock({ paused = false }: { paused?: boolean }) {
  const get = useThree((s) => s.get);
  const set = useThree((s) => s.set);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;
  useEffect(() => {
    mapLite.kick(1600);
    const orig = get().invalidate;
    let raf = 0;
    let last = 0;
    const unsub = useNav.subscribe((s, prev) => {
      if (
        s.phase !== prev.phase ||
        s.flightRequest !== prev.flightRequest ||
        s.highlight !== prev.highlight ||
        s.freshClaim !== prev.freshClaim
      )
        mapLite.kick(2200);
    });
    // OrbitControls change → invalidate would otherwise unlock 60fps next to the nebula.
    set({ invalidate: () => {} });
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (pausedRef.current) return;
      const st = useNav.getState();
      const hot = st.phase === "transit" || st.flightRequest != null || t < mapLite.busyUntil;
      const minDt = 1000 / (hot ? BUDGET_HOT_FPS : BUDGET_IDLE_FPS) - 1;
      if (t - last < minDt) return;
      last = t;
      orig();
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      unsub();
      if (get().invalidate !== orig) set({ invalidate: orig });
    };
  }, [get, set]);
  return null;
}

export type GalaxyCanvasProps = {
  locked?: boolean;
  idle?: boolean;
  /** studio carousel: where the camera target appears, as a viewport offset from centre */
  viewShift?: { x: number; y: number } | null;
  /** multiply the DPR (studio: the map runs reduced while the civ panel renders) */
  dprScale?: number;
  /** constant scene dim (studio): no brighten-during-flight / dim-on-arrival cycle */
  dimLock?: number | null;
  /** studio kiosk: quiet + cheap map (see lib/map-lite.ts). Fixed for the canvas' lifetime. */
  lite?: boolean;
  /**
   * studio create view (ui12): stop rendering entirely (frameloop "never", no invalidation) while
   * the canvas is hidden; scene + GPU resources stay so the map comes back instantly.
   */
  paused?: boolean;
  /** studio: project mapAnchor.target every frame (map-anchored DOM cards) */
  anchor?: boolean;
  /**
   * Attract budget (full nebula beside this map). Demand loop, frame cap, no effect
   * on quality tier. Pair with a reduced dprScale and optics={false}.
   */
  budget?: boolean;
  /** cinematic composer. Off during attract so bloom/CA/vignette are not stacked on a full nebula. */
  optics?: boolean;
  /** hand-tracking bridge. Main site only — studio orbit must not mount it. */
  gestures?: boolean;
  /**
   * null: main-site spin (overview only). boolean: studio idle yaw, false after the
   * visitor grabs the map.
   */
  idleSpin?: boolean | null;
  /** visitor started orbiting (pointer). Stops idle spin and can pause the carousel. */
  onUserOrbit?: () => void;
  /** OrbitControls released the pointer. */
  onOrbitEnd?: () => void;
};

export function GalaxyCanvas({
  locked = false,
  idle = false,
  viewShift = null,
  dprScale = 1,
  dimLock = null,
  lite = false,
  paused = false,
  anchor = false,
  budget = false,
  optics = true,
  gestures = true,
  idleSpin = null,
  onUserOrbit,
  onOrbitEnd,
}: GalaxyCanvasProps) {
  // read at scene mount by qualityTier() and the scene's decorative layers (module flag, no subscription)
  mapLite.on = lite;
  useEffect(() => {
    mapLite.on = lite;
    return () => {
      mapLite.on = false;
    };
  }, [lite]);
  useEffect(() => {
    sceneFocus.lock = dimLock;
    if (dimLock != null) sceneFocus.dim = dimLock;
    return () => {
      sceneFocus.lock = null;
    };
  }, [dimLock]);
  const cinema = typeof window !== "undefined" && window.location.pathname.startsWith("/cinema");
  // v2: DPR capped by a pixel budget (never below 1) so 4K / hi-DPI screens don't blow up fill-rate and memory.
  const dpr = (() => {
    if (typeof window === "undefined") return 1;
    const device = window.devicePixelRatio || 1;
    const area = Math.max(1, window.innerWidth * window.innerHeight);
    const budget = cinema ? 3840 * 2160 * 1.15 : 2560 * 1600;
    const byBudget = Math.sqrt(budget / area);
    const base = Math.max(Math.min(1, device), Math.min(device, cinema ? 2 : 1.6, byBudget));
    return Math.max(0.5, (lite ? Math.min(base, 1) : base) * dprScale);
  })();
  const [Optics, setOptics] = useState<ComponentType | null>(null);
  const blueprintOpen = useNav((s) => s.blueprintOpen);
  const wasOpen = useRef(false);
  const [epoch, setEpoch] = useState(0);

  useEffect(() => {
    if (wasOpen.current && !blueprintOpen) setEpoch((n) => n + 1);
    wasOpen.current = blueprintOpen;
  }, [blueprintOpen]);

  // Prefetch optics during boot, but mount the composer only after CinemaPreboot releases
  // (avoids a main-thread/GPU hitch mid hairline HUD). Non-cinema mounts immediately.
  const [opticsMount, setOpticsMount] = useState(!cinema);
  useEffect(() => {
    if (!cinema) {
      setOpticsMount(true);
      return;
    }
    return onOpticsMount(() => setOpticsMount(true));
  }, [cinema]);
  useEffect(() => {
    if (lite || !optics) {
      bootGate.optics = true;
      return; // no composer in the lite map or the attract budget
    }
    let live = true;
    import("./CinematicOptics")
      .then((m) => {
        if (live) setOptics(() => m.CinematicOptics);
        bootGate.optics = true; // chunk ready — gate can release; mount waits for opticsMount
      })
      .catch(() => {
        bootGate.optics = true;
      });
    return () => {
      live = false;
    };
  }, [lite, optics]);
  const orbitStartRef = useRef(onUserOrbit);
  const orbitEndRef = useRef(onOrbitEnd);
  orbitStartRef.current = onUserOrbit;
  orbitEndRef.current = onOrbitEnd;
  const onOrbitStart = useCallback(() => {
    if (budget) mapLite.kick(1800);
    orbitStartRef.current?.();
  }, [budget]);
  const onOrbitRelease = useCallback(() => {
    if (budget) mapLite.kick(1100);
    orbitEndRef.current?.();
  }, [budget]);

  return (
    <Canvas
      key={epoch}
      frameloop={paused ? "never" : idle || lite || budget ? "demand" : "always"}
      className="absolute inset-0 h-full w-full touch-none"
      dpr={dpr}
      camera={{
        position: OVERVIEW.position,
        fov: 46,
        near: 0.1,
        far: 1800,
      }}
      gl={{
        antialias: true,
        alpha: false,
        preserveDrawingBuffer: false,
        powerPreference: "high-performance",
        toneMapping: THREE.NoToneMapping,
      }}
      onCreated={({ gl, camera, scene }) => {
        gl.setClearColor("#060a10", 1);
        gl.outputColorSpace = THREE.SRGBColorSpace;
        const w = window as Window & {
          __three?: { gl: THREE.WebGLRenderer; camera: THREE.Camera; scene: THREE.Scene };
        };
        w.__three = { gl, camera, scene };
        perfWrapRenderer(gl as never);
      }}
      onPointerMissed={() => {
        document.body.style.cursor = "auto";
      }}
    >
      <color attach="background" args={["#060a10"]} />
      <fogExp2 attach="fog" args={["#060a10", 0.00055]} />
      <GalaxyScene />
      <CameraRig locked={locked} idleSpin={idleSpin} />
      <ViewShift x={viewShift?.x ?? 0} y={viewShift?.y ?? 0} />
      {anchor || lite ? <MapAnchor /> : null}
      {!locked && gestures ? <GestureBridge /> : null}
      <FirstFramePing />
      {cinema ? <BootFrames /> : null}
      <Warmup />
      {lite ? <LiteDriver paused={paused} /> : null}
      {budget && !lite ? <BudgetClock paused={paused} /> : null}
      {Optics && opticsMount && !solo() && !lite && optics ? <Optics /> : null}
      <OrbitControls
        makeDefault
        enabled={!locked}
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        autoRotate={idleSpin == null ? !locked : !locked && idleSpin}
        autoRotateSpeed={budget ? 1.05 : 0.18}
        onStart={onOrbitStart}
        onEnd={onOrbitRelease}
        minDistance={10}
        maxDistance={260}
        minPolarAngle={0.08}
        maxPolarAngle={Math.PI - 0.08}
        target={OVERVIEW.target}
        rotateSpeed={0.55}
        zoomSpeed={0.7}
      />
    </Canvas>
  );
}
