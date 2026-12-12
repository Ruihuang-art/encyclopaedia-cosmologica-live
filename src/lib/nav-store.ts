import { create } from "zustand";
import {
  CIVILIZATIONS,
  VOYAGE_PATH,
  isVoyageId,
  type Kardashev,
  type Vec3,
} from "@/lib/civilizations";
import type { ArchiveCard } from "@/lib/archive";

export type Phase = "boot" | "overview" | "transit" | "arrived";
export type TypeFilter = "all" | Kardashev;
export type FlightRequest =
  | { kind: "civ"; id: string }
  | { kind: "archive"; code: string; position: Vec3; range?: number; duration?: number }
  | { kind: "overview" }
  | null;

export type Telemetry = {
  destId: string | "overview";
  progress: number;
  remaining: number;
  speed: number;
  cam: { x: number; y: number; z: number };
};

type Hover = { id: string; x: number; y: number } | null;

type NavState = {
  phase: Phase;
  selectedId: string | null;
  hover: Hover;
  filter: TypeFilter;
  query: string;
  indexOpen: boolean;
  flightRequest: FlightRequest;
  telemetry: Telemetry | null;
  canvasReady: boolean;
  bootProgress: number;
  bootStage: string;
  cruise: boolean;
  voyageMark: number;
  blueprintOpen: boolean;
  guide: boolean;
  archiveOpen: boolean;
  createOpen: boolean;
  selectedArchive: ArchiveCard | null;
  issuedCard: ArchiveCard | null;
  /** Studio claim just written: the map lights it up with an entrance animation. */
  freshClaim: FreshClaim | null;
  /** Bumped when the claims list changes (map refetches). */
  claimsRev: number;
  setFreshClaim: (c: FreshClaim | null) => void;
  /** Studio carousel: the discovered civ shown in the panel; its marker lights up once the camera arrives. */
  highlight: FreshClaim | null;
  setHighlight: (c: FreshClaim | null) => void;
  publicSite: boolean;
  setPublicSite: (v: boolean) => void;
  setCanvasReady: (v: boolean) => void;
  setBoot: (progress: number, stage: string) => void;
  finishBoot: () => void;
  setHover: (h: Hover) => void;
  setFilter: (f: TypeFilter) => void;
  setQuery: (q: string) => void;
  setIndexOpen: (v: boolean) => void;
  flyTo: (id: string) => void;
  /** `range`: camera distance from the civ (default 14; the studio carousel backs off to show the map). */
  flyToArchive: (card: ArchiveCard, opts?: { range?: number; duration?: number }) => void;
  returnOverview: () => void;
  ackFlight: () => void;
  setTelemetry: (t: Telemetry | null) => void;
  arrive: (id: string) => void;
  arriveOverview: () => void;
  startCruise: () => void;
  stopCruise: () => void;
  setBlueprintOpen: (v: boolean) => void;
  clearGuide: () => void;
  setArchiveOpen: (v: boolean) => void;
  setCreateOpen: (v: boolean) => void;
  setIssuedCard: (c: ArchiveCard | null) => void;
};

export type FreshClaim = { code: string; slot: number; name: string; at: number };

