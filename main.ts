// A cold brew concentrate formula that fits in one breath: exact
// grams up front, a grind cue a beginner can picture, one steep
// time, and the anti-bitterness secret saved for the strain.

import { mkdirSync, writeFileSync } from "node:fs";

const recipe =
  "100g coarse coffee (sea-salt grind) + 800g cold water in jar; stir 10s, lid, steep 16h room temp. Paper-strain, never squeeze grounds (bitterness!). Serve 1:2 water over ice.";

// The gate takes 1 to 180 characters on one line; fail loudly rather
// than hand in an invalid entry if the recipe ever grows past it.
if (recipe.length < 1 || recipe.length > 180 || recipe.includes("\n")) {
  throw new Error(`recipe breaks the gate: ${recipe.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe + "\n", "utf8");
console.log(recipe);
