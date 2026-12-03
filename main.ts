// Fridge Raid Breakfast: a 10-minute, high-protein student breakfast
// built from a basic fridge — cheesy spinach scramble on toast plus a
// creamy yogurt-oat pot. One pan, one toaster, about $1.50 a serving.
// No network, no dependencies — the entry text is fully deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `The 10-Minute Power Plate

Cheesy spinach scramble on toast with a creamy yogurt-oat pot. One pan, one toaster, zero washing-up dread.

Ingredients (1 serving):
- 2 large eggs
- 1 slice wholemeal bread
- 150 g Greek yogurt
- 40 g rolled oats
- 50 g frozen spinach
- 20 g grated cheddar
- 1 tsp butter or oil, salt, pepper, chilli flakes

Steps:
1. Toast the bread. Spoon the yogurt into a bowl, stir in the oats and a pinch of salt, and leave it to soften.
2. Melt the butter in a pan over medium heat. Add the frozen spinach and cook for 2 minutes, stirring, until wilted and the water has gone.
3. Beat the eggs with salt and pepper, pour into the pan, and stir gently for 2 minutes until just set and creamy. Fold in the cheddar until melted.
4. Pile the scramble onto the toast, sprinkle with chilli flakes, and eat with the yogurt-oat pot on the side.

Time: 10 minutes - Cost: about $1.50 - Protein: about 42 g per serving.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
