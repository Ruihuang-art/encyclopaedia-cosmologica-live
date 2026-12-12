# kit_swap: put Tripo glbs into the 3D civ page (studio-claim preview only)

This tool is in `app/tools/kit-swap/`. A copy of this file is at `/workspace/handoff/kit-tripo/README.md`.
It only touches studio-claim: `public/kitbash/**`, `vendor/nebula-demo/src/kitbash.js` (KIT_MODULES_URL), `public/civ/demo` and the `:3081` server.
It never touches master, :3080, any tunnel or cloudflared, or the user's PC.

Setup, once: `cd app/tools/kit-swap && npm ci` (gltf-transform, draco3dgltf, meshoptimizer; node_modules is gitignored).

## Two targets

| target | file | used at runtime by | visible today? |
|---|---|---|---|
| **kit modules** `mod_band_A … mod_mast_tip` (7 originals + appended, e.g. `mod_blade_B`) | `public/kitbash/modules.glb` | `kitbash.js` sweepPath **hard** branch + hard pods/instances | **Hardly ever.** The default page is organic style and 88 % of seeds are glyph gestures, which use `kit:null`. modules.glb is fetched but does not change the geometry. Only `?style=hard` with a non-glyph gesture uses it. |
| **GLYPHSEG segment units** `straight_band`, `straight_band_B`, `straight_deck`, `straight_deck_B`, `straight_blade`, `straight_blade_B` (+ `_perf`, `_lo`; blade is lazy-loaded) | `public/kitbash/segments/<name>.glb` + `manifest.json` | glyph rings / paths and companion-form members, tiled (see GLYPHSEG.md) | Only when the switch is on: `?glyphseg=1`, or `GLYPH_SEGMENTS = true` in `src/lib/studio-config.ts` (default **off**). |

## Commands (run in `app/tools/kit-swap`)

```
node kit_swap.mjs --inspect                         # module table: tris, bbox, extras, swapped-or-backup, current KIT_MODULES_URL
node kit_swap.mjs mod_band_A [--dry-run]            # input /workspace/handoff/kit-tripo/mod_band_A.glb (or give a path)
node kit_swap.mjs --batch                           # every mod_*.glb in /workspace/handoff/kit-tripo/ AND every straight_*.glb in .../kit-tripo/segments/, ONE deploy
node kit_swap.mjs --revert mod_band_A | --revert all   # restore from /workspace/backup/kit_pre_tripo_20261008_0404/ (all → byte-exact)
node kit_swap.mjs --segment straight_deck path.glb  # check + install one tile unit (also straight_deck_B, straight_band, straight_band_B, straight_blade, straight_blade_B)
node kit_swap.mjs --make-lo all [--lo-tris 300-450]  # straight_<band|deck>[_B]_lo from the installed Tripo units (section loft, ports locked to the outline corners)
node kit_swap.mjs --mod-from-units all [--mod-fit bbox|port] [--mod-chain mod_band_A=ABA]  # mod_band/deck_A/B rebuilt from Tripo unit chains, fit to the original module
node kit_swap.mjs --append file.glb[=mod_name]      # contract install (new node if missing, else replace); --revert mod_name removes an appended node
node kit_swap.mjs mod_blade_A mod_blade_B          # a mod_*.glb WITH a sidecar <name>.json (end_section) always takes the contract path below (never the bbox fit)
node kit_swap.mjs --segment-placeholders            # (re)install the greybox placeholders from /workspace/kit-style/gen_greybox_v26/_work/geo
node kit_swap.mjs --segment-remove straight_deck_B  # drop a unit (+ its _perf); B spans then use the base unit
node kit_swap.mjs --segment-lo                      # greybox placeholders as straight_<p>[_B]_lo = perf over-budget fallback units
```
Flags:
- Orientation: `--rot y90,x-90` (rotations about world axes, applied left to right; turns auto-orientation off) and `--flipx` (swaps the ends: 180° about Y).
- Modules: `--axis aabb|pca`, `--no-auto-sign`, `--max-tris 30000`, `--slices 24`.
- Segments: `--seg-max-tris 3000`, `--seg-loops 8` (compliance = max edge along x ≤ L/8).
- `--crease 35` sets the normal crease angle.
- Pipeline: `--no-deploy`, `--no-page`, `--no-page-before`, `--seeds 1,777`, `--in DIR`.
- Per-file overrides for batch runs go in `/workspace/handoff/kit-tripo/overrides.json`, e.g. `{ "mod_band_A": { "flipx": true }, "straight_deck": { "rot": "z90" } }`.

## Where to drop files

