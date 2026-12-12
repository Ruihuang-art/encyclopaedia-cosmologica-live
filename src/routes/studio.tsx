import { lazy, Suspense } from "react";
import { createFileRoute } from "@tanstack/react-router";

const StudioDesk = lazy(() => import("@/components/studio/StudioDesk").then((m) => ({ default: m.StudioDesk })));

export const Route = createFileRoute("/studio")({
  component: StudioPage,
});

function StudioPage() {
  return (
    <Suspense fallback={null}>
      <StudioDesk />
    </Suspense>
  );
}
