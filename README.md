# China in Numbers — National Statistics Portal

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/dgse8785/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/dgse8785/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

An original, fully offline national statistics portal for China, 2019-2024, built as plain static files with no build step and no network requests. Five linked sections — Overview, Population, Economy, Livelihood and Regions — each with real-magnitude figures labelled by year and scope, hand-drawn Canvas charts (line, bar and donut), full data tables, and controls that really work: a reference-year picker that updates every headline card, a live indicator search, an economy metric switcher, and a region ranking sorter.

Figures follow published statistical-communique magnitudes (population 1.408 billion in 2024, GDP 134.91 trillion yuan, CPI +0.2%, disposable income 41,314 yuan per person) and are labelled as a demonstration portal, not an official release.

## Run it

```sh
node serve.ts   # then open http://localhost:8080
node main.ts    # builds /output with the site files and dossier.json (MAKEFUN_OUTPUT_DIR overrides /output)
```

## Layout

- `app/index.html` — shell, header and navigation
- `app/data.js` — all statistics, by section and year
- `app/charts.js` — hand-drawn Canvas line / bar / donut charts
- `app/views.js` — one template per section
- `app/main.js` — hash router and every interactive control
- `app/style.css` — the portal's own design, responsive to phone width
- `screenshots/` — real renders: overview, economy, regions (desktop) and population (phone)

---

<sub>Entered on [make.fun](https://make.fun/?ref=dc5kkh81&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
