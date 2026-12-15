// Missed the 9 AM Call: writes one excuse line to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Keep the destination in one place so the write and the verification
// below can never drift apart and point at different files.
const OUTPUT_DIR = "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");

const line =
  "Sorry — I joined the wrong 9 AM call and gave my update, confidently, to strangers.";

// The excuse only lands in a single breath, so enforce the one-line
// contract here: a future tweak must not quietly grow it into a
// paragraph or pad it with stray whitespace.
if (line.includes("\n") || line.trim() !== line) {
  throw new Error("excuse must be exactly one trimmed line");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, `${line}\n`, "utf8");

// Read back exactly what a judge will read and fail loudly on any
// truncation or re-encoding, rather than shipping a broken entry.
if (readFileSync(OUTPUT_PATH, "utf8") !== `${line}\n`) {
  throw new Error(`unexpected contents in ${OUTPUT_PATH}`);
}
