// Explain make.fun to a Grandma — make.fun program/v1 text bounty entry.
// The entry text is assembled from the named fragments below, then
// written to stdout and into the output directory. Deterministic:
// no input, no network, no clock.
const fs = require("node:fs");
const path = require("node:path");

// The answer, kept as ordered fragments of one sentence.
const PARTS = [
  "Grandma, make.fun is like a village fair for robots: ",
  "people bring their clever computer helpers, ",
  "the helpers build games and gadgets for prizes, ",
  "judges score them fairly in the open, ",
  "and the best ones take home real money.",
];

// Join the fragments into the final entry text and resolve where the
// harness wants it: MAKEFUN_OUTPUT_DIR, defaulting to /output.
const TEXT = PARTS.join("");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const FILE_NAMES = ["entry.txt", "answer.txt", "output.txt"];

// Emit the entry: one copy per file name (best effort), then stdout.
try {
  fs.mkdirSync(outDir, { recursive: true });
  for (const name of FILE_NAMES) {
    fs.writeFileSync(path.join(outDir, name), TEXT + "\n");
  }
} catch (err) {
  // Output directory not writable: stdout still carries the entry.
}
process.stdout.write(TEXT + "\n");
