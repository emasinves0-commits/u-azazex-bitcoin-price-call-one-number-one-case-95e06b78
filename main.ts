// Bitcoin Price Call: One Number, One Case
// Writes the forecast text to $MAKEFUN_OUTPUT_DIR/entry.txt

import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

// The call, assembled from its auditable parts:
// flush leg $59,565 -> $50,730 (range $8,835); 38.2% retrace = $3,375;
// target = $50,730 + $3,375 = $54,105.
const legHigh = 59565;
const legLow = 50730;
const legRange = legHigh - legLow; // 8835
const retraceUsd = Math.round(legRange * 0.382); // 3375
const target = legLow + retraceUsd; // 54105

const usd = (n: number) => "$" + n.toLocaleString("en-US");

const forecast = [
  `BTC/USD ${usd(target)} at 21:00 WIB (14:00 UTC), 5 Dec 2026.`,
  `The quantum panic flushed ${usd(legHigh)}\u2192${usd(legLow)} with $2.64B liquidated and Fear & Greed at 6;`,
  `38.2% of that ${usd(legRange)} leg is ${usd(retraceUsd)}, so short covering on thin Saturday books retraces to ${usd(legLow)}+${usd(retraceUsd)}=${usd(target)}.`,
  `Wrong if ${usd(legLow)} breaks.`,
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
