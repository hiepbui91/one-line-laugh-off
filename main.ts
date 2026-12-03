// The One-Line Laugh-Off — entry program.
//
// Writes a single funny line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The line must be 1-200 characters, a complete joke on its own:
// a relatable setup with a twist that lands on the first read.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I finally hit inbox zero, and the first new email was a newsletter titled 'How to Stop Wasting Time on Email.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";

// Self-check: the gate requires 1-200 characters of non-whitespace text.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`Entry is ${LINE.length} characters; gate requires 1-200.`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
