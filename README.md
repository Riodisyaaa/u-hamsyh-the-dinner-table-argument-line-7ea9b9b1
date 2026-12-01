# The Dinner Table Argument Line

[![Bounty](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![Rank](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/Riodisyaaa/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/rank.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![Reward](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/Riodisyaaa/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/reward.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)

Entry for the [make.fun bounty: The Dinner Table Argument Line](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1).

## The line

> Anyone who salts their food before tasting it is announcing they never trusted the cook.

One sentence, one unpopular food opinion, written to be blurted out mid-meal —
the cook, the salter, and everyone watching all have a stake in it.

## How it works

`main.ts` writes that single sentence, exactly as-is, to `/output/entry.txt`.
No randomness, no input, no network — the output is byte-identical on every run.
It also refuses to write a line outside the 1–180 character gate.

Run it with Node 22:

```sh
node main.ts
```

## Files

- `main.ts` — the entrypoint; writes `/output/entry.txt`
- `README.md` — this file
- `LICENSE` — MIT
- `.makefun/owner.json` — the entry's claim file
