import { lazy, Suspense } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BootLoader } from "@/components/hud/BootLoader";

const galaxyReady = import("@/components/galaxy/GalaxyApp");
if (typeof window !== "undefined") {
  (window as Window & { __galaxyReady?: Promise<unknown> }).__galaxyReady = galaxyReady;
}
const GalaxyApp = lazy(() => galaxyReady);

function Home() {
  return (
    <div className="relative h-dvh w-full overflow-hidden bg-void text-ivory">
      <Suspense fallback={null}>
        <GalaxyApp edition="live" />
      </Suspense>
      <BootLoader />
    </div>
  );
}

export const Route = createFileRoute("/")({
  component: Home,
});
