// The Moon Gets One Star — round 2 entry.
//
// Writes one one-star review of the Moon (<= 120 chars) to entry.txt.
// Deterministic: the same text on every run, no randomness, no network,
// no input files. The review is a fixed string chosen in this session;
// the program only validates it and writes it out.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname } from "node:path";

// Candidate V1 (chosen): the Moon is measurably leaving us — it recedes
// about 3.8 cm every year — dressed up as a relationship complaint.
// "Ghosting" is the punchline: a modern, instantly readable joke that
// only works for a body that is literally drifting away from us.
// Tightened after the first test run: "never texts back" says the same
// thing as "won't even text back" in two fewer words, so the punchline
// arrives sooner and every word earns its place.
const REVIEW =
  "Drifts 3.8 cm farther away every year, never texts back. It's literally ghosting us. One star.";

const MAX_CHARS = 120;

function main(): void {
  // Count characters the way the gate does: Unicode code points.
  const length = [...REVIEW].length;
  if (length < 1 || length > MAX_CHARS) {
    throw new Error(`Review is ${length} characters, must be 1-${MAX_CHARS}.`);
  }
  if (REVIEW.trim().length === 0) {
    throw new Error("Review must not be only whitespace.");
  }

  // Grader sandbox provides /output; allow an override only for local runs.
  const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, REVIEW, { encoding: "utf8", mode: 0o644 });
  // The grader collects outputs as another user: leave the file readable.
  chmodSync(outPath, 0o644);
  console.log(`Wrote ${length} characters to ${outPath}`);
}

main();
