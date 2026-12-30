// Reverse the lines of a file, byte for byte (Node 22, no dependencies).
//
// Only LF (0x0A) ends a line. CR, BOM bytes, NULs and every other byte
// belong to the line they sit in and travel with it. A trailing LF ends
// the last line rather than starting an extra empty one; a final line
// with no LF still counts and gains one in the output; an empty file
// produces an empty output file.
//
// Method: one pass over the raw Buffer recording each line's start
// offset, then copy the lines back-to-front into a single preallocated
// output Buffer and write it synchronously. Linear time and memory,
// comfortable at the brief's ceiling of 1,000,000 lines / 10 MB —
// the largest public example finishes in roughly 0.3 s.

import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LF = 10;

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const inName = readdirSync(inputDir).find(
  (name) => name.endsWith(".in") && statSync(join(inputDir, name)).isFile(),
);
if (!inName) throw new Error("no .in file in input directory");

const data = readFileSync(join(inputDir, inName));
const size = data.length;

// Line start offsets: 0, plus the index after every LF. When the file
// ends with LF the last recorded start equals size — that piece after
// the final newline is not a line and is dropped below.
const starts = new Uint32Array(size + 1);
let recorded = 1;
starts[0] = 0;
for (let i = 0; i < size; i++) {
  if (data[i] === LF) starts[recorded++] = i + 1;
}
let lines = recorded;
if (starts[lines - 1] === size) lines--;

// Output is the same byte count, plus one LF when the last input line
// had none. Empty input stays empty.
const outSize = lines > 0 && data[size - 1] !== LF ? size + 1 : size;
const out = Buffer.allocUnsafe(outSize);
let pos = 0;
for (let line = lines - 1; line >= 0; line--) {
  const start = starts[line];
  const end = line + 1 < recorded ? starts[line + 1] - 1 : size;
  if (end > start) {
    data.copy(out, pos, start, end);
    pos += end - start;
  }
  out[pos++] = LF;
}

writeFileSync(join(outputDir, inName.slice(0, -3) + ".out"), out);