export const useNav = create<NavState>((set, get) => ({
  freshClaim: null,
  claimsRev: 0,
  setFreshClaim: (freshClaim) => set({ freshClaim, claimsRev: get().claimsRev + 1 }),
  highlight: null,
  setHighlight: (highlight) => set({ highlight }),
  phase: "boot",
  selectedId: null,
  hover: null,
  filter: "all",
  query: "",
  indexOpen: false,
  flightRequest: null,
  telemetry: null,
  canvasReady: false,
  bootProgress: 0,
  bootStage: "校准宇宙坐标系",
  cruise: false,
  voyageMark: 0,
  blueprintOpen: false,
  guide: false,
  archiveOpen: false,
  createOpen: false,
  selectedArchive: null,
  issuedCard: null,
  publicSite: false,
  setPublicSite: (publicSite) => set({ publicSite }),
  setCanvasReady: (canvasReady) => set({ canvasReady }),
  setBoot: (bootProgress, bootStage) => set({ bootProgress, bootStage }),
  finishBoot: () => {
    if (get().phase !== "boot") return;
    set({ phase: "overview", bootProgress: 100, guide: true });
    window.setTimeout(() => {
      if (useNav.getState().guide) useNav.setState({ guide: false });
    }, 5200);
  },
  setHover: (hover) => set({ hover }),
  setFilter: (filter) => set({ filter }),
  setQuery: (query) => set({ query }),
  setIndexOpen: (indexOpen) => set({ indexOpen, createOpen: indexOpen ? false : get().createOpen }),
  flyTo: (id) => {
    const civ = CIVILIZATIONS.find((c) => c.id === id);
    if (!civ) return;
    set({
      flightRequest: { kind: "civ", id },
      selectedId: id,
      selectedArchive: null,
      indexOpen: false,
      hover: null,
      cruise: get().cruise && isVoyageId(id),
      blueprintOpen: false,
      createOpen: false,
      guide: false,
    });
  },
  flyToArchive: (card, opts) => {
    set({
      flightRequest: {
        kind: "archive",
        code: card.code,
        position: card.position,
        range: opts?.range,
        duration: opts?.duration,
      },
      selectedId: card.code,
      selectedArchive: card,
      indexOpen: false,
      hover: null,
      cruise: false,
      blueprintOpen: false,
      createOpen: false,
      issuedCard: null,
      guide: false,
      phase: "transit",
    });
  },
  returnOverview: () =>
    set({
      flightRequest: { kind: "overview" },
      indexOpen: false,
      cruise: false,
      blueprintOpen: false,
    }),
  ackFlight: () => set({ flightRequest: null, phase: "transit" }),
  setTelemetry: (telemetry) => set({ telemetry }),
  arrive: (id) => {
    const idx = VOYAGE_PATH.indexOf(id as (typeof VOYAGE_PATH)[number]);
    set({
      phase: "arrived",
      selectedId: id,
      telemetry: null,
      voyageMark: idx >= 0 ? Math.max(get().voyageMark, idx) : get().voyageMark,
    });
  },
  arriveOverview: () =>
    set({
      phase: "overview",
      telemetry: null,
      cruise: false,
    }),
  startCruise: () => {
    const id = get().selectedId;
    const idx = id ? VOYAGE_PATH.indexOf(id as (typeof VOYAGE_PATH)[number]) : -1;
    const start =
      idx >= 0 && idx < VOYAGE_PATH.length - 1 ? VOYAGE_PATH[idx + 1]! : VOYAGE_PATH[0]!;
    set({ cruise: true, guide: false });
    get().flyTo(start);
  },
  stopCruise: () => set({ cruise: false }),
  setBlueprintOpen: (blueprintOpen) =>
    set({ blueprintOpen, indexOpen: blueprintOpen ? false : get().indexOpen, createOpen: false }),
  clearGuide: () => set({ guide: false }),
  setArchiveOpen: (archiveOpen) => set({ archiveOpen }),
  setCreateOpen: (createOpen) =>
    set({
      createOpen,
      indexOpen: createOpen ? false : get().indexOpen,
      blueprintOpen: createOpen ? false : get().blueprintOpen,
    }),
  setIssuedCard: (issuedCard) =>
    set({ issuedCard, createOpen: issuedCard ? false : get().createOpen }),
}));

export function visibleCivs() {
  const { filter, query } = useNav.getState();
  const q = query.trim().toLowerCase();
  return CIVILIZATIONS.filter((c) => {
    if (filter !== "all" && c.type !== filter) return false;
    if (!q) return true;
    return (
      c.nameZh.includes(query.trim()) ||
      c.nameEn.toLowerCase().includes(q) ||
      c.arm.includes(query.trim()) ||
      c.id.includes(q)
    );
  });
}
