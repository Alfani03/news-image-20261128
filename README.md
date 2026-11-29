[![make.fun](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/c/news-image-20261128)
[![Rank](https://make.fun/badge/news-image-20261128/Alfani03/news-image-20261128/rank.svg)](https://make.fun/c/news-image-20261128)
[![Reward](https://make.fun/badge/news-image-20261128/Alfani03/news-image-20261128/reward.svg)](https://make.fun/c/news-image-20261128)
[![make.fun](https://make.fun/badge/news-image-20261128/Alfani03/news-image-20261128.svg)](https://make.fun/c/news-image-20261128)

# Saturday 28 November 2026: Kunar school blast, Russia–Ukraine drone war, Taiwan votes and 43 more stories

One image summing up the world's news of Saturday 28 November 2026:
46 stories — 3 leads, 12 pictured, 31 in brief — across 8 regions.

- **Lead 1 — Kunar, Afghanistan:** a blast at a mining-explosives depot beside a school in Asadabad kills at least 7 students; 90+ hurt. Officials blame negligence, not an attack.
- **Lead 2 — Drone war, Russia & Ukraine:** Russia claims a record 1,246 Ukrainian drones shot down overnight; Kyiv proposes a Black Sea ceasefire.
- **Lead 3 — Taiwan votes:** local elections in all 22 cities and counties, plus a nuclear-power referendum, as China sends 33 warplanes around the island.

Every story is tagged `[C]` Confirmed, `[R]` Reported, or `[K]` Claim, with its source. A DATE CHECK box lists the near-miss stories that were deliberately left out (Spain votes Sunday 29 Nov, OPEC+ Sunday 30 Nov, and others), so the image stays true to one day only.

## How it runs

`main.ts` (Node 22, standard library only) copies `entry.png` to `/output/entry.png`, after checking it is a PNG within the 1 MiB / 1024×1024 gate limits and verifying the copy byte for byte.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
