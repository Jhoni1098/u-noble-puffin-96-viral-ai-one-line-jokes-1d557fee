// Viral AI One-Line Jokes — entry program (Node 22).
// Writes a single original one-line joke to /output/entry.txt,
// after checking it against the competition's own gate:
// one line, 1 to 280 characters, not only white space.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "I asked my AI to roast me, and it just read my search history out loud.";

function validate(text: string): void {
  if (text.trim().length === 0) throw new Error("joke must not be blank");
  if (text.includes("\n")) throw new Error("joke must be a single line");
  if (text.length > 280) {
    throw new Error(`joke is ${text.length} chars, over the 280 limit`);
  }
}

validate(JOKE);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE + "\n", "utf8");
console.log(`Wrote ${JOKE.length} characters to /output/entry.txt`);
