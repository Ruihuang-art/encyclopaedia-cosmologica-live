import { cpSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "node_modules/@mediapipe/tasks-vision/wasm");
const dest = join(root, "public/mediapipe/wasm");
const model = join(root, "public/mediapipe/gesture_recognizer.task");

if (!existsSync(src)) {
  console.warn("[vendor-mediapipe] @mediapipe/tasks-vision wasm not installed");
  process.exit(0);
}
mkdirSync(join(root, "public/mediapipe"), { recursive: true });
cpSync(src, dest, { recursive: true });
if (!existsSync(model)) {
  console.warn("[vendor-mediapipe] missing public/mediapipe/gesture_recognizer.task");
}
