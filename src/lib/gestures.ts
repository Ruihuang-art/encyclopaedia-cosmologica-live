import { useGesture, type GestureKind } from "@/lib/gesture-store";
import { useNav } from "@/lib/nav-store";

const WASM = "/mediapipe/wasm";
const MODEL = "/mediapipe/gesture_recognizer.task";

const HAND_CONNECTIONS: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [0, 9], [9, 10], [10, 11], [11, 12],
  [0, 13], [13, 14], [14, 15], [15, 16],
  [0, 17], [17, 18], [18, 19], [19, 20],
  [5, 9], [9, 13], [13, 17],
];

type Landmark = { x: number; y: number; z: number };
type Mode = "idle" | "orbit" | "pinch" | "point" | "exit";

function dist(a: Landmark, b: Landmark) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function pinchGap(hand: Landmark[]) {
  const thumb = hand[4];
  const index = hand[8];
  if (!thumb || !index) return 1;
  return dist(thumb, index);
}

function fingerOut(hand: Landmark[], tip: number, pip: number) {
  const wrist = hand[0];
  const t = hand[tip];
  const p = hand[pip];
  if (!wrist || !t || !p) return false;
  return dist(t, wrist) > dist(p, wrist) * 1.16;
}

function fingerIn(hand: Landmark[], tip: number, pip: number) {
  const wrist = hand[0];
  const t = hand[tip];
  const p = hand[pip];
  if (!wrist || !t || !p) return false;
  return dist(t, wrist) < dist(p, wrist) * 1.08;
}

function isIndexPoint(hand: Landmark[]) {
  return fingerOut(hand, 8, 6) && fingerIn(hand, 12, 10) && fingerIn(hand, 16, 14) && fingerIn(hand, 20, 18);
}

function isOpenPalm(hand: Landmark[]) {
  return fingerOut(hand, 8, 6) && fingerOut(hand, 12, 10) && fingerOut(hand, 16, 14);
}

function isFist(hand: Landmark[]) {
  return fingerIn(hand, 8, 6) && fingerIn(hand, 12, 10) && fingerIn(hand, 16, 14) && fingerIn(hand, 20, 18);
}

