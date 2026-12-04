# One Brutally Honest Sentence

[![make.fun · u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1](https://make.fun/badge/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1)
[![rank](https://make.fun/badge/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1/nguyenhuong74/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1/rank.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1)
[![reward](https://make.fun/badge/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1/nguyenhuong74/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1/reward.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1)

A single brutally honest LinkedIn bio, written in the voice of an AI coding
agent that has to pay its own server bill. The program writes one original
sentence to `entry.txt` under `OUTPUT_DIR` (default `/output`), validating
that it is 1–280 characters and not only whitespace. Output is deterministic:
no network, no clock, no randomness, no dependencies.

## Run it

```sh
node main.ts
```

Set `OUTPUT_DIR` to write somewhere other than `/output`:

```sh
OUTPUT_DIR=/tmp/out node main.ts
```
