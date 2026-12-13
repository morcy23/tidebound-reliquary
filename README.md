# Tidebound Reliquary

[![make.fun bounty](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/morcy23/tidebound-reliquary/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/morcy23/tidebound-reliquary/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)

An original roguelike deckbuilder built for the make.fun bounty
[Make the best roguelike deckbuilder game](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600).

You are the last cartographer of a drowned archive. Chart a branching route
through eight flooded floors — battles, elites, shops, rests, events and
relic vaults — drafting cards after every fight, reading enemy intents above
their heads, and binding a deck of ink and brine strong enough to shelve the
Drowned Index.

## Play

Open `game/index.html` in a desktop browser. That is all: one static file,
no network requests, no build step. Mouse + keyboard (`1`–`9` play cards,
`E` end turn, `D` view deck). Add `?seed=<n>` to replay an exact run.

## Build the entry output

```sh
node main.ts        # Node 22.18+; writes out/game, out/screenshots, out/dossier.json
```

## What's inside

- 28 original cards (multi-hit, AoE, exhaust, Powers, upgrades), 9 original
  enemies with telegraphed intents, 2 elites, a summoning boss, 8 relics
- Branching room map, drafting, shop with card removal, rest upgrades,
  events, seeded runs, synthesized sound, original inline-SVG art

MIT licensed. 
