// Funniest One-Line Programmer Horoscope — make.fun bounty
// u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7
//
// Writes one line — a horoscope for a programmer, under 160 characters —
// to /output/entry.txt. Standard library only; runs on Node 22+.
//
// v2 (revision): cut the throat-clearing ("the stars promise a productive
// week") and let the line open on the forecast itself, then turn the punch:
// the update is the same sentence every developer recites — but this week
// it is true. The sting lands in the last five words ("for once it will
// be true"), a self-own that needs no setup beyond the quoted standup line,
// keeps the horoscope voice (sign + second-person forecast), and stays far
// from the stock jokes (no 404, no coffee, no restart, no "works on my
// machine").

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Gemini: this week your standup update will be 'still working on the same ticket', and for once it will be true.";

const MAX_CHARS = 159;

function main(): void {
  const chars = [...LINE].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
  console.log(`wrote /output/entry.txt (${chars} characters, no trailing newline)`);
}

main();
