import { create } from "zustand";

export type GestureStatus = "off" | "requesting" | "live" | "denied" | "error";

export type GestureKind = "idle" | "orbit" | "pinch" | "grab" | "point" | "spread" | "exit";

type Point = { x: number; y: number } | null;

type GestureState = {
  status: GestureStatus;
  kind: GestureKind;
  hands: number;
  label: string;
  orbitDx: number;
  orbitDy: number;
  zoomDelta: number;
  point: Point;
  dwellId: string | null;
  dwell: number;
  confirm: number;
  error: string | null;
  exitQueued: boolean;
  setStatus: (status: GestureStatus, error?: string | null) => void;
  setHud: (p: { kind: GestureKind; hands: number; label: string }) => void;
  pushOrbit: (dx: number, dy: number) => void;
  pushZoom: (z: number) => void;
  setPoint: (p: Point) => void;
  setDwellId: (id: string | null) => void;
  setDwell: (dwell: number) => void;
  setConfirm: (confirm: number) => void;
  queueExit: () => void;
  consume: () => { dx: number; dy: number; zoom: number; point: Point; exit: boolean };
};

export const useGesture = create<GestureState>((set, get) => ({
  status: "off",
  kind: "idle",
  hands: 0,
  label: "触控即可浏览",
  orbitDx: 0,
  orbitDy: 0,
  zoomDelta: 0,
  point: null,
  dwellId: null,
  dwell: 0,
  confirm: 0,
  error: null,
  exitQueued: false,
  setStatus: (status, error = null) => set({ status, error }),
  setHud: (p) => set(p),
  pushOrbit: (dx, dy) =>
    set((s) => ({ orbitDx: s.orbitDx + dx, orbitDy: s.orbitDy + dy })),
  pushZoom: (z) => set((s) => ({ zoomDelta: s.zoomDelta + z })),
  setPoint: (point) => set({ point }),
  setDwellId: (dwellId) => set({ dwellId }),
  setDwell: (dwell) => set({ dwell }),
  setConfirm: (confirm) => set({ confirm }),
  queueExit: () => set({ exitQueued: true }),
  consume: () => {
    const { orbitDx, orbitDy, zoomDelta, point, exitQueued } = get();
    set({ orbitDx: 0, orbitDy: 0, zoomDelta: 0, exitQueued: false });
    return { dx: orbitDx, dy: orbitDy, zoom: zoomDelta, point, exit: exitQueued };
  },
}));
