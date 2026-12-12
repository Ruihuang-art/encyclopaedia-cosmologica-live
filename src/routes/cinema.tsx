import { lazy, Suspense } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BootHud } from "@/components/hud/BootHud";

const GalaxyApp = lazy(() => import("@/components/galaxy/GalaxyApp"));

export const Route = createFileRoute("/cinema")({
  component: CinemaPage,
});

function CinemaPage() {
  return (
    <Suspense
      fallback={
        <main className="relative h-dvh w-full overflow-hidden bg-void">
          <BootHud />
        </main>
      }
    >
      <GalaxyApp edition="cinema" />
    </Suspense>
  );
}
