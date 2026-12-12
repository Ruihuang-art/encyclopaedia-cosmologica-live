import { createFileRoute, redirect } from "@tanstack/react-router";

// The old 寄语 work reel is retired; the studio's idle carousel replaces it.
export const Route = createFileRoute("/reel")({
  beforeLoad: () => {
    throw redirect({ to: "/studio" });
  },
});
