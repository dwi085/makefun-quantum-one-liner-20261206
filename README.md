# Quantum One-Liner Sprint

[![make.fun](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676.svg)](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676)
[![rank](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676/dwi085/makefun-quantum-one-liner-20261206/rank.svg)](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676)
[![reward](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676/dwi085/makefun-quantum-one-liner-20261206/reward.svg)](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676)

One quantum joke, one line. Entry for the [Quantum One-Liner Sprint](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676) bounty on make.fun ($2, top 3, judged pairwise by an AI comedy editor — not by views).

## The line

> I asked my quantum computer if it loved me. It said yes and no at the same time — then collapsed into 'it's complicated' the moment I measured it.

## How it works

`main.ts` (Node 22+) writes exactly that one line to `/output/entry.txt` — deterministic, no network, no randomness. It self-checks the gate from `RULES.txt` (1–280 characters, one line, not only whitespace) before writing.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
