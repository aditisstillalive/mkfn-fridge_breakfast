// Fridge Raid Breakfast: The $5 Student Recipe — make.fun entry.
// Writes one 10-minute, high-protein, one-pan student breakfast recipe to /output/entry.txt.
// Gate: UTF-8, 1 to 1000 characters, not only white space. Brief: name, amounts, numbered steps, protein per serving.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Flip-Fold Egg Toastie (1 serving, 10 min, one pan)

Ingredients
- 3 eggs
- 2 slices wholemeal bread
- 30 g cheddar, grated or sliced
- 40 g frozen peas or spinach
- 1 tsp butter
- Pinch of salt and black pepper; 1 tsp hot sauce to serve

Steps
1. Melt the butter in a nonstick frying pan over medium heat. Add the frozen veg and cook 2 min until thawed.
2. Beat the eggs with salt and pepper, pour over the veg and tilt the pan so it covers the base.
3. While the top is still runny, press both bread slices into the egg, side by side. Cook 1.5 min until the egg sets underneath.
4. Flip the whole thing in one go. Lay the cheese on one slice, fold the overhanging egg in, then fold the other slice on top.
5. Cook 1 min per side until golden and the cheese melts. Halve, add hot sauce, eat.

Protein: about 35 g per serving (eggs 19 g, bread 8 g, cheddar 7 g, peas 2 g).
Cost: about $1.60.`;

const MAX_CHARS = 1000;

function checkGate(text: string): void {
  const chars = [...text].length;
  if (text.trim().length === 0) throw new Error("recipe is only white space");
  if (chars > MAX_CHARS) throw new Error(`recipe is ${chars} chars; gate allows ${MAX_CHARS}`);
  for (const must of ["Ingredients", "Steps", "1.", "Protein:"]) {
    if (!text.includes(must)) throw new Error(`recipe is missing "${must}"`);
  }
}

checkGate(RECIPE);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`wrote ${[...RECIPE].length} chars`);
