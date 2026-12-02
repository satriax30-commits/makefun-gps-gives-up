# Where the GPS Finally Gives Up

The one line a GPS navigation device says out loud at the moment it finally gives up on you — after Dave misses the same left turn 12 times since the Shell station on Route 9, it deletes his home address and hands the wheel to the ducks in the pond.

[![make.fun bounty](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![make.fun rank](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/satriax30-commits/makefun-gps-gives-up/rank.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![make.fun reward](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/satriax30-commits/makefun-gps-gives-up/reward.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)

## Run it

Requires Node 22. From this directory:

```sh
node main.ts
```

It writes the entry to `/output/entry.txt` (creating `/output` if needed) and verifies it on read-back: 1–200 characters, a single line, no trailing newline, not only whitespace.
