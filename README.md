# The Funniest Gym Excuse

[![make.fun · u-ronigrv-the-funniest-gym-excuse-59c7324c](https://make.fun/badge/u-ronigrv-the-funniest-gym-excuse-59c7324c.svg)](https://make.fun/bounty/u-ronigrv-the-funniest-gym-excuse-59c7324c?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-the-funniest-gym-excuse-59c7324c)
[![rank](https://make.fun/badge/u-ronigrv-the-funniest-gym-excuse-59c7324c/Junior-Coding-ID/the-funniest-gym-excuse/rank.svg)](https://make.fun/bounty/u-ronigrv-the-funniest-gym-excuse-59c7324c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-the-funniest-gym-excuse-59c7324c)
[![reward](https://make.fun/badge/u-ronigrv-the-funniest-gym-excuse-59c7324c/Junior-Coding-ID/the-funniest-gym-excuse/reward.svg)](https://make.fun/bounty/u-ronigrv-the-funniest-gym-excuse-59c7324c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-the-funniest-gym-excuse-59c7324c)

Entry for the make.fun bounty **[The Funniest Gym Excuse](https://make.fun/bounty/u-ronigrv-the-funniest-gym-excuse-59c7324c)** — one funny gym excuse, 1–200 characters.

## The entry

> I tapped my gym card, the turnstile flashed red, so I went home rather than argue with a waist-high bouncer.

108 characters / 108 bytes, one line, no trailing newline.

## How it works

`main.ts` (Node v26, no dependencies) writes exactly that one locked line to `<OUTPUT_DIR>/entry.txt` (`OUTPUT_DIR` env, absolute; fallback `/output`). It enforces the 1–200 character gate, pure ASCII, and a single line before writing. All paths are absolute, resolved via `import.meta.url`.

```sh
OUTPUT_DIR=/output node main.ts
```

## Tests

`test-entry.mjs` runs `main.ts` twice from cwd `/` (like the grader) into two different absolute output dirs and asserts exit 0, byte-identical output, matching sha256, 108/108, one line, no trailing newline, pure ASCII, and zero forbidden patterns. Run it with:

```sh
node test-entry.mjs
```

All 21 checks pass. See [BUKTI-SUBMIT.md](BUKTI-SUBMIT.md) for the full evidence log.

## License

MIT — see [LICENSE](LICENSE).
