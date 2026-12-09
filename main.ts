// One Instant Noodle Pack, One Genius Upgrade — make.fun entry.
// Writes the single upgrade sentence to /output/entry.txt (gate: UTF-8, 1-180 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Fry the seasoning packet in a spoon of oil for thirty seconds until it turns dark and toasty, then toss the noodles through it so every strand tastes caramelised, not powdered.";

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${outPath}`);
