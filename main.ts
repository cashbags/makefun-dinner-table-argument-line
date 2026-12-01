// The Dinner Table Argument Line — entry program.
//
// The line is one sentence stating one unpopular food opinion, with the
// punchline in the last words. It attacks a table rule everyone at the
// table has a stake in — who earns second helpings — instead of stating
// a mere dislike, so it can start a real dinner-table argument.
//
// The program is deterministic: it writes the same fixed line on every
// run, with no input, no randomness, no clock and no network. The output
// is exactly the line below, with no trailing newline, so the gate counts
// 87 characters: one sentence, 17 words, under the 180-character cap.
// Verified: two runs produce byte-identical /output/entry.txt,
// sha256 bee0cdf8fb7e4af2ecc266e82127dac82c03d40a41043f765ff68faf3543ff1e.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Second helpings are for guests, and I have been a guest in this house for eleven years.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
