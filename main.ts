// ni28 — Saturday 28 November 2026 world news in one image.
// Node 22, standard library only. The image is the entry.png beside
// this file; the program copies it to /output/entry.png (or to
// MAKEFUN_OUTPUT_DIR when set, for a local run).
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const src = new URL("./entry.png", import.meta.url);
const dst = join(outDir, "entry.png");

if (!existsSync(src)) {
  throw new Error("entry.png is missing next to main.ts");
}
const bytes = readFileSync(src);
const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (!pngMagic.every((v, i) => bytes[i] === v)) {
  throw new Error("entry.png is not a PNG file");
}
// Gate limits: at most 1 MiB and 1024x1024. Width/height live in IHDR.
if (bytes.length > 1048576) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB cap`);
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 cap`);
}
copyFileSync(src, dst);
// Verify the copy byte for byte, so a partial write never passes silently.
const copied = readFileSync(dst);
if (!copied.equals(bytes)) {
  throw new Error("copied entry.png does not match the source");
}
console.log(`copied entry.png (${width}x${height}, ${bytes.length} bytes) to ${dst}`);
