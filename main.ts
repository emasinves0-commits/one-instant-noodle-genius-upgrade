// Entry writer for the noodle bounty submission.
// Writes one fixed sentence to entry.txt in the output directory.
// Uses only node:fs and node:path so it runs under Node and Bun.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The exact entry sentence. Do not add a trailing newline.
const ENTRY_SENTENCE =
  "Pour smoking-hot oil over minced garlic and scallion greens piled on the noodles, so it sizzles, blooms, and perfumes every strand like a ramen bar's finishing touch.";

// Validation bounds for the entry sentence length.
const MIN_LENGTH = 1;
const MAX_LENGTH = 180;

// Fallback output directory when MAKEFUN_OUTPUT_DIR is unset.
const DEFAULT_OUTPUT_DIR = "/output";

// Name of the file written inside the output directory.
const OUTPUT_FILE_NAME = "entry.txt";

// Explicit file mode: owner read/write, others read-only.
const FILE_MODE = 0o644;

// Resolve the output directory from the environment.
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.length > 0) {
    return fromEnv;
  }
  return DEFAULT_OUTPUT_DIR;
}

// Count characters in the entry sentence.
function countCharacters(sentence: string): number {
  return sentence.length;
}

// Validate length bounds and reject any line breaks.
function validateEntrySentence(sentence: string): void {
  if (sentence.includes("\n") || sentence.includes("\r")) {
    throw new Error("Entry sentence must not contain a newline.");
  }
  const length = countCharacters(sentence);
  if (length < MIN_LENGTH) {
    throw new Error(`Entry sentence is too short: ${length} characters.`);
  }
  if (length > MAX_LENGTH) {
    throw new Error(`Entry sentence exceeds ${MAX_LENGTH} characters: ${length}.`);
  }
}

// Create the output directory, including parents, if needed.
function ensureOutputDirectory(dir: string): void {
  mkdirSync(dir, { recursive: true });
}

// Build the full path to the entry file.
function buildEntryPath(dir: string): string {
  return join(dir, OUTPUT_FILE_NAME);
}

// Write the sentence as UTF-8 and set permissions explicitly.
function writeEntryFile(dir: string, sentence: string): string {
  const filePath = buildEntryPath(dir);
  writeFileSync(filePath, sentence, { encoding: "utf-8" });
  chmodSync(filePath, FILE_MODE);
  return filePath;
}

// Main entry point: validate, prepare, write, and report.
function main(): void {
  const sentence = ENTRY_SENTENCE;
  validateEntrySentence(sentence);
  const outputDir = resolveOutputDir();
  ensureOutputDirectory(outputDir);
  writeEntryFile(outputDir, sentence);
  const charCount = countCharacters(sentence);
  console.log(charCount);
}

// Run the program.
main();
