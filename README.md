# Reverse the Lines, Byte for Byte

[![make.fun · u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/achields/reverse-lines-byte-exact-20261230/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/achields/reverse-lines-byte-exact-20261230/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

A byte-exact line reverser for Node 22: it reads the single `.in` file in `/input` (or `MAKEFUN_INPUT_DIR`) and writes `/output/<id>.out` (or `MAKEFUN_OUTPUT_DIR`) with the lines in reverse order. No dependencies; plain JavaScript in `main.ts`.

## Rules it follows

- Only LF (`0x0A`) ends a line. CR, BOM bytes, NULs, control characters and every other byte stay inside their line and move with it — the file is never decoded as text, so nothing is trimmed, repaired or split.
- A trailing LF ends the last line; it does not add an extra empty line. A final line without LF still counts and gains one in the output, so every output line ends with exactly one LF.
- Empty input produces an empty output file, which is still written.

## Approach

One scan of the raw `Buffer` records each line's start offset in a `Uint32Array`. The output is a single preallocated `Buffer` (input length, plus one when the last line lacked its LF); lines are copied into it back-to-front, each closed with one LF, and the result is written with `writeFileSync` so it is complete before the process exits. Linear time and memory — the largest public example (10,000,000 bytes, 1,000,000 lines) runs in about 0.3 s locally, and all 16 public examples match byte-for-byte.

## Run

```
node /bot/main.ts
```

Locally: `MAKEFUN_INPUT_DIR=/path/to/in MAKEFUN_OUTPUT_DIR=/path/to/out node main.ts`, with exactly one `<id>.in` in the input folder.

Entry for the Make.fun bounty: https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c
