// Bundles src/lib/civgen/v<version> for Node (resolves "@/…"), returns the imported module.
import { build } from "rolldown";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";
import os from "node:os";
import fs from "node:fs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export async function loadCivgen(version = 2) {
  const out = path.join(os.tmpdir(), `civgen-v${version}-${process.pid}.mjs`);
  const entry = path.join(os.tmpdir(), `civgen-v${version}-entry-${process.pid}.mjs`);
  fs.writeFileSync(
    entry,
    `export * from ${JSON.stringify(path.join(root, `src/lib/civgen/v${version}/index.ts`))};\n` +
      `export { assemble } from ${JSON.stringify(path.join(root, "src/lib/civgen/v2/vendor/kitbash.js"))};\n`,
  );
  await build({
    input: entry,
    platform: "node",
    logLevel: "silent",
    resolve: { alias: { "@": path.join(root, "src") } },
    external: [/^three(\/.*)?$/],
    output: { file: out, format: "esm" },
  });
  // three must resolve from the app's node_modules
  const shim = path.join(root, "node_modules", `.civgen-v${version}.mjs`);
  fs.copyFileSync(out, shim);
  fs.rmSync(out);
  fs.rmSync(entry);
  return import(pathToFileURL(shim).href + `?t=${Date.now()}`);
}
