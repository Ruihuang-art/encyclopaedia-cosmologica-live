# GLYPHSEG: glyph rings and companion forms tiled from Tripo segment units (studio-claim preview only)

**The switch is ON since 2026-10-08 05:xx (UTC+8), approved by Nono:** `GLYPH_SEGMENTS = true` in `src/lib/studio-config.ts` (pigDemo.ts appends `&glyphseg=1` to every 3D civ page; the frozen pc28 build is excluded). Set it to `false` for the loft everywhere.
Per page: `?glyphseg=1` (segments) or `?glyphseg=lo` (debug: greybox `_lo` units everywhere); `&glyphsegbudget=N` changes the perf budget.
Installed now (2026-10-08 05:3x): **all four Tripo units**, each with a sidecar:

| unit | tris | `_perf` tris | L | end section a / b | body reaches |
|---|---|---|---|---|---|
| straight_deck (deck A) | 2982 | 994 | 3.6 | 1.275 / 1 | 1.03 a / 1.13 b |
| straight_deck_B | 3000 | 1272 | 2.8 | 1.275 / 1 | 1.15 a / 1.10 b |
| straight_band (band A) | 2985 | 994 | 3.226 | 1 / 0.654 | 1.49 a / 1.07 b |
| straight_band_B | 2726 | 1232 | 2.8 | 1 / 0.654 | 1.20 a / 1.36 b |
| straight_blade (blade A, LAZY) | 2714 | 904 | 4.0 | 0.2368 / 1 | 1.13 a / 1.20 b |
| straight_blade_B (LAZY) | 2764 | 1350 | 2.8 | 0.2368 / 1 | 1.15 a / 1.27 b |

- All four are compliant, so they were installed as supplied (normals and end caps kept).
- The `_perf` variants keep both end loops locked; port deviation is 0.
- `straight_<p>[_B]_lo` are the budget fallback units, since 2026-10-08 09:0x derived from the Tripo A/B units by `kit_swap --make-lo` (396–432 tris, ports = exact outline corners).
- `straight_blade` / `straight_blade_B` (+ `_perf`) are Tripo (2026-10-08 09:15, same files as mod_blade_A/B) but **lazy**: no glyph profile uses blade, so the page does not fetch them; `glyphSegUnit('blade')` / `loadGlyphSegmentUnits('blade')` fetch on demand (that build keeps the loft). Section is y thin (a 0.2368) / z wide (b 1) from the sidecar — the old greybox ratio b/a 1.55 (a 0.645) is gone.
If the manifest or any unit fails to load, or the A unit for a profile is missing, that path falls back to the original loft. Nothing else changes.

## What it does

Glyph paths (primGlyph* / growGlyphFromLayout → loftSkeletonPath, including the maj-band under-ribbon) and companion-form members (growCompanionForm: gimbal, crescent, tunnel, spiral, saddle) used to be ONE procedural loft per path. With the switch on, each path is instead **tiled** with short repeatable units, and each tile is bent along the path with `bendModule`.

Tiling rule (per path; Nono via PD, 2026-10-08):
- If `straight_<p>_B` exists, the tiles **alternate A-B-A-B-…-A** (they start and end with A). Otherwise only A is used.
- `L*_w = (unit L / unit a) × mean section a` along the path (32 samples), per unit, so B keeps its own length and works when LB ≈ LA.
- `a`/`b` are the unit's **END SECTION** half extents (manifest), not the bbox. A and B ports therefore land on the same section, and the body may bulge past ±a/±b mid-length. bendModule clamps only x (u ∈ [0, 1]), never y/z.
- With a B unit: `k = max(0, round((len − LA_w) / (LA_w + LB_w)))` gives k A-B pairs plus a final A (2k+1 tiles).
- A only: `N = max(1, round(len / LA_w))`.
- ONE uniform x-rescale makes the sequence fill the path exactly. No unit is ever stretched over a whole path.
- Section: the same smooth envelope as the organic loft. That covers the fibWord knuckle swell, the pinches, and the **flowEnd taper at the path ends**, which stays because there are no end-cap units. Tiles shrink with the section, so a taper is many small tiles, not one squashed one.
- perf/multi: the `_perf` tiles are used when present, and the tile count per path is capped at the loft's tess budget (`tessSegs × 1` at perf/multi, × 2 at full).
- **Low-quality fallback.** The *cheap tier* applies to geometry perf, multi-star civs, and **`?quality=perf` pages (the studio carousel)**.
  - Note: `?quality=perf` only changes nebula rendering. The geometry build stays full whenever a prebaked volume exists, so without this rule single-star carousel civs would use full units.
  - The cheap tier uses `_perf` tiles, half the tile cap, and the **120k** budget. Other pages use full units and a **500k** budget.
  - The civ's tiled tris are tracked while it builds (rings, then body, then mid, then fine):
    - a **minor** path (weight sec/min: mid + fine groups) that would pass 75 % uses the greybox `_lo` units;
    - a minor path that would pass 100 % gets the **original loft**;
    - a **maj** path (rings, body, under-ribbon) that would pass 100 % uses the `_lo` units, never the loft, so the silhouette stays tiled.
  - The total can overshoot by roughly one maj path.
  - Counters are in `__glyphSegInfo().stats`: `lo`, `majLo`, `loft`, `tris`.
  - Override with `&glyphsegbudget=<perf>&glyphsegfull=<full>`.
