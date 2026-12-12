#!/usr/bin/env bash
# Unminified build of vendor/nebula-demo into /tmp/perfdbg/demo (profiling only; never deployed).
# Probes route /civ/demo/assets/index-*.js to it (DBG=1).
set -euo pipefail
APP="$(cd "$(dirname "$0")/../.." && pwd)"; B=/workspace/site_v2/pig_demo_build; D=/tmp/perfdbg
rm -rf "$D/proj" && mkdir -p "$D/proj/src"
cp "$APP/vendor/nebula-demo"/{index.html,package.json,package-lock.json,vite.config.js} "$D/proj/"
find "$APP/vendor/nebula-demo/src" -maxdepth 1 -type f \( -name '*.js' -o -name '*.css' -o -name '*.json' -o -name '*.html' \) -exec cp {} "$D/proj/src/" \;
LH=$(sha1sum "$D/proj/package-lock.json" | cut -c1-12); ln -sfn "$B/nm-$LH/node_modules" "$D/proj/node_modules"
cat > "$D/proj/b.mjs" <<JS
import { build } from 'vite';
await build({ root: '$D/proj', configFile: '$D/proj/vite.config.js', base: '/civ/demo/', publicDir: false, logLevel: 'warn', build: { outDir: '$D/demo', emptyOutDir: true, minify: false } });
JS
(cd "$D/proj" && node b.mjs) && ls "$D/demo/assets"
