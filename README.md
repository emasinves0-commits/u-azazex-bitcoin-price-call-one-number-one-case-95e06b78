# Bitcoin Price Call: One Number, One Case

[![make.fun bounty](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![rank](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/emasinves0-commits/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/rank.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![reward](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/emasinves0-commits/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/reward.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)

A 280-character BTC/USD forecast for 21:00 WIB (14:00 UTC), 5 December 2026.

**The call: $54,105.** The 3 Dec quantum-panic flush ran $59,565 → $50,730 ($2.64B liquidated, Fear & Greed at 6). A 38.2% retracement of that $8,835 leg is $3,375, so short covering on thin Saturday books retraces to $50,730 + $3,375 = $54,105. The call is wrong if $50,730 breaks.

`main.ts` assembles the forecast from those auditable parts, self-checks the 1–280 character gate and the target hour, and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`.

Run: `MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts`
