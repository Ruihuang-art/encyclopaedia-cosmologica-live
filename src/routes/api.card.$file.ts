import { createFileRoute } from "@tanstack/react-router";

/**
 * GET /api/card/<code>.jpg → the claim's designed archive-card image (404 until composed)
 * PUT same path, body = image/jpeg → store (live claims only; composed by the kiosk at archive time)
 * ?download=1 → attachment.
 */
export const Route = createFileRoute("/api/card/$file")({
  server: {
    handlers: {
      GET: async ({ request, params }) => {
        const store = await import("@/lib/card-store.server");
        const code = store.parseCardFile(params.file);
        if (!code) return new Response("not found", { status: 404 });
        const bytes = await store.readCard(code);
        if (!bytes)
          return new Response("not found", {
            status: 404,
            headers: { "cache-control": "no-store" },
          });
        const headers: Record<string, string> = {
          "content-type": "image/jpeg",
          "content-length": String(bytes.byteLength),
          "cache-control": "no-cache",
        };
        if (new URL(request.url).searchParams.has("download"))
          headers["content-disposition"] =
            `attachment; filename="encyclopaedia-cosmologica-${code}.jpg"`;
        return new Response(bytes, { headers });
      },
      PUT: async ({ request, params }) => {
        const store = await import("@/lib/card-store.server");
        const code = store.parseCardFile(params.file);
        if (!code) return new Response("bad name", { status: 400 });
        if (!String(request.headers.get("content-type") ?? "").startsWith("image/jpeg"))
          return new Response("jpeg only", { status: 415 });
        const res = await store.writeCard(code, new Uint8Array(await request.arrayBuffer()));
        if (res === "ok") return new Response(null, { status: 204 });
        return new Response(res, { status: res === "unknown" ? 404 : 400 });
      },
    },
  },
});
