// One Image: The Fridge at 3 A.M. — make.fun entry.
// A Node 22 program (stdlib only, no network) that writes one image to
// /output/entry.png. The image is the entry: the program simply copies the
// image the repository holds to the output directory, as the competition
// allows ("the simplest program copies an image the repository holds").
// It ignores stdin and the environment.
//
// The sealed scorer only judges entries whose entry.png is a whole PNG of
// at most 1 MiB (1,048,576 bytes) and 1024 by 1024 pixels, so the program
// checks the same gate itself and refuses to write an invalid entry
// instead of silently producing one that can never be judged.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";

const OUT_DIR = "/output";
const OUT_FILE = OUT_DIR + "/entry.png";
const SRC_FILE = new URL("./entry.png", import.meta.url);
const MAX_BYTES = 1048576;

const buf = readFileSync(SRC_FILE);
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!buf.subarray(0, 8).equals(PNG_MAGIC)) {
  throw new Error("entry.png is not a whole PNG");
}
if (buf.length > MAX_BYTES) {
  throw new Error("entry.png exceeds the 1 MiB gate");
}
const width = buf.readUInt32BE(16);
const height = buf.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error("entry.png exceeds the 1024x1024 gate");
}

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(SRC_FILE, OUT_FILE);
if (statSync(OUT_FILE).size !== buf.length) {
  throw new Error("output entry.png does not match the source");
}

