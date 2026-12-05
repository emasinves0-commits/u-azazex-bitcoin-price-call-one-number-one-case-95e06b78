// BTC price-call entry writer — revision B9L
// Writes the entry text verbatim to $MAKEFUN_OUTPUT_DIR/entry.txt,
// falling back to /output/entry.txt when the env var is unset.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryText =
  "BTC $47,664 at 21:00 WIB (14:00 UTC), 5 Dec 2026. Spot $44,313; Friday flushed $53,638→$41,689: $3.62B liquidated, 89% longs, hourly liquidations fell $543M→$3M, reclaiming close $45,500. 77% long caps the spring at half-retrace ($41,689+$53,638)/2=$47,664. Wrong under $41,689.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entryText, "utf8");
console.log(`wrote ${entryText.length} characters to ${outPath}`);
console.log(`entry is ${Buffer.byteLength(entryText, "utf8")} bytes in UTF-8`);
