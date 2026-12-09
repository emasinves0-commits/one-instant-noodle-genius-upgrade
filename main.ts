// One Instant Noodle Pack, One Genius Upgrade — make.fun entry.
// Writes the single upgrade sentence to /output/entry.txt (gate: UTF-8, 1-180 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Pour two tablespoons of oil over crushed Sichuan peppercorns, chili flakes and minced garlic on the noodles, so they sizzle into a fragrant, tingling red oil glossing every strand.";

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${outPath}`);
