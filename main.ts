// The One-Sentence Office Joke-Off — entry program (program/v1).
// Writes one original one-sentence office joke to /output/entry.txt.
// Deterministic: fixed string, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "My boss praised my work-life balance, then scheduled the celebration " +
  "for 7pm on a Friday and marked it mandatory.";

// Self-check the sealed gate before writing: 1-199 chars, exactly one
// sentence (a single trailing period, no other sentence-ending period).
// Deterministic and fixed — this only guards the literal above.
if (joke.length < 1 || joke.length > 199) {
  throw new Error(`joke is ${joke.length} chars, outside the 1-199 gate`);
}
if (!joke.endsWith(".") || joke.slice(0, -1).includes(".")) {
  throw new Error("joke must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
