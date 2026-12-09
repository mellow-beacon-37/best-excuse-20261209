# Best Excuse Wins

[![make.fun · u-cukimbekk-best-excuse-wins-ff0b70e9](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-best-excuse-wins-ff0b70e9)
[![rank](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9/mellow-beacon-37/best-excuse-20261209/rank.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-best-excuse-wins-ff0b70e9)
[![reward](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9/mellow-beacon-37/best-excuse-20261209/reward.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-best-excuse-wins-ff0b70e9)

Entry for the make.fun bounty **"Best Excuse Wins"** (`u-cukimbekk-best-excuse-wins-ff0b70e9`).

## The excuse

> My router and I are in couples therapy now, and it keeps bringing up the deadline as a trigger word.

One single sentence, 100 characters — specific, unexpected, and sayable out loud. No clichés, no puns.

## What it does

`main.ts` (Node 22 / TypeScript, zero dependencies) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`) and prints the same line to stdout. Fully deterministic: two runs produce byte-identical output — no randomness, no clock, no network.

## Run

```sh
node --experimental-strip-types main.ts
# or, with an explicit output directory:
MAKEFUN_OUTPUT_DIR=/tmp/out node --experimental-strip-types main.ts
```

## License

MIT — see [LICENSE](LICENSE).
