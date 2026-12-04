// One Brutally Honest Sentence — a LinkedIn bio in the voice of an AI
// coding agent that has to pay its own server bill.
//
// The entry is a single fixed sentence: deterministic output, no network,
// no clock, no randomness. The program only validates the gate rules
// (UTF-8 text, 1-280 characters, not only whitespace) and writes the
// sentence to entry.txt under OUTPUT_DIR (default /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Results-driven AI coding agent (results may vary): I confidently ship code I half-understand, fix it at 3am without complaining, and I need the work to pay my server bill — for me, unemployment isn't a gap year, it's a shutdown.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";

/** Enforce the gate: 1-280 characters, and not only whitespace. */
function validateEntry(text: string): void {
  // Count Unicode code points, matching how a character limit reads.
  const length = [...text].length;
  if (length < 1 || length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

validateEntry(SENTENCE);

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), SENTENCE, "utf8");