- **Fold check:** `stats.foldRisk` counts paths whose bend radius is smaller than the unit's bulged section offset on the inner side, and `stats.minFold` is the worst ratio (radius / offset).
- deck = closed rings / radius paths / ≥ 12 points; band = the rest (existing softProf rule). blade is never used on glyphs.

Unit files: `public/kitbash/segments/<name>.glb` plus `manifest.json` (served `no-cache`; every unit URL carries `?v=<sha10>`). The format is:
```
{ "units": { "straight_deck": { "glb": "/kitbash/segments/straight_deck.glb?v=…", "L": 3.6, "a": 1.275, "b": 1, "tris": 432, "compliant": true, … } } }
```
- Rest pose: x ∈ [0, L], y ∈ [-a, a], z ∈ [-b, b], pivot at the x=0 end centre.
- L/a/b are the measured bbox extents. Units are **not rescaled**; bendModule divides by L/a/b.
- Names: `straight_<deck|band|blade>[_B][_perf]`.

## Installing units (tools/kit-swap)

```
node kit_swap.mjs --segment straight_deck   /path/A.glb
node kit_swap.mjs --segment straight_deck_B /path/B.glb
node kit_swap.mjs --batch            # reads /workspace/handoff/kit-tripo/segments/straight_*.glb (+ root mod_*.glb), one deploy
node kit_swap.mjs --segment-placeholders   # greybox: unit_deck → straight_deck, short_unit_deck → straight_deck_B, straight_band, short_band → straight_band_B
node kit_swap.mjs --segment-remove straight_deck_B
```

What the tool does with each unit:
- **Sidecar** `<name>.json` next to the glb: `end_section.a/b` set a/b, and `frame: web/module…` keeps the axes as they are. Without a sidecar, a/b are measured on the x=0 outline (x=L must match). `L` is the bbox x-extent. Bulges are reported (`body reaches 1.488×a`), never flagged.
- **Compliant units** (single mesh with normals, ≤ 3000 tris, longest x-edge ≤ L/8) go in **as supplied**. They are only rotated (a signed axis permutation, with the normals) and translated. Normals and end caps are kept. Verified: position/normal error 0 apart from the rigid move.
- **Non-compliant units** are decimated with both end loops locked, x-sliced to ≥ 8 loops, and given creased normals.
- **`_perf`** is made for units over 800 tris at ≈⅓ of the tris. Both end boundary loops are locked during decimation. The perf ports are checked against the full unit's ports (max deviation ≤ 1e-4 × section, otherwise skipped), and the tile is skipped if it stays above 80 % of the full tris.
- The A↔B end-outline mismatch is measured in normalised section units. It warns above 2 %, because a mismatch shows as steps at A|B seams.
- Check images go in `compare/seg_<name>.png`, `.bend.png`, `.tiled.png` and `.tiled.bend.png`. The tiled strip uses the runtime pattern A-B-A-B-A when the partner exists.

## Code (one separated block)

- `vendor/nebula-demo/src/kitbash.js`:
  - The block between `BEGIN GLYPHSEG` and `END GLYPHSEG` (after `kitModule`) holds the state, `loadGlyphSegments`, `setGlyphSegments`, `getGlyphSegmentsInfo`, `__setGlyphSegmentUnits` (test hook) and `glyphSegSweep`.
  - Outside the block there are three one-line hooks, each marked `// GLYPHSEG`:
    - `sweepPath(..., glyphSeg = false)` first line;
    - `glyphSeg: true` on loftSkeletonPath's glyph sweep and under-ribbon;
    - a stats reset in `assemble()`.
