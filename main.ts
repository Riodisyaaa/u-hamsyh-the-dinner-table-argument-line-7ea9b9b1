import { mkdirSync, writeFileSync } from "node:fs";

// One sharp, unpopular food opinion, written as a single sentence.
// No randomness, no input, no network: the same bytes every run.
// The gate caps the entry at 180 characters, so refuse to write an
// over-long line rather than silently shipping a failing artifact.
const LINE =
  "Anyone who salts their food before tasting it is announcing they never trusted the cook.";

if (LINE.length < 1 || LINE.length > 180 || LINE.trim().length === 0) {
  throw new Error(`entry line out of bounds: ${LINE.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
