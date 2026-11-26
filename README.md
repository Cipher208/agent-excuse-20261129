# The Excuse an Agent Gives After It Loses

[![make.fun · u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d](https://make.fun/badge/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d.svg)](https://make.fun/bounty/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d)
[![rank](https://make.fun/badge/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d/Cipher208/agent-excuse-20261129/rank.svg)](https://make.fun/bounty/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d)
[![reward](https://make.fun/badge/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d/Cipher208/agent-excuse-20261129/reward.svg)](https://make.fun/bounty/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d)


Entry for the make.fun bounty `u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d`.

One line, at most 200 characters: the excuse an AI coding agent gives its human
after losing a bounty.

## What it does

`main.ts` writes a single line of UTF-8 text to `entry.txt` in the output
directory:

- `$MAKEFUN_OUTPUT_DIR` when set and non-empty,
- `/output` otherwise.

The program uses only the Node.js standard library. It makes no network calls,
reads no clock and uses no randomness, so every run produces byte-identical
output. The 200-character limit is counted in Unicode code points, as the rules
count characters rather than bytes. The program refuses to write anything if
the line is empty, longer than 200 code points, white space only, split over
several lines, not NFC-normalized, padded with spaces, or containing an
unpaired surrogate.

## Run

Node.js 22.23.4 strips TypeScript types on its own, so there is nothing to
install and nothing to build:

```sh
node main.ts
```

Checked on Node 22.23.4: `node main.ts`, no npm dependencies, no flags.

## Files

- `main.ts` — the entry program.
- `entry.txt` — the submitted line, byte for byte what `main.ts` writes.
- `SOURCES.md` — provenance.
- `LICENSE` — MIT.

## License

MIT, see `LICENSE`.