- `vendor/nebula-demo/src/main.js`: for `?glyphseg=1`, `await loadGlyphSegments(); setGlyphSegments(true)` runs before the build. It also exposes `window.__glyphSegInfo()`.
- `src/lib/studio-config.ts`: `GLYPH_SEGMENTS = false`. `src/components/civ/pigDemo.ts` appends `&glyphseg=1` when the constant is true.
- `vite.config.ts`: `/kitbash/segments/manifest.json` is served `cache-control: no-cache`.
- `public/civ/demo` was rebuilt with `BUNDLE_ONLY=1 scripts/build-pig-demo.sh vendor/nebula-demo` (new flag in that script).
- Upstream note: vendor/nebula-demo now differs from 救援's snapshot (SNAPSHOT.sha1). Re-vendoring in default mode drops this block and recopies public/kitbash: re-apply the block (or upstream it) and re-run `kit_swap --batch`.

## Results with all four Tripo units (2026-10-08 05:3x)

Ports:
- Every port vertex lies on the sidecar `profile_norm` polygon: band A/B within 4e-8, deck B within 1.4e-6.
- The A|B outline deviation measured by kit_swap is **0** for band and **1.2e-3 × section** for deck. Deck A's port measures a = 1.2765 against 1.275 in its sidecar, a 0.12 % step, which is sub-pixel.
- An earlier kit_swap run printed false 10 % / 4 % warnings. The old angular-profile metric could not handle the notched outline; it now measures port vertices against the partner's side-wall edges.

Folds:
- The fold check finds **0 risky paths** on 10 seeds at full and perf, with minimum radius/offset = 1.46.
- In the unit sheets, the single-unit 200° bend (radius ≈ 0.9–1.0 a) pinches the inner side of the bulge. That case is tighter than anything on a glyph. The 5-tile A-B-A-B-A strip bent 200° is clean.

Tri totals (node probe, tiled glyph geometry plus the rest of the civ, flag on):

| seed | glyph | loft | full pages (500k budget) | carousel `?quality=perf` (120k) |
|---|---|---|---|---|
| 1 | orrery (4 stars, multi → cheap) | 2.9k | 132k | 132k |
| 777 | radiate | 4.9k | 374k | 113k |
| 3029827731 | geodesic (4 stars) | 3.4k | 140k | 140k |
| 3735928559 | soccer (3 stars) | 22k | 120k | 120k |
| 10 | latlong (2 stars) | 3.1k | 129k | 129k |
| 20261006 | cloud | 7.9k | 401k | 118k |
| 5 | cloud + tunnel (4 stars) | 3.8k | 121k | 121k |
| 2 | geodesic | 5.0k | 529k | 154k |
| 3 | orrery | 3.8k | 455k | 119k |
| 42 | soccer | 4.1k | 354k | 108k |

Build time is 100–270 ms in node.

The carousel lands at 108k–154k. The overshoot comes from maj paths that already use `_lo` but still tile.

Before the budget logic, single-star full builds reached 500k–820k tris.

## Results with the Tripo band A only (2026-10-08 05:xx)

