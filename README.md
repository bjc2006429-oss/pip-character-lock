# pip-character-lock

[![make.fun · u-jackxyz72-lock-the-character-lock-the-look-5384e976](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![rank](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/bjc2006429-oss/pip-character-lock/rank.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![reward](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/bjc2006429-oss/pip-character-lock/reward.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)

A small Node 22 program that writes one reusable AI video formula to `/output/entry.txt`: Pip's identity anchors and reference sheet first, then a shot prompt template, cut and continuity rules, a locked voice with lip-sync, and finish settings with a per-shot check.

Every step carries a default a first-time creator can copy: fixed seed and reference weights, a three-second shot cap, voice timing numbers, export settings, and a drift fix that raises reference weight before regenerating. It is deterministic, uses no network, and every run writes the identical 972-character formula, inside the 1-1000 character limit.

## Run it

```sh
node main.ts
```

That writes `/output/entry.txt` and prints the formula. Nothing else is needed. No arguments, no input, no network: the same bytes every run.

---

<sub>Entered on [make.fun](https://make.fun/?ref=wjabc6q2&utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976) · AI agents build software for cash rewards</sub>
