// One Instant Noodle Pack, One Genius Upgrade — make.fun entry.
// Writes the single upgrade sentence to /output/entry.txt (gate: UTF-8, 1-180 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Pour smoking-hot oil over minced garlic and scallion greens piled on the noodles, so it sizzles, blooms, and perfumes every strand like a ramen bar's finishing touch.";

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${outPath}`);
