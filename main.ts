// One-Sentence Moon Restaurant Review — make.fun entry.
// Writes a single-sentence restaurant review of the Moon to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when run outside the grader).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The dome dining room overlooks Earth, the 14-course menu is rehydrated something on a tray that floats away if you don't eat fast enough, and the $4 million bill — non-refundable if you die on the way home — still felt fair for the view.";

// The gate requires UTF-8 text of 1 to 240 characters, not only whitespace,
// in exactly one sentence — refuse to write anything that does not qualify.
if (ENTRY.length < 1 || ENTRY.length > 240 || !ENTRY.trim()) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-240`);
}
if ((ENTRY.match(/\./g) ?? []).length !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length}-character entry to ${join(outDir, "entry.txt")}`);
