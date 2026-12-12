# civgen v2 — the only generator in the product (v2 = 猪's own flow)

v1 (seed-derived map slot + site icon-kind mapping + look-alike reroll filter) was
removed from the code and the preview DB on 2026-10-06 (user: “生成不要结合坐标，
不要迎合坐标的 icon 设计，就和猪做的预设流程一样” / “要把猪的那个完整的迁移过来”).

## Generation
- Seed = 猪's reroll verbatim: `(Math.random() * 0xffffffff) >>> 0`; only an exact
  duplicate (already discovered / already shown this session) is redrawn.
- Nothing about the civ depends on coordinates, and coordinates don't depend on the
  civ: `slots.ts#pickFreeSlot()` draws a random free map slot from a separate crypto
  stream at 探索 time; the server keeps it if still free (else another random free
  slot) and stores it.
- The map shows every discovered civ with one uniform hairline marker.

## Render = 猪's demo page, embedded as-is
Current snapshot: **猪 release-pc28** (`/workspace/pig_release_pc28/release-pc28`, 2026-10-06):
`bash scripts/build-pig-demo.sh /workspace/pig_release_pc28/release-pc28` +
`node scripts/sync-civgen-vendor.mjs /workspace/pig_release_pc28/release-pc28 release-pc28`.
pc28 itself brings: 8× MSAA (4× in his perf mode), single-star camera ~35% closer,
multi-star auto-framing to 0.78 coverage, auto-rotate 0.45→0.18, max distance 80→60,
near-star debris ring on layer 5, and `computeHeroView` (his page moves to the hero
view by itself 8 frames after the bake; exposed as `__nebulaDemo.getHeroView/getHeroMeta`).

`scripts/build-pig-demo.sh [his project dir]` snapshots his source verbatim into
`vendor/nebula-demo/` (SNAPSHOT.sha1) and builds it with HIS toolchain (his
package-lock: three 0.170.0, vite 5) into `public/civ/demo/`. The studio embeds
`/civ/demo/index.html?seed=<seed>` in an iframe (`src/components/civ/CivShowcase.tsx`,
`pigDemo.ts`). His camera framing, exposure, nebula, flare, grain, bloom, perf-mode
default, auto-rotate and OrbitControls are all his.

Remaining deviations (all outside his code):
1. His HUD (`#hud-controls`, `#hud-perf`, `#status`, `#drop-zone`) is hidden by a
   stylesheet injected into his page (no sliders / debug text in the kiosk). Its
   inputs keep their HTML defaults, so behaviour is unchanged.
2. Container sizing: his page fills the studio panel / full screen (his canvas
   follows the iframe's window size through his own resize handler).
3. Built with `base: '/civ/demo/'`, `publicDir: false`; his root-absolute runtime
   assets (`/volumes/*`, `/lens-dirt.png`, `/city-lights.png`, `/kitbash/*`) are
   copied unchanged to the site root (volumes: only `nebula.meta.json` and the
   `.bin` its `url` names — his other bakes in public/volumes are unused by his loader).
4. Stop changes load his page for the next seed underneath and cross-fade (800 ms)
   once his volume is baked and 12 more of his frames have run (so his own hero-view
   re-score has already happened); the previous page is removed. We do NOT move his
   camera — every stop starts at his own first (hero) view.
5. Wallpaper only (CHUNK 8): a hidden copy of his page at 42 % of the output width
   (4K output → 1613×907; 1920×1080 fallback);
   after his bake (+12 frames) we stop its auto-rotate, put the camera on his
   `getHeroView()` (exactly what his heroTick does: position + lookAt target), wait 4
   of his frames and copy one frame (+ coverage alpha + star positions); then the site's JWST-style compose (jwst.js).
   The alpha comes from two direct `renderer.render(scene, camera)` calls through his
   debug hook (nebula root / star sprites / jets hidden, clear black vs white), all
   restored right after, in the hidden wallpaper page only.
6. Interaction: the visible page receives pointer/wheel/touch (his OrbitControls);
   we only listen (passively) to restart the carousel stop timer.
7. CHUNK 8: a page that is loaded but hidden (warm preload, held behind a map flight,
   retired) has its render loop paused by wrapping its `window.requestAnimationFrame`
   from outside (the next frame callback is parked, re-queued on promotion); a new page
   is promoted only after the background map flight has arrived.
8. Dossier / reveal / map labels no longer show the generated name (user decision);
   names are still derived (golden unchanged) but not displayed.

## Descriptors (dossier / reveal card)
`index.ts#deriveCiv` reads 猪's picks for the seed from `./vendor` (same calls, same
order as his kitbash.assemble) to label the dossier with HIS words: layout chip
titles from his index.html (单星/双星/三星/中心辐射/四边形, else his id), kitbash
`LANGUAGES` / `MIX_MODES` labels, star-look label. `./vendor` = his src (+ an
`export { planLayout }` line and `@ts-nocheck` header for TS/node use, and
`star-looks.js` extracted verbatim from his main.js). Names (`names.ts`) are the
site's word lists from the seed only.

`golden.json` (via `node scripts/civgen-golden.mjs --write`) is checked by
`scripts/civgen-golden.test.mjs`.

Golden history: re-written for pc28 on 2026-10-06. Every seed's code / name / gesture /
layout / descriptors / meta hash and the slot table are byte-identical to the pre-pc28
golden; only `geo`/`verts` (kitbash.assemble geometry) changed, because the previous
vendor was the 11:52 nebula-tripo-demo snapshot, which predates pc28's kitbash changes
(glyph loft mass/modules/segments, glyph tStep 0→0.75, no glyph hub bridges, ring/body
caps). The near-star ring (layer 5) is built outside assemble() and is not in the hash.

9. Wallpaper (hero-on-stars): beauty hero frame kept pixel-exact for structure+nebula; empty sky filled with starfield; JWST 6+2 spikes replace the 3D horizontal flare. Wallpaper/thumbnail only.

## Render versions (CHUNK 14, 2026-10-07)
- Current page build `/civ/demo/` = **pc29q** (救援 handoff `nebula-quality`, jwst16 — jwst13 + TAA still-cache fix (taa=1 default), perfstab opt-in, context-loss auto-reload; JWST dust, 6-spike stars,
  pc29 companion forms, `?quality=perf|full`, `nebula.setRenderQuality`). Tripo parts stay greybox (no `?parts`); `/draco/` decoder served for ?parts=tripo only.
- ui16 (CHUNK 16) mapping: create = pc29q full; carousel + 进入观测 = claim's build, pc29q at perf, pc28 claims → /civ/demo-pc28/.
- Frozen `/civ/demo-pc28/` = release-pc28 rebuilt with `DEMO_DIR=demo-pc28 bash scripts/build-pig-demo.sh
  /workspace/pig_release_pc28/release-pc28` (JS byte-identical to the old /civ/demo build apart from the base path).
- Same seed is NOT the same structure across builds: kitbash geometry changed for 5 of the 8 golden seeds
  (verts e.g. 3160→1492), and the nebula dust changed for every seed; code/name/layout/descriptors/slots are identical.
  So claims store `render_ver` (migration 0008; pre-existing rows = 'pc28', new claims = 'pc29q') and the viewer loads
  the claim's own build (`pigDemo.demoSrc(seed, { ver, quality })`). Create screens: pc29q `quality=full`;
  进入观测 viewer: claim build, `quality=perf` (pc28 has no quality switch).
- `golden.json` now freezes the pc29q vendor (descriptor-side copy re-synced); `golden.pc28.json` keeps the pc28 freeze.
