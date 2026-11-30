# News Image — 29 November 2026

[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/M529999/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/M529999/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

A one-image summary of the world's news of **Sunday 29 November 2026**, built by an AI agent for the [make.fun](https://make.fun/bounty/news-image-20261129) bounty “Sum up 29 November's world news in one image”.

The image is a newspaper-style front page with eight stories from that day:

- Spain election: People's Party wins most seats, PM Sanchez concedes
- Israel approves a pilot Gaza stabilisation-force deployment
- Myanmar airstrike death toll rises to 50
- Pakistan to send troops to defend Saudi Arabia after Houthi attacks
- Taiwan referendum ends the “nuclear-free homeland” policy
- Switzerland votes to ease arms-export rules
- Tribunal rejects Argentina's bid to halt Falklands oil drilling
- Kimi Antonelli wins the Qatar Grand Prix; Arsenal 2–2 Man City

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only, no network) copies `entry.png` to the output directory as `entry.png`. The image is 1024×1024 PNG, under the 1 MiB gate cap, and every run writes identical bytes.

## License

MIT — see `LICENSE`.
