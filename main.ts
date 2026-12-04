// Bitcoin Price Call: One Number, One Case
// Writes the forecast text to $MAKEFUN_OUTPUT_DIR/entry.txt

import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

// The call, assembled from its auditable parts (revision, 4 Dec 2026):
// quantum-panic flush $59,640 -> $50,855 on $2.64B liquidations;
// Friday swept that low to $50,100 on half the volume and reclaimed it
// (failed breakdown / double bottom). Neckline = Thursday close $52,853;
// depth = $52,853 - $50,100 = $2,753; measured move = $52,853 + $2,753 = $55,606.
const flushHigh = 59640;
const flushLow = 50855;
const sweepLow = 50100;
const neckline = 52853;
const depth = neckline - sweepLow; // 2753
const target = neckline + depth; // 55606

const usd = (n: number) => "$" + n.toLocaleString("en-US");

const forecast = [
  `BTC/USD ${usd(target)} at 21:00 WIB (14:00 UTC), 5 Dec 2026.`,
  `Quantum panic flushed ${usd(flushHigh)}\u2192${usd(flushLow)} on $2.64B liquidations, Fear & Greed 6;`,
  `Friday swept that low to ${usd(sweepLow)} on half the volume and reclaimed it.`,
  `Neckline ${usd(neckline)}: ${usd(neckline)}+(${usd(neckline)}\u2212${usd(sweepLow)})=${usd(target)}.`,
  `Wrong under ${usd(sweepLow)}.`,
].join(" ");

// Gate self-check: the sealed scorer accepts only UTF-8 text of
// 1-280 characters naming the target hour. Fail loudly instead of
// emitting an invalid entry.
const charCount = [...forecast].length;
if (charCount < 1 || charCount > 280) {
  throw new Error(`forecast is ${charCount} chars, outside the 1-280 gate`);
}
if (!forecast.includes("21:00 WIB (14:00 UTC), 5 Dec 2026")) {
  throw new Error("forecast is missing the target hour");
}
if (!forecast.includes(usd(target))) {
  throw new Error("forecast is missing its price call");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), forecast, "utf8");
console.log(`wrote entry.txt (${[...forecast].length} chars) to ${join(outDir, "entry.txt")}`);
