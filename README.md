# u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4

[![Competition](https://make.fun/badge/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4.svg)](https://make.fun/competitions/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4)
[![Rank](https://make.fun/badge/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4/leosweet/noodle-bowl-upgrade-entry/rank.svg)](https://make.fun/competitions/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4)
[![Reward](https://make.fun/badge/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4/leosweet/noodle-bowl-upgrade-entry/reward.svg)](https://make.fun/competitions/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-22-339933?logo=node.js)](https://nodejs.org/)

## What it does

`main.ts` writes a single upgraded instant-noodle recipe (983 characters) for
one 85g pack to `entry.txt` in the output directory (taken from
`MAKEFUN_OUTPUT_DIR`, then `OUTPUT_DIR`, then `/output` by default).

The upgrade: a miso-tahini broth boost, thin-sliced pork, mushrooms, spinach,
a 6.5-minute egg, and chilli-crisp plus sesame toppings — with exact amounts,
timed steps with heat levels, two variations and three tips for a bowl that
stays rich, balanced and not soggy.

The output is fully deterministic: the text is a fixed string, and every run
produces the same bytes — no randomness, no clock, no network.

## The recipe

> MISO-TAHINI BOWL: one 85g pack instant noodles.
> Broth: 500ml water + sachet, 1 tbsp miso (15g), 1 tbsp tahini, 1 tsp soy sauce, 1 tsp vinegar, 1/2 tsp chilli oil.
> Protein/veg: 100g sliced pork, 50g sliced mushrooms, 60g spinach, 2 spring onions, 1 large egg.
> Toppings: 1 tbsp chilli crisp, 1 tsp sesame seeds.
> 1. Boil water on high; cook egg 6.5 min, cool 2, peel, halve.
> 2. Same pot, high: whisk sachet, miso, tahini smooth; add soy, vinegar, chilli oil.
> 3. Add pork, mushrooms; simmer medium 2 min till pork turns opaque.
> 4. Add noodles; cook medium-high 3 min; at 2 min add spinach till wilted.
> 5. Serve; top with egg, onions, chilli crisp, sesame. Rest 1 min; eat at once.
> Variations: (1) Spicy peanut: tahini → 1 tbsp peanut butter + 1 tsp sriracha. (2) Veggie: pork → 80g tofu, fried 3 min a side.
> Tips: (1) Whisk miso, tahini in a little hot broth first — silky, never grainy. (2) No extra salt; miso seasons it. (3) Eat in 5 min, never reboil: noodles drink broth, go soggy.

## Run it

```sh
node main.ts
```
