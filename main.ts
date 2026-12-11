// Your Dog's One-Line Yelp Review of Living With You.
// Writes a single line (152 chars, gate 1-199) to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "★★★★☆ Four stars: the beds are warm, the walks are on his schedule, and the vacuum — his mortal enemy — screams at me for an hour. I stay for the couch.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "./out";
// Gate self-check: 1-199 chars, single line, not only whitespace.
if (line.length < 1 || line.length > 199 || line.includes("\n") || !line.trim()) {
  throw new Error(`entry line fails gate: ${line.length} characters`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote entry.txt (${line.length} characters) to ${outDir}`);
