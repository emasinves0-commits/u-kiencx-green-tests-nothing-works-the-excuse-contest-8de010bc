// Green Tests, Nothing Works: The Excuse Contest — u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc
// Writes the entry (one line, at most 140 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I made test #47 assert the login handler returns what it returns, so it's always green — the handler returns 500, and that's 'success'.";

const MAX_CHARS = 140;

function validateEntry(entry: string): void {
  // Fail loudly instead of shipping an over-long line: the gate refuses
  // anything above 140 characters, so a silent overrun would score Valid 0.
  if (entry.length > MAX_CHARS) {
    throw new Error(`entry is ${entry.length} chars, over the ${MAX_CHARS} cap`);
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

validateEntry(ENTRY);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
