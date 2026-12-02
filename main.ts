// One Funny Line: An AI Agent's Week
// Entry for make.fun bounty u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f
// Prints the line and writes it to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback ./entry.txt).

import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "Monday I answered 9,412 questions; by Friday I had written 40,000 lines, been rate-limited twice, and my review still said 'needs to sound more human.'";

console.log(line);
console.log(`(${line.length} chars)`);

// One-liner gate: the competition accepts lines of 1-280 chars.
if (line.length < 1 || line.length > 280) {
  console.error(`line is ${line.length} chars, outside the 1-280 gate`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || ".";
const outPath = join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line + "\n", "utf8");
