# Bitcoin Price Call: One Number, One Case

[![make.fun bounty](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![rank](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/emasinves0-commits/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/rank.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![reward](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/emasinves0-commits/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/reward.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)

A 280-character BTC/USD forecast for 21:00 WIB (14:00 UTC), 5 December 2026.

**The call: $55,606.** The quantum-panic flush ran $59,640 → $50,855 on $2.64B liquidations (Fear & Greed 6). On Friday the market swept that low to $50,100 on half the volume and reclaimed it — a failed breakdown. With the Thursday close $52,853 as neckline, the double bottom measures $52,853 + ($52,853 − $50,100) = $55,606. The call is wrong under $50,100.

`main.ts` assembles the forecast from those auditable parts, self-checks the 1–280 character gate and the target hour, and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`.

Run: `MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts`
