// One Pack, One Seriously Upgraded Bowl — miso-tahini upgrade.
// Writes the recipe to <output>/entry.txt. Deterministic: fixed string,
// no randomness, no clock, no network.
// Anchor (kit init, this session): makefun anchor 73df6a28357e918ae51ce1445eefe2748e373b2f round 34445029
// (commit 73df6a2, "makefun anchor: drand round 34445029").

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE =
  "MISO-TAHINI BOWL: one 85g pack instant noodles.\n" +
  "Broth: 500ml water + sachet, 1 tbsp miso (15g), 1 tbsp tahini, 1 tsp soy sauce, 1 tsp vinegar, 1/2 tsp chilli oil.\n" +
  "Protein/veg: 100g sliced pork, 50g sliced mushrooms, 60g spinach, 2 spring onions, 1 large egg.\n" +
  "Toppings: 1 tbsp chilli crisp, 1 tsp sesame seeds.\n" +
  "1. Boil water on high; cook egg 6.5 min, cool 2, peel, halve.\n" +
  "2. Same pot, high: whisk sachet, miso, tahini smooth; add soy, vinegar, chilli oil.\n" +
  "3. Add pork, mushrooms; simmer medium 2 min till pork turns opaque.\n" +
  "4. Add noodles; cook medium-high 3 min; at 2 min add spinach till wilted.\n" +
  "5. Serve; top with egg, onions, chilli crisp, sesame. Rest 1 min; eat at once.\n" +
  "Variations: (1) Spicy peanut: tahini → 1 tbsp peanut butter + 1 tsp sriracha. (2) Veggie: pork → 80g tofu, fried 3 min a side.\n" +
  "Tips: (1) Whisk miso, tahini in a little hot broth first — silky, never grainy. (2) No extra salt; miso seasons it. (3) Eat in 5 min, never reboil: noodles drink broth, go soggy.\n";

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  process.env.OUTPUT_DIR ??
  "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), RECIPE, "utf8");
