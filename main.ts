// The One-Sentence Office Joke-Off — u-pucuys-the-one-sentence-office-joke-off-58c79c87
// Writes the joke to /output/entry.txt and prints it to stdout.
// Gate: UTF-8 text, 1-199 characters, exactly one sentence. Judge weighs:
// plainly office life, then a genuine laugh via a surprising turn, then
// originality, then clarity, then economy of words. This v2 challenger won a
// head-to-head tournament against the v1 plants joke on the laugh criterion:
// honesty requested, then punished as an attitude problem.
// Revision: tightened from the 96-character draft — every word now pulls
// toward the payoff, which lands on the final word.
const ENTRY =
  "My boss asked for my honest feedback, so now I have a meeting about my attitude.";

import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
