#!/usr/bin/env bash
# Embed 猪's nebula-tripo-demo AS-IS: snapshot his source verbatim (vendor/nebula-demo),
# build it with HIS toolchain (his package-lock: three 0.170 + vite 5) into
# public/civ/demo/, and put his root-absolute runtime assets (/volumes, /lens-dirt.png,
# /city-lights.png, /kitbash/) at the site root where his code fetches them.
# usage: bash scripts/build-pig-demo.sh [path-to-his-project]   (default /workspace/nebula-tripo-demo)
#   env DEMO_DIR=demo-pc28  → build into public/civ/<DEMO_DIR>/ (base /civ/<DEMO_DIR>/) WITHOUT re-snapshotting
#   vendor/ or touching the shared root assets (frozen builds for older render versions, CHUNK 14)
#   env BUNDLE_ONLY=1   → rebuild public/civ/<DEMO_DIR>/ from the given source (e.g. vendor/nebula-demo) WITHOUT
#   re-snapshotting vendor/ or copying root assets (kit_swap uses this after bumping KIT_MODULES_URL ?v=)
set -euo pipefail
DEMO_DIR="${DEMO_DIR:-demo}"
BUNDLE_ONLY="${BUNDLE_ONLY:-0}"
SRC="${1:-/workspace/nebula-tripo-demo}"
APP="$(cd "$(dirname "$0")/.." && pwd)"
B=/workspace/site_v2/pig_demo_build
mkdir -p "$B"
rm -rf "$B/proj" && mkdir -p "$B/proj/src"
cp "$SRC"/{index.html,package.json,package-lock.json,vite.config.js} "$B/proj/"
# his src without editor backups (*.bak*, *.orig)
find "$SRC/src" -maxdepth 1 -type f \( -name '*.js' -o -name '*.css' -o -name '*.json' -o -name '*.html' \) ! -name '*.bak*' -exec cp {} "$B/proj/src/" \;
# verbatim source snapshot in the repo (reference for diffs / provenance)
if [ "$DEMO_DIR" = demo ] && [ "$BUNDLE_ONLY" != 1 ]; then
rm -rf "$APP/vendor/nebula-demo" && mkdir -p "$APP/vendor/nebula-demo"
cp -r "$B/proj/index.html" "$B/proj/package.json" "$B/proj/package-lock.json" "$B/proj/vite.config.js" "$B/proj/src" "$APP/vendor/nebula-demo/"
(cd "$APP/vendor/nebula-demo" && find . -type f ! -name SNAPSHOT.sha1 | sort | xargs sha1sum > SNAPSHOT.sha1)
echo "source: $SRC ($(date -Iseconds))" >> "$APP/vendor/nebula-demo/SNAPSHOT.sha1"
fi
# his toolchain, cached by lockfile hash
LH=$(sha1sum "$B/proj/package-lock.json" | cut -c1-12)
if [ ! -f "$B/nm-$LH/.ok" ]; then
  rm -rf "$B/nm-$LH" && mkdir -p "$B/nm-$LH" && cp "$B/proj/package.json" "$B/proj/package-lock.json" "$B/nm-$LH/"
  (cd "$B/nm-$LH" && npm ci --no-audit --no-fund --ignore-scripts >/dev/null) && touch "$B/nm-$LH/.ok"
fi
ln -sfn "$B/nm-$LH/node_modules" "$B/proj/node_modules"
cat > "$B/proj/build-embed.mjs" <<JS
import { build } from 'vite';
await build({
  root: '$B/proj',
  configFile: '$B/proj/vite.config.js',
  base: '/civ/$DEMO_DIR/',
  publicDir: false,
  logLevel: 'warn',
  build: { outDir: '$APP/public/civ/$DEMO_DIR', emptyOutDir: true },
});
JS
(cd "$B/proj" && node build-embed.mjs)
[ "$BUNDLE_ONLY" != 1 ] || { echo "rebuilt bundle → public/civ/$DEMO_DIR ($(ls "$APP/public/civ/$DEMO_DIR/assets" | tr '\n' ' ')); vendor/ + root assets untouched"; exit 0; }
[ "$DEMO_DIR" = demo ] || { echo "built 猪 demo → public/civ/$DEMO_DIR (frozen; shared root assets untouched)"; exit 0; }
# runtime assets his code requests by absolute path
rm -rf "$APP/public/volumes" "$APP/public/kitbash"
cp -rL "$SRC/public/kitbash" "$APP/public/"
# volumes: only the meta + the volume it points at (his loader fetches meta.url; other .bin files are unused bakes)
mkdir -p "$APP/public/volumes"
cp "$SRC/public/volumes/nebula.meta.json" "$APP/public/volumes/"
VOL=$(node -p "(require('$SRC/public/volumes/nebula.meta.json').url||'/volumes/nebula-'+require('$SRC/public/volumes/nebula.meta.json').size+'.bin').split('/').pop()")
cp "$SRC/public/volumes/$VOL" "$APP/public/volumes/"
cp "$SRC/public/lens-dirt.png" "$SRC/public/city-lights.png" "$APP/public/"
# draco decoder (his Tripo parts are draco glbs; only used with ?parts=tripo — default greybox)
rm -rf "$APP/public/draco"
if [ -d "$SRC/public/draco" ]; then cp -rL "$SRC/public/draco" "$APP/public/"; fi
echo "built 猪 demo → public/civ/demo ($(du -sh "$APP/public/civ/demo" | cut -f1)); three $(node -p "require('$B/proj/node_modules/three/package.json').version")"