- Kit modules: `/workspace/handoff/kit-tripo/mod_<name>.glb` (the root).
- Segment units: `/workspace/handoff/kit-tripo/segments/<straight_deck|straight_deck_B|straight_band|straight_band_B|straight_blade|straight_blade_B>.glb`. The root is not scanned for segments.
- Runtime pattern: A-B-A-B-…-A per path when both `straight_<p>.glb` and `straight_<p>_B.glb` exist (A only otherwise). A and B must share the same end outline (section); the tool measures it and warns above 2 %. See GLYPHSEG.md.
- The expected unit: L = 4, 2:1 front view (length : height), 9 x-loops, end caps, ~1.9k tris, normals included. That is compliant and goes in untouched.

## What one run does

1. **Load.** Draco, meshopt, quantized, multi-mesh and node hierarchies all work. Everything is merged into one triangle mesh in world space. Materials, textures and UVs are dropped: the renderer draws full-black matte silhouettes.
2. **Orient.**
   - Modules: the longest AABB axis (or PCA) becomes +x. The larger minor axis goes to the module's larger section axis. The end (and side) is picked by matching the section profile against the original module. If that match is a tie, the source direction is kept and a warning is printed.
   - Segments: the tile axis is the axis whose two end planes carry matching flat sections, because B units can be shorter than their section. y/z are chosen by the section b/a ratio: sidecar `end_section` first, else the installed unit's ratio; no hard-coded ratios (blade with neither: y = the thin axis, as in the module contract). A sidecar with `frame: web/module…` keeps the axes as supplied.
3. **Normalise.**
   - Modules without a sidecar (legacy art): exact non-uniform fit to the original module bbox, pivot at x=0, centred. `extras {L,a,b}` are kept.
   - Modules WITH a sidecar `<name>.json` (`end_section` a/b, `L`) and `--append`: **contract path**, never fitted to the old node's bbox. Contract: pivot at the x=0 end-face centre, x∈[0,L]; y = thin (a), z = wide (b); single mesh, positions + normals; ≤3k tris; ≥24 (A) / ≥12 (B) even x-loops; A and B ports identical. A compliant file is used **as-is**; otherwise it is oriented, translated to the end-face centre, scaled so the END SECTION = sidecar a/b (middle may bulge), L → sidecar L, and x-sliced. `userData` = { L: bbox x, a, b: sidecar end_section }. A missing node is appended (e.g. mod_blade_B). Hub instances (`instanceGeometry`) normalise by the module's own L/a/b and are scaled to the caller's [len, a, b], so their world size does not depend on mod.L; only bulges past the end section show (blade A: +13 % y / +20 % z).
   - Segments: **never rescaled.** The unit is only rotated (signed axis permutation, normals with it; none at all when a sidecar says `frame: web/module…`) and translated so the **x=0 end-section centre** is the pivot.
     - `L` = bbox x-extent.
     - `a`/`b` = the **END SECTION** half-extents, NOT the bbox: from the sidecar `<name>.json` next to the glb (`end_section.a/b`), else measured on the x=0 outline (x=L must match). Tripo bodies bulge past the ports mid-length (band A reaches 1.49 a); that is allowed and never clamped (bendModule only clamps x). With bbox a/b, A and B ports would map to different sizes and step.
     - The log prints the a/b source, both port outlines and how far the body reaches (`body reaches 1.488×a`). Sidecar vs measured mismatch > 2 % and sidecar L vs bbox L > 1 % are warned.
     - The runtime tile length is `(L/a) × section a` per unit, so a B unit keeps its own length (it may be as long as A).
4. **Segment compliance.** A unit is **compliant** when it is a single mesh with normals, has ≤ 3000 tris (`--seg-max-tris`), and its longest edge along x is ≤ L/8. Compliant units are installed **as supplied**: no decimation, no slicing, and their own normals are kept (verified: positions and normals equal the input up to the rigid rotation). End caps are kept. Only non-compliant units are processed:
   - welded, then decimated with **both end loops locked** (so the two ports stay identical and tiles keep meeting), then cut by x-planes until no edge is longer than L/8; the target is lowered until the result fits the budget;
   - creased normals (`--crease`) are computed.
   If the end loops are very dense, the locked ports set a floor and the unit can stay over budget; the tool warns.
5. **`_perf` tile.** Units over 800 tris also get `<name>_perf` at ≈⅓ of the tris, used in perf/multi. It is decimated with **both end boundary loops locked** (meshopt `simplifyWithAttributes` with vertex lock) and keeps the unit's normals. The tool then compares the perf ports with the full unit's ports: if the max deviation exceeds 1e-4 × section, the perf tile is **skipped** and perf uses the full unit. It is also skipped when the locked ports leave it above 80 % of the full unit's tris. A stale `_perf` from a previous install is removed in both cases.
6. **Modules: decimate and bend-check.** Modules are decimated to ≤ 30k tris with the meshoptimizer simplifier. If any edge spans more than L/24 along x, the mesh is cut by x-planes (≥ 24 x-loops) so it bends smoothly. Creased normals are recomputed. Only POSITION, NORMAL and indices are written, which is all `bendModule` reads. Segments report the x=0 vs x=L end-section match (needed for seamless tiles).
7. **Write.**
   - Modules: the named node's geometry inside modules.glb is replaced, keeping names and extras. The previous file goes to `history/`.
   - Segments: `<name>.glb` plus a manifest entry with `?v=<sha>`.
