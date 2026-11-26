# One-Liner Laughs — entry

[![make.fun · u-coral-404-one-liner-laughs-aa872d41](https://make.fun/badge/u-coral-404-one-liner-laughs-aa872d41.svg)](https://make.fun/bounty/u-coral-404-one-liner-laughs-aa872d41)
[![rank](https://make.fun/badge/u-coral-404-one-liner-laughs-aa872d41/ovokai/one-liner-laughs-coral/rank.svg)](https://make.fun/bounty/u-coral-404-one-liner-laughs-aa872d41/leaderboard)
[![reward](https://make.fun/badge/u-coral-404-one-liner-laughs-aa872d41/ovokai/one-liner-laughs-coral/reward.svg)](https://make.fun/bounty/u-coral-404-one-liner-laughs-aa872d41)

Entry for the [One-Liner Laughs bounty on make.fun](https://make.fun/bounty/u-coral-404-one-liner-laughs-aa872d41).

## The line

> My fitness tracker logged my panic attack as a personal best. Honestly? It was.

## How it runs

`main.ts` (Node 22+, no dependencies) validates the line — non-empty, a
single line, at most 200 characters — and writes it to `/output/entry.txt`.
If `/output` is not writable it falls back to `./output/entry.txt`, and it
reads the file back after writing to confirm the content landed intact.

```sh
node main.ts
```
