// ni28 v2 — Saturday 28 November 2026 world news in one image.
// Node 22, standard library only. The image is the entry.png beside
// this file; the program copies it to /output/entry.png (or to
// MAKEFUN_OUTPUT_DIR when set, for a local run).
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// v2: every PNG chunk's CRC32 is verified before the copy, so a
// corrupted or truncated image fails here instead of reaching the judge.

import { copyFileSync, existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { crc32 } from "node:zlib";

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
// Gate limits: at most 1 MiB and exactly 1024x1024 — the entry is one
// square image, so anything smaller or non-square is rejected here.
// Width/height live in IHDR.
if (bytes.length > 1048576) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB cap`);
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry.png is ${width}x${height}, expected exactly 1024x1024`);
}
// The image must be a standard 8-bit truecolour (or truecolour+alpha) PNG.
const bitDepth = bytes[24];
const colorType = bytes[25];
if (bitDepth !== 8 || (colorType !== 2 && colorType !== 6)) {
  throw new Error(`entry.png is bit depth ${bitDepth}, color type ${colorType}, expected 8-bit RGB/RGBA`);
}
// Walk every PNG chunk and verify its CRC32, requiring IHDR first and
// IEND last, so a truncated or corrupted file is rejected here.
let pos = 8;
let first = true;
let seenIend = false;
let idatBytes = 0;
while (pos + 12 <= bytes.length) {
  const len = bytes.readUInt32BE(pos);
  const type = bytes.toString("ascii", pos + 4, pos + 8);
  if (pos + 12 + len > bytes.length) {
    throw new Error(`entry.png chunk ${type} is truncated`);
  }
  const stored = bytes.readUInt32BE(pos + 8 + len);
  const actual = crc32(bytes.subarray(pos + 4, pos + 8 + len));
  if (stored !== actual) {
    throw new Error(`entry.png chunk ${type} fails its CRC check`);
  }
  if (first && type !== "IHDR") {
    throw new Error("entry.png does not start with an IHDR chunk");
  }
  first = false;
  if (type === "IDAT") {
    idatBytes += len;
  }
  pos += 12 + len;
  if (type === "IEND") {
    seenIend = true;
    break;
  }
}
if (!seenIend) {
  throw new Error("entry.png has no IEND chunk");
}
// The image must actually carry pixel data, not just headers.
if (idatBytes === 0) {
  throw new Error("entry.png has no IDAT pixel data");
}
copyFileSync(src, dst);
// Verify the copy byte for byte, so a partial write never passes silently.
const copied = readFileSync(dst);
if (!copied.equals(bytes)) {
  throw new Error("copied entry.png does not match the source");
}
console.log(`copied entry.png (${width}x${height}, ${bytes.length} bytes) to ${dst}`);