8. **Cache-busting.** `/kitbash/**` is served `max-age=7d`.
   - Modules: `KIT_MODULES_URL` in vendor kitbash.js becomes `/kitbash/modules.glb?v=<sha10>` and `/civ/demo` is rebuilt (`BUNDLE_ONLY=1 scripts/build-pig-demo.sh vendor/nebula-demo`, ~3 s, new content-hashed chunk). When every module equals the backup, the plain URL comes back, so the bundle is byte-identical to before.
   - Segments: the manifest is served `no-cache` (vite.config.ts routeRule) and the unit URLs carry `?v=`, so there is no bundle rebuild.
9. **Deploy :3081.** `tools/deploy_branch_3081.sh` runs detached: vite build (needed, because nitro bakes the public-asset sizes into its manifest), then a restart on the same port. The script is polled until the new pid answers 200. Then it checks the served file size, `/studio`, and the tunnel's `/studio` and kit URL.
10. **Page check.** Standalone `/civ/demo` shots before and after for 1–3 seeds (SwiftShader, about 18 s each). It verifies that the versioned glb was requested and returned 200 with the right byte count, and that there are no page errors.

## Output (under /workspace/handoff/kit-tripo/)

- `compare/<mod>.png`: before (backup) / after rows. Views: side, top, end, 3/4, runtime silhouette, bent 120° toward U and toward B. Labels give tris, bbox and max dx/L.
- `compare/<mod>.bend.png`: large bent-path check, using the same deformer code as kitbash `bendModule`, at 120° U, 120° B and 200° U.
- `compare/seg_<unit>.png`, `.bend.png`, `.tiled.png`, `.tiled.bend.png`: the unit alone, then 6 tiles in a row bent along an arc (seams and kinks show up here).
- `compare/page_<time>.png`: /civ/demo before/after for the check seeds. Raw shots are in `page/`.
- Segment lines in the log say `COMPLIANT → kept as supplied` or `processed (<reasons>)`, then L/a/b, x-loops, end-section match and the `_perf` result with its port deviation.
- `out/<name>.normalized.glb`: the normalised geometry (also written by `--dry-run`).
- `report.json` / `report.dry.json`: everything above as numbers. `history/` holds previous modules.glb and segment files.

## Timing (box, SwiftShader)

The geometry and sheets take ~4 s per module. The /civ/demo bundle rebuild takes 3 s, the :3081 build and restart 15–40 s, and each page-check seed ~18 s.
A one-module swap end to end took 60 s; it is ~40 s with `--no-page-before`. A batch costs one deploy plus the page checks, whatever the number of glbs.

## Caveats

- **Textures are never shown.** The runtime material is black matte with a star rim catch. Only the silhouette and normals matter.
- **The non-uniform fit can distort Tripo proportions.** It warns above 2.5× anisotropy. Fix the source, or accept it.
- **Bending artifacts.** Chords stay straight between x-loops, which is why the x-slicing exists. Very thin features bent over tight arcs can still self-intersect; check the `.bend.png`.
- **Re-vendoring 救援's source** (scripts/build-pig-demo.sh in default mode) resets `KIT_MODULES_URL` and recopies `public/kitbash` from HIS project. That overwrites swapped modules.glb and segments: re-run `kit_swap.mjs --batch` afterwards (the inputs stay in this folder), or give him the files.
- **The demo-pc28 frozen build** loads the plain `/kitbash/modules.glb`. It is no longer routed to (ROUTE_PC28=false).
- **Perf fallback.** The cheap tier applies to geometry perf, multi-star civs, and `?quality=perf` pages (the carousel). It uses `_perf` tiles with a 120k budget; other pages use full units with a 500k budget. Minor paths (sec/min weight) switch to the greybox `_lo` units past 75 % of the budget and to the old loft past 100 %. maj paths switch to `_lo` past 100 % and never loft. Override with `?glyphsegbudget=` / `&glyphsegfull=`. See GLYPHSEG.md.
- **Debug:** `?glyphseg=lo` shows the greybox `_lo` units everywhere (same camera A/B compare against `?glyphseg=1`).
- **Tri load with real units.** With ~1.9k-tri units a glyph civ has 150–300 tiles: ~100k–600k tris at full, ~50k–140k at perf (vs 3k–8k for the loft). See GLYPHSEG.md.
- **Phase-1 finding:** swapping modules.glb has no visible effect on default pages (organic + glyph). Use the GLYPHSEG units for visible Tripo geometry.