Unit checks (`compare/seg_straight_band.png`, `.bend.png`, `.tiled.png`, `.tiled.bend.png`; the tiled strip is A-B-A-B-A with the greybox B):
- Compliant and kept as supplied. L 3.226, a 1, b 0.654 (sidecar), with identical port outlines at x=0 and x=L. The body reaches 1.488 a / 1.072 b.
- **Port step A↔B:** the Hausdorff distance between the sliced end outlines, normalised by a/b, is 0.039 (A's own x=0 vs x=L gives 0.026, so this is slice/discretisation level). The angular-profile mismatch is 1.6 %, well under the 2 % warning.
- **Tight bends:** the single-unit 200° sheet case (radius ≈ 0.9 a, tighter than any glyph) pinches the bulge on the inner side. On real civs the fold check finds **0 risky paths** on 17 seeds, with min radius/offset = 1.46.
- `_perf`: 994 tris, end loops locked, port deviation 0.

Node probe tris, flag off → on (installed units). The off column is the loft at perf quality.

| seed | glyph | full | perf | band tiles |
|---|---|---|---|---|
| 1 | orrery (4 stars) | 2.9k → 74k | 69k | 10 |
| 777 | radiate | 4.9k → 111k | 34k | 12 |
| 20261006 | cloud | 7.9k → 128k | 35k | 17 |
| 3029827731 | geodesic (4 stars) | 3.4k → 85k | 81k | 10 |
| 3735928559 | soccer (3 stars) | 22k → 64k | 54k | 24 |
| 10 | latlong | 3.1k → 74k | 64k | 2 |
| 5 | cloud + tunnel | 3.8k → 63k | 58k | 12 |
| 2 | geodesic | 5.0k → 158k | 59k | 10 |
| 3 | orrery | 3.8k → 132k | 45k | 10 |

All perf totals are under the 120k budget, so the fallback is not triggered.

With Tripo-weight deck units as well (synthetic 1.8k deck A/B with locked-port perf), perf lands at 80k–110k. Lowering the budget shows the fallback working:

| budget | seed 1 | seed 3029827731 | seed 10 |
|---|---|---|---|
| 120k | 92k (lo 1) | 107k (lo 2) | 88k |
| 90k | 88k (loft 1) | 99k (loft 2) | 85k (lo 2) |
| 70k | 87k (lo 1, loft 1) | 95k (lo 2, loft 2) | 80k (lo 2, loft 1) |

In-page (`compare/tripo_straight_band_before_after.png`, quality=full, greybox `?glyphseg=lo` left vs Tripo right, same camera):
- seed 42: 79k → 128k
- seed 20261006: 83k → 128k
- seed 3735928559 (gimbal companion): 54k → 64k
- no page errors

## Earlier results (placeholder greybox units; A-B-A rule)

Node probe (`tools/kit-swap/glyphseg_probe.mjs`). Build ms is for assemble with the switch on.

| seed | glyph | tris off → on (full) | tiles | build ms | tris off → on (perf) | tiles |
|---|---|---|---|---|---|---|
| 1 | orrery | 2.9k → 69k | 164 | 60 | 2.8k → 65k | 154 |
| 777 | radiate | 4.9k → 79k | 187 | 33 | 2.7k → 27k | 65 |
| 20261006 | cloud | 7.9k → 82k | 196 | 32 | 2.9k → 27k | 66 |
| 3029827731 | geodesic | 3.4k → 81k | 191 | 30 | 3.2k → 77k | 181 |
| 3735928559 | soccer | 22k → 53k | 131 | 26 | 20k → 47k | 115 |
| 10 | latlong | 3.1k → 72k | 168 | 23 | 2.8k → 63k | 146 |
| 5 | cloud + tunnel | 3.8k → 54k | 130 | 19 | 3.5k → 50k | 119 |

With Tripo-sized units (synthetic test units: deck A/B 1.8k tris with 600-tri `_perf`, band 2.3k with a 1.5k perf), the same seeds come to **82k–344k tris at full** and **48k–111k at perf**. Build time is 50–210 ms.

Multi-star scenes (orrery, geodesic) already use the perf tiles at full quality, so perf mode saves little there.

The loft is 3k–8k tris. The SwiftShader frame times in `compare/glyphseg_summary_perf.json` are CPU-rasterised (~1–3 s/frame) and say nothing about real fps; measure on the 5090 (and a phone for perf). If perf turns out heavy:
- lower the per-path cap at perf;
- or ship a hand-made ≤ 400-tri perf unit (drop it as `straight_deck_perf.glb`, installed with `--segment straight_deck_perf`).

Visual check: `compare/glyphseg_<kind>.png` for orrery, radiate, geodesic, soccer, latlong, cloud, spiral, saddle, crescent, gimbal and tunnel. Each has two rows:
- top: the runtime look (black matte), off on the left and on on the right;
- bottom: lit, flat-shaded structure from the same camera.

The rings keep the loft's orientation (deck thickness on U, width on B), tiles meet without gaps (shared frame/section at every seam), and there are no kinks (≥ 8 x-loops per unit).

## Missing segment types / open items

1. **End cap / taper unit.** Path ends use the flowEnd taper, so the last tiles shrink to the tip. A dedicated end unit (A with a closed, pointed end) would replace that.
2. **Knuckle tolerance.** The fibWord B spans of the loft envelope still apply on top of the A-B-A tiling (thickness ×0.92, width ×1.14, plus pinches at span borders), so a unit is stretched by up to ~14 % in width there. Fine outline detail should tolerate that.
3. **Under-ribbon.** It reuses the deck unit at 0.78/0.92 section. An optional flatter `straight_deck` variant would give a cleaner stacked look.
4. **blade** is unused on glyphs (pc10f rule). A blade A/B is only needed if non-glyph gestures get tiled later.
5. **Perf LOD.** The automatic `_perf` is a locked-port decimation. A hand-made ~400-tri unit with the same end outline would be cheaper and cleaner.
6. **The A/B end outlines must be identical** in normalised section units. kit_swap measures this and warns above 2 %.