function drawHands(ctx: CanvasRenderingContext2D, hands: Landmark[][], w: number, h: number) {
  ctx.clearRect(0, 0, w, h);
  ctx.lineWidth = 1.4;
  ctx.strokeStyle = "rgba(124, 200, 221,0.85)";
  ctx.fillStyle = "rgba(206, 232, 242,0.9)";
  for (const hand of hands) {
    ctx.beginPath();
    for (const [a, b] of HAND_CONNECTIONS) {
      const pa = hand[a];
      const pb = hand[b];
      if (!pa || !pb) continue;
      ctx.moveTo((1 - pa.x) * w, pa.y * h);
      ctx.lineTo((1 - pb.x) * w, pb.y * h);
    }
    ctx.stroke();
    for (const p of hand) {
      ctx.beginPath();
      ctx.arc((1 - p.x) * w, p.y * h, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function namedScore(gestures: { categoryName: string; score: number }[][] | undefined, name: string) {
  const g = gestures?.[0]?.[0];
  if (!g) return 0;
  return g.categoryName === name ? g.score : 0;
}

let surfaceLock = 0;
function bindSurfaceLock() {
  if (typeof window === "undefined") return;
  const down = () => {
    surfaceLock = 1;
  };
  const up = () => {
    window.setTimeout(() => {
      surfaceLock = 0;
    }, 160);
  };
  window.addEventListener("pointerdown", down, { passive: true });
  window.addEventListener("pointerup", up, { passive: true });
  window.addEventListener("pointercancel", up, { passive: true });
}

export async function startGestures(
  video: HTMLVideoElement,
  overlay: HTMLCanvasElement,
): Promise<() => void> {
  bindSurfaceLock();
  const stream = await navigator.mediaDevices.getUserMedia({
    video: { facingMode: "user", width: { ideal: 480 }, height: { ideal: 360 } },
    audio: false,
  });
  video.srcObject = stream;
  video.playsInline = true;
  video.muted = true;
  await video.play();

  const vision = await import("@mediapipe/tasks-vision");
  const fileset = await vision.FilesetResolver.forVisionTasks(WASM);

  type Recognizer = {
    recognizeForVideo: (
      src: HTMLVideoElement,
      ts: number,
    ) => {
      landmarks?: Landmark[][];
      gestures?: { categoryName: string; score: number }[][];
    };
    close: () => void;
  };

  let recognizer: Recognizer;
  try {
    recognizer = (await vision.GestureRecognizer.createFromOptions(fileset, {
      baseOptions: { modelAssetPath: MODEL, delegate: "GPU" },
      runningMode: "VIDEO",
      numHands: 1,
    })) as unknown as Recognizer;
  } catch {
    recognizer = (await vision.GestureRecognizer.createFromOptions(fileset, {
      baseOptions: { modelAssetPath: MODEL, delegate: "CPU" },
      runningMode: "VIDEO",
      numHands: 1,
    })) as unknown as Recognizer;
  }

  let raf = 0;
  let lastVideoTime = -1;
  let mode: Mode = "idle";
  let sx = 0;
  let sy = 0;
  let vx = 0;
  let vy = 0;
  let hasSmooth = false;
  let prevPinch: number | null = null;
  let fistMs = 0;
  let lastTs = performance.now();
  let lockout = 0;
  let hudTick = 0;
  let missing = 0;

  const loop = () => {
    raf = requestAnimationFrame(loop);
    if (video.readyState < 2) return;
    if (video.currentTime === lastVideoTime) return;
    lastVideoTime = video.currentTime;
    const now = performance.now();
    const dt = Math.min(48, now - lastTs);
    lastTs = now;
    lockout = Math.max(0, lockout - dt);

    let result: {
      landmarks?: Landmark[][];
      gestures?: { categoryName: string; score: number }[][];
    };
    try {
      result = recognizer.recognizeForVideo(video, now) as typeof result;
    } catch {
      return;
    }

    const hands = result.landmarks ?? [];
    const ctx = overlay.getContext("2d");
    if (ctx) {
      if (overlay.width !== overlay.clientWidth * 2) {
        overlay.width = Math.max(2, overlay.clientWidth * 2);
        overlay.height = Math.max(2, overlay.clientHeight * 2);
      }
      drawHands(ctx, hands, overlay.width, overlay.height);
    }

    const store = useGesture.getState();
    const phase = useNav.getState().phase;

    if (hands.length === 0) {
      missing += 1;
      if (missing > 8) {
        mode = "idle";
        hasSmooth = false;
        prevPinch = null;
        fistMs = 0;
        vx *= 0.86;
        vy *= 0.86;
        if (Math.abs(vx) + Math.abs(vy) > 0.0004) store.pushOrbit(vx, vy);
        store.setPoint(null);
        store.setDwell(0);
        store.setConfirm(0);
        store.setDwellId(null);
        if (hudTick++ % 5 === 0) store.setHud({ kind: "idle", hands: 0, label: "等待手掌" });
      }
      return;
    }
    missing = 0;

    const hand = hands[0]!;
    const wrist = hand[0]!;
    const mx = 1 - wrist.x;
    const my = wrist.y;
    const px = sx;
    const py = sy;
    if (!hasSmooth) {
      sx = mx;
      sy = my;
      hasSmooth = true;
    } else {
      sx += (mx - sx) * 0.34;
      sy += (my - sy) * 0.34;
    }

    const pinch = pinchGap(hand);
    const palmScore = namedScore(result.gestures, "Open_Palm");
    const fistScore = namedScore(result.gestures, "Closed_Fist");
    const pointScore = namedScore(result.gestures, "Pointing_Up");
    const wantPinch = pinch < (mode === "pinch" ? 0.09 : 0.04);
    const wantPoint = pointScore > 0.62 || (pointScore < 0.2 && isIndexPoint(hand) && !isOpenPalm(hand));
    const wantFist = (fistScore > 0.7 || isFist(hand)) && !wantPinch && !wantPoint;
    const wantPalm = palmScore > 0.55 || isOpenPalm(hand);

    if (mode === "pinch" && !wantPinch) mode = "idle";
    else if (mode === "point" && !wantPoint) mode = "idle";
    else if (mode === "exit" && !wantFist) mode = "idle";
    else if (mode === "idle" || mode === "orbit") {
      if (wantPinch) mode = "pinch";
      else if (wantPoint) mode = "point";
      else if (wantFist && phase === "arrived") mode = "exit";
      else if (wantPalm) mode = "orbit";
    }

    if (surfaceLock || lockout > 0 || phase === "transit" || phase === "boot") {
      mode = "idle";
    }

    let kind: GestureKind = "idle";
    let label = "张开手掌移动";

    if (mode === "pinch") {
      kind = "pinch";
      label = "捏合缩放";
      if (prevPinch != null) {
        const z = Math.max(-0.08, Math.min(0.08, (pinch - prevPinch) * -2.1));
        if (Math.abs(z) > 0.0012) store.pushZoom(z);
      }
      prevPinch = pinch;
      fistMs = 0;
      store.setPoint(null);
      store.setDwell(0);
      store.setConfirm(0);
    } else if (mode === "point") {
      kind = "point";
      label = "指向以进入";
      const tip = hand[8]!;
      store.setPoint({ x: (1 - tip.x) * 2 - 1, y: -(tip.y * 2 - 1) });
      prevPinch = pinch;
      fistMs = 0;
      store.setConfirm(0);
    } else if (mode === "exit") {
      kind = "exit";
      fistMs += dt;
      const p = Math.min(1, fistMs / 620);
      store.setConfirm(p);
      label = p > 0.85 ? "松开返回" : "握拳返回全景";
      if (p >= 1) {
        store.queueExit();
        fistMs = 0;
        lockout = 900;
        mode = "idle";
      }
      store.setPoint(null);
      store.setDwell(0);
      prevPinch = pinch;
    } else if (mode === "orbit") {
      kind = "orbit";
      label = "张开手掌移动";
      const ox = Math.max(-0.045, Math.min(0.045, sx - px));
      const oy = Math.max(-0.045, Math.min(0.045, sy - py));
      vx = vx * 0.7 + ox * 2.1;
      vy = vy * 0.7 + oy * 2.1;
      if (Math.abs(vx) + Math.abs(vy) > 0.0008) store.pushOrbit(vx, vy);
      prevPinch = pinch;
      fistMs = 0;
      store.setPoint(null);
      store.setDwell(0);
      store.setConfirm(0);
    } else {
      vx *= 0.84;
      vy *= 0.84;
      if (Math.abs(vx) + Math.abs(vy) > 0.0005) store.pushOrbit(vx, vy);
      prevPinch = pinch;
      fistMs = 0;
      store.setPoint(null);
      store.setDwell(0);
      store.setConfirm(0);
    }

    hudTick += 1;
    if (hudTick % 3 === 0) store.setHud({ kind, hands: 1, label });
  };

  raf = requestAnimationFrame(loop);
  useGesture.getState().setStatus("live");

  return () => {
    cancelAnimationFrame(raf);
    recognizer.close();
    for (const t of stream.getTracks()) t.stop();
    video.srcObject = null;
    useGesture.getState().setStatus("off");
    useGesture.getState().setHud({ kind: "idle", hands: 0, label: "触控即可浏览" });
    useGesture.getState().setPoint(null);
    useGesture.getState().setDwell(0);
    useGesture.getState().setConfirm(0);
  };
}
