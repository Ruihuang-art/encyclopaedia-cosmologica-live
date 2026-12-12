import { create } from "zustand";
import { SHOW_DURATION } from "@/lib/show";

type ShowState = {
  mode: "off" | "cinema";
  role: "off" | "lead" | "follow";
  t: number;
  playing: boolean;
  hud: boolean;
  synced: boolean;
  enable: () => void;
  follow: () => void;
  disable: () => void;
  play: () => void;
  pause: () => void;
  seek: (t: number, play?: boolean) => void;
  toggle: () => void;
  toggleHud: () => void;
};

export const useShow = create<ShowState>((set, get) => ({
  mode: "off",
  role: "off",
  t: 0,
  playing: false,
  hud: true,
  synced: false,
  enable: () => set({ mode: "cinema", role: "lead", t: 0, playing: true, hud: true, synced: true }),
  follow: () => set({ mode: "cinema", role: "follow", playing: true, hud: false, synced: false }),
  disable: () => set({ mode: "off", role: "off", playing: false }),
  play: () => set({ playing: true }),
  pause: () => set({ playing: false }),
  seek: (t, play = true) => set({ t: Math.max(0, Math.min(SHOW_DURATION, t)), playing: play }),
  toggle: () => set({ playing: !get().playing }),
  toggleHud: () => set({ hud: !get().hud }),
}));

