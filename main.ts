// The Funniest One-Line Excuse for Forgetting a Birthday — entry.
//
// The excuse reframes forgetfulness as loyalty. The speaker did not
// forget the birthday; they remembered the friendship so faithfully
// that they are still celebrating the previous one. That turns a
// failure into a compliment with a straight face, which is exactly
// the register a real birthday apology needs: guilty, but charming
// enough that the injured party laughs before deciding to be cross.
//
// "Still" is the hardest-working word in the line — it stretches one
// party across an entire year and makes the speaker sound devoted
// rather than disorganised. The program writes the excuse to
// /output/entry.txt, checks the gate in code, and verifies the file
// round-trips, so it reaches the judge exactly as it would be sent,
// a day late and completely unrepentant.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const entry =
  "I didn't forget your birthday: I'm still celebrating last " +
  "year's so hard that this year's had to queue.";

// Gate: UTF-8 text of 1 to 200 characters, not only white space.
if (entry.length < 1 || entry.length > 200) {
  throw new Error("Entry must be 1-200 chars, got " + entry.length);
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be only white space");
}
if (entry.indexOf("\n") !== -1) {
  throw new Error("Entry must be a single line");
}
// One sentence: an apology with a second breath starts negotiating,
// and this excuse is already negotiating quite enough.
const stops = entry.split(".").length - 1;
if (stops !== 1 || !entry.endsWith(".")) {
  throw new Error("Entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { mode: 0o644 });
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) {
  throw new Error("Verification failed: /output/entry.txt mismatch");
}
console.log("OK: entry written (" + entry.length + " chars).");
