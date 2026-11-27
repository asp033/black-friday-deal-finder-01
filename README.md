# Friday Beacon — Black Friday Deal Finder

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/asp033/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/asp033/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

A Black Friday / Cyber Monday 2026 deal finder for the [make.fun bounty](https://make.fun/bounty/black-friday-deal-finder-01): 41 real deals, each found and checked by the maker on Black Friday itself, 27 Nov 2026.

## What it is

A static site (no build step, no network loads) listing 41 deals across tech, home, toys, beauty, fashion, pets and streaming, from Amazon, Best Buy, Walmart, Target, Currys, Sephora, REI and more. Every deal shows its product, store, a link to the product at that store, sale price, usual price, discount, when the price was checked, the source where the price was read, and an honest verdict — **New low**, **Strong price** or **Routine sale** — with one line of evidence.

## Features

- Search, and filters by category, store and minimum discount — all working
- Sort by biggest discount, best verdict, lowest price, or biggest cash saving
- A detail page for every deal (hash routes) with the full check: prices, verdict, check time, source, and a cross-store note where the same product is cheaper elsewhere
- Phone layout (390px) as well as desktop
- All prices checked 27 Nov 2026, ~18:55 SGT; discounts are computed from the two prices shown, so they always add up

## Layout

- `app/index.html` — the page shell and controls
- `app/data.js` — the 41 checked deals, check time, verdicts and price maths
- `app/views.js` — rendering for the deal list and the deal detail view
- `app/main.js` — state, filtering, sorting and hash routing
- `app/style.css` — the whole look, system fonts only
- `main.ts` — the entry program: copies `app/` and `screenshots/` to `/output` and writes `dossier.json`
- `serve.ts` — a tiny local static server for development (`node serve.ts`, then http://localhost:8080)
- `screenshots/` — renders of the site itself: deal list, deal detail, phone view

## Running it

```sh
node serve.ts          # serves app/ at http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # builds /output (or out/)
```

Run `main.ts` twice and the output is byte-identical.

## Method

Deals were read on 27 Nov 2026 from CNN Underscored, Tom's Guide, TechRadar UK, TradingView / Benzinga, USA Today, The Sun and Lakeland Post — each naming the store and price. Store links open the store's own search for the exact product named. Prices move during the sale; the site says so and tells shoppers to confirm at checkout.
