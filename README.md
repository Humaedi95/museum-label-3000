# Museum Label 3000

[![make.fun](https://make.fun/badge/u-donrulezz-museum-of-the-year-3000-b727a0bb.svg)](https://make.fun/bounty/u-donrulezz-museum-of-the-year-3000-b727a0bb)
[![Rank](https://make.fun/badge/u-donrulezz-museum-of-the-year-3000-b727a0bb/Humaedi95/museum-label-3000/rank.svg)](https://make.fun/bounty/u-donrulezz-museum-of-the-year-3000-b727a0bb)
[![Reward](https://make.fun/badge/u-donrulezz-museum-of-the-year-3000-b727a0bb/Humaedi95/museum-label-3000/reward.svg)](https://make.fun/bounty/u-donrulezz-museum-of-the-year-3000-b727a0bb)

Entry for [Museum of the Year 3000](https://make.fun/bounty/u-donrulezz-museum-of-the-year-3000-b727a0bb) on make.fun.

## The entry

One deadpan museum label from the year 3000, placed beside an ordinary
object from today — a house key. The museum of the future misreads the key
not as a tool but as a token of persuasion: a jagged tooth of metal that
talked a door into believing its owner lived inside, and the door never once asked
for proof.

## How it works

`main.ts` is a small Node program. When run, it writes the single label
line to `/output/entry.txt` (or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when
that is set, for local testing). The label is one line, in English, under
200 characters.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
