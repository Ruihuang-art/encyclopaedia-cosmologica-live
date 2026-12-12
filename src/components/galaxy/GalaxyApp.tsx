import { useCallback, useEffect, useState } from "react";
import { GalaxyCanvas } from "./GalaxyCanvas";
import {
  CivIndex,
  CornerTelemetry,
  Dossier,
  EdgeMoment,
  HoverTip,
  TopBar,
  TransitHud,
  VoyageRail,
} from "@/components/hud/HudChrome";
import { GestureHud } from "@/components/hud/GestureHud";
import { HudDecor } from "@/components/hud/HudDecor";
import { BlueprintPanel } from "@/components/hud/BlueprintPanel";
import { VisitSheet } from "@/components/hud/VisitSheet";
import { CinemaBoot } from "@/components/hud/CinemaBoot";
import { CinemaPreboot } from "@/components/hud/BootHud";
import { CinemaClock, CinemaHud } from "@/components/hud/CinemaHud";
import { ShipHelm } from "@/components/hud/ShipHelm";
import { LiveScans } from "@/components/hud/ShipDress";
import { useNav } from "@/lib/nav-store";
import { solo } from "@/lib/solo";
import { useShow } from "@/lib/show-store";
import { nextVoyage } from "@/lib/civilizations";
import { getClaimByCode } from "@/lib/claims-api";
import { decodeCode } from "@/lib/civgen/v2/code";

function VoyageDirector() {
  const phase = useNav((s) => s.phase);
  const selectedId = useNav((s) => s.selectedId);
  const cruise = useNav((s) => s.cruise);
  const flyTo = useNav((s) => s.flyTo);
  const stopCruise = useNav((s) => s.stopCruise);

  useEffect(() => {
    if (!cruise || phase !== "arrived" || !selectedId) return;
    const next = nextVoyage(selectedId, 1);
    if (!next) {
      stopCruise();
      return;
    }
    const t = window.setTimeout(() => {
      if (useNav.getState().cruise) flyTo(next.id);
    }, 9000);
    return () => window.clearTimeout(t);
  }, [phase, selectedId, cruise, flyTo, stopCruise]);

  return null;
}

export default function GalaxyApp({ edition = "core" }: { edition?: "core" | "cinema" | "watch" | "live" }) {
  const phase = useNav((s) => s.phase);
  const cinema = edition === "cinema";
  const watch = edition === "watch";
  const live = edition === "live";
  const guided = cinema || watch;
  const synced = useShow((s) => s.synced);

  useEffect(() => {
    const w = window as Window & { __navFlyTo?: (id: string) => void };
    w.__navFlyTo = (id: string) => useNav.getState().flyTo(id);
    return () => {
      delete w.__navFlyTo;
    };
  }, []);

  useEffect(() => {
    if (!guided) return;
    if (watch) useShow.getState().follow();
    else {
      useShow.getState().enable();
      useShow.getState().pause(); // parked at 0 until CinemaPreboot sees a warm scene
    }
    useNav.setState({
      phase: "arrived",
      selectedId: "sol",
      canvasReady: true,
      guide: false,
      cruise: false,
    });
    return () => useShow.getState().disable();
  }, [guided, watch]);

  useEffect(() => {
    useNav.getState().setPublicSite(live);
  }, [live]);

  useEffect(() => {
    if (guided || phase === "boot") return;
    const params = new URLSearchParams(window.location.search);
    const raw = params.get("civ");
    const code = raw && decodeCode(raw) ? raw.trim().toUpperCase() : null;
    if (!code) return;
    let live = true;
    getClaimByCode({ data: { code } })
      .catch(() => null)
      .then((row) => {
        if (!live || !row) return;
        return import("@/lib/claims").then(({ claimCard, viewClaim }) => {
          if (live) useNav.getState().flyToArchive(claimCard(viewClaim(row)));
        });
      });
    return () => {
      live = false;
    };
  }, [phase, guided]);

  // Round 2 entry: the map canvas mounts right behind the title sequence's void (a beat after the
  // first paint) and compiles once, then idles (demand frameloop) until the push into the map.
  const [warm, setWarm] = useState(guided);
  useEffect(() => {
    if (guided || phase !== "boot") {
      setWarm(true);
      return;
    }
    const id = window.setTimeout(() => setWarm(true), 160);
    return () => window.clearTimeout(id);
  }, [guided, phase]);

  // Title sequence + story slate wait until the boot HUD releases — keeps main-thread free
  // for scene warmup while the hairline animation runs on the compositor.
  const [showLive, setShowLive] = useState(!cinema);
  const startShow = useCallback(() => {
    // mount heavy show layers with the clock parked; CinemaPreboot starts it with the ship release
    setShowLive(true);
    useShow.getState().seek(0, false);
  }, []);

  const so = solo();
  const hud = (guided || phase !== "boot") && (!so || so === "card");
  const canvasOn = (guided || phase !== "boot" || warm) && so !== "intro" && so !== "card";
  const idle = !guided && phase === "boot";

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-void text-ivory">
      {canvasOn ? <GalaxyCanvas locked={guided} idle={idle} /> : <div className="absolute inset-0 bg-void" />}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 70%, color-mix(in oklab, var(--color-void) 28%, transparent) 100%)",
        }}
      />
      {hud && !guided && !so ? <div className="hud-scrim pointer-events-none absolute inset-0 z-10" aria-hidden /> : null}
      {guided ? (
        <>
          {/* mounted from frame 0 with the clock parked at 0: the closed blast-door viewport is
              on screen from the first paint (no raw-scene -> black cut at reveal) and TitleCanvas
              init runs behind the boot; only the story text waits for the show to start */}
          <CinemaBoot armed={showLive} />
          {cinema ? <CinemaPreboot onStart={startShow} /> : null}
          <CinemaClock />
          {cinema ? (
            <>
              <CinemaHud />
              <ShipHelm />
            </>
          ) : null}
          {watch ? (
            <p className="watch-chip pointer-events-none absolute z-30 font-display tracking-[0.14em]" data-synced={synced ? "1" : "0"}>
              {synced ? "跟随主屏" : "等待主屏"}
            </p>
          ) : null}
        </>
      ) : hud && so === "card" ? (
        <Dossier />
      ) : hud ? (
        <>
          <HudDecor />
          <TopBar />
          <CivIndex />
          <Dossier />
          <EdgeMoment />
          <LiveScans />
          <BlueprintPanel />
          <VoyageRail />
          <TransitHud />
          <HoverTip />
          <CornerTelemetry />
          {live ? <VisitSheet /> : <GestureHud />}
          <VoyageDirector />
        </>
      ) : null}
    </main>
  );
}
