import { mkdirSync, writeFileSync } from "node:fs";

// The cat's one-line review: a feline verdict on its human's life choices.
// The joke is a triple trade — twenties for salary, salary for rent, rent
// for a flat the cat now owns — and the laugh lands on the final turn:
// after giving everything away, the human still thinks he is in charge.
// The comma before the turn keeps the sentence rolling so the punch lands
// on the last word, not on punctuation.
// Judge brief: cat's voice first, then comic timing, originality, economy.
// Gate: a single line, 1-199 chars, written to /output/entry.txt.
function oneLine(s: string): string {
  if (!s || s.length > 199 || s.includes("\n") || s.trim() !== s) {
    throw new Error("entry must be a single non-blank line, 1-199 chars");
  }
  return s;
}

const LINE = oneLine(
  "Two stars. He traded his twenties for a salary, the salary for rent, and the rent for a flat I now own, and he still thinks he's in charge.",
);

// The grader bind-mounts /output: never delete it, create it if missing,
// and overwrite entry.txt in place.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
