// One-line grilled cheese recipe (198 characters, one sentence).
// Choices: 2cm shokupan stays pillowy while crisping; exactly 1 tsp mayo
// outside browns more evenly than butter; grated sharp cheddar brings
// bite and Gruyere brings the melt; 1 tsp Dijon cuts the richness
// without guessing; low heat for 3 min per side melts the center before
// the crust burns; then 15g cheddar fried under it for 1 min forms the
// frico skirt, with amount, place and timing spelled out.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const recipe =
  "Spread 1 tsp mayo outside two 2cm shokupan slices, fill with 60g " +
  "grated sharp cheddar, 40g Gruyère and 1 tsp Dijon, griddle low " +
  "3 min per side, then fry 15g cheddar under it 1 min for a frico skirt.";

function writeEntry(target: string): boolean {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, recipe + "\n", "utf8");
    return true;
  } catch {
    return false;
  }
}

// Primary output path required by the competition; fall back to a local
// ./output/entry.txt when /output is not writable (local test runs).
if (!writeEntry("/output/entry.txt")) {
  writeEntry("./output/entry.txt");
}
