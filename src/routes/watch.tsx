import { lazy, Suspense } from "react";
import { createFileRoute } from "@tanstack/react-router";

const GalaxyApp = lazy(() => import("@/components/galaxy/GalaxyApp"));

export const Route = createFileRoute("/watch")({
  component: WatchPage,
});

function WatchPage() {
  return (
    <Suspense fallback={null}>
      <GalaxyApp edition="watch" />
    </Suspense>
  );
}
