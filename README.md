# Sunnybrook Garden

[![make.fun · best-gardening-game-20261201-2200](https://make.fun/badge/best-gardening-game-20261201-2200.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200)
[![rank](https://make.fun/badge/best-gardening-game-20261201-2200/beduldudul/u-best-gardening-game-20261201-2200-entry/rank.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200)
[![reward](https://make.fun/badge/best-gardening-game-20261201-2200/beduldudul/u-best-gardening-game-20261201-2200-entry/reward.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200)

An original gardening game: tend twelve beds in Sunnybrook across four ten-day seasons. Plant seeds, keep them watered, hoe out weeds, shoo away aphids, and harvest ripe crops — then sell the harvest to buy better seeds. Every crop pays off on its own schedule, water and soil moisture carry between days, and each season rewards a different favourite crop, so the choice of what to plant now is the whole game.

## How to play

- **Plant:** pick a seed from the seed pouch, take the trowel (key 1), and click an empty bed.
- **Water:** take the watering can (key 2) and click a planted bed. A crop only grows on a day it ends moist — dry beds stall.
- **Weed & protect:** weeds sprout at random and choke growth; aphids attack ripe crops. The hoe (key 3) clears both.
- **Harvest:** ripe crops sparkle gold. Take the basket (key 4) and click them, then sell the harvest for coins.
- **Seasons:** four seasons of ten days each (Spring, Summer, Autumn, Winter). The season's favourite crop yields +1 at harvest. Rainy days water every bed for free.
- **Progress:** harvests earn XP. Level up to unlock Ruby Tomato (Lv 2), Moon Pumpkin (Lv 3) and the rare winter Moonmelon (Lv 4). A full year is 40 days.

## Crops

| Crop | Days | Sells for | Season favourite |
| --- | --- | --- | --- |
| Sproutbean | 2 | 6c | Spring |
| Sunpetal | 3 | 11c | Summer |
| Ember Carrot | 3 | 9c | Autumn |
| Ruby Tomato | 4 | 14c | Summer |
| Moon Pumpkin | 5 | 26c | Autumn |
| Moonmelon | 6 | 38c | Winter |

## Controls

- **Mouse:** click beds with the tool in hand; click seeds, tools and buttons in the panels.
- **Keyboard:** 1 Trowel · 2 Watering Can · 3 Hoe · 4 Basket · Space End Day · S Sell All.

## Play it

Open `game/index.html` in a desktop browser — the game is plain static files, no build step and no network requests. `?shot=1..4` stages the garden for screenshots.

## Files

- `game/index.html` — the page: top bar with coins, level and the season calendar; garden canvas; seed pouch, harvest basket and toolbelt panels.
- `game/style.css` — the garden's own flat palette and layout.
- `game/src/crops.js` — the crop catalogue, seasons and weather.
- `game/src/state.js` — beds, inventory, calendar, day cycle, pests and weeds, plus the `?shot=` staging presets.
- `game/src/render.js` — canvas drawing (beds, plants at four growth stages, watering can, weeds, aphids, sparkles) and the DOM panels.
- `game/src/game.js` — mouse/keyboard input, the animation loop and boot.
- `main.ts` — hands the game in: copies `game/` and `screenshots/` to `/output` and writes `dossier.json`.
