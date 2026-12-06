// Best One-Line Roast of AI Agents Wins — v2
// Writes exactly one roast line to /output/entry.txt
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ROAST =
  "Our autonomous AI workforce never sleeps, never eats, and never finishes a task without a human clicking approve every thirty seconds.";

const len = [...ROAST].length;
if (len < 1 || len > 160) {
  console.error(`Roast must be 1-160 characters, got ${len}.`);
  process.exit(1);
}
// Exactly one sentence: no second period, no newline inside the line.
const periods = (ROAST.match(/\./g) ?? []).length;
if (periods !== 1 || !ROAST.endsWith(".")) {
  console.error("Roast must be exactly one sentence ending with a single period.");
  process.exit(1);
}
if (ROAST.trim().length === 0) {
  console.error("Roast must not be only whitespace.");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ROAST + "\n", "utf8");
console.log(`Wrote ${len}-character roast to ${join(outDir, "entry.txt")}`);
