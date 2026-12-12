import { createFileRoute } from "@tanstack/react-router";

/**
 * GET  /api/wallpaper/<seed>.jpg | <seed>.thumb.jpg  → cached wallpaper (404 if not rendered yet)
 * PUT  same path, body = image/jpeg                    → store (live claims only)
 * Add ?download=1 to GET for an attachment download.
 */
export const Route = createFileRoute("/api/wallpaper/$file")({
  server: {
    handlers: {
      GET: async ({ request, params }) => {
        const store = await import("@/lib/wallpaper-store.server");
        const f = store.parseWallFile(params.file);
        if (!f) return new Response("not found", { status: 404 });
        const bytes = await store.readWallpaper(f.seed, f.kind);
        if (!bytes) return new Response("not found", { status: 404, headers: { "cache-control": "no-store" } });
        const download = new URL(request.url).searchParams.has("download");
        const headers: Record<string, string> = {
          "content-type": "image/jpeg",
          "content-length": String(bytes.byteLength),
          "cache-control": "no-cache",
        };
        if (download) headers["content-disposition"] = `attachment; filename="cosmic-encyclopaedia-${f.seed}.jpg"`;
        return new Response(bytes, { headers });
      },
      PUT: async ({ request, params }) => {
        const store = await import("@/lib/wallpaper-store.server");
        const f = store.parseWallFile(params.file);
        if (!f) return new Response("bad name", { status: 400 });
        if (!String(request.headers.get("content-type") ?? "").startsWith("image/jpeg")) return new Response("jpeg only", { status: 415 });
        const bytes = new Uint8Array(await request.arrayBuffer());
        const res = await store.writeWallpaper(f.seed, f.kind, bytes);
        if (res === "ok") return new Response(null, { status: 204 });
        return new Response(res, { status: res === "unknown" ? 404 : 400 });
      },
    },
  },
});
