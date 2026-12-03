import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Late Again: Funniest One-Line Excuse: one line of at most 159
// characters, an excuse for being late to work, written to
// /output/entry.txt for the sealed gate scorer. Stdout alone scores
// Valid 0, so the file write below is the actual entry.
const MAX_CHARS = 159;

// No alarm, no traffic, no dog: the excuse is that he was early.
// Straight face, boss-plausible, and the turn lands in the last words.
// The dash after "Sorry" keeps it sounding spoken, not written.
const TEXT =
  "Sorry — I arrived twenty minutes early, waited in the car so I wouldn't look desperate, and fell asleep.";

function fail(reason: string): never {
  console.error(`FAIL: ${reason}`);
  process.exit(1);
}

const charCount = [...TEXT].length;

if (charCount < 1) fail("entry is empty");
if (charCount > MAX_CHARS) {
  fail(`entry is ${charCount} characters, over the ${MAX_CHARS} limit`);
}
if (TEXT.includes("\n") || TEXT.includes("\r")) {
  fail("entry must be a single line with no newline characters");
}
if (TEXT.trim().length === 0) fail("entry is only whitespace");
if (TEXT.startsWith(" ") || TEXT.endsWith(" ")) {
  fail("entry must not start or end with a space");
}
// One line, nothing after it to explain it: exactly one
// sentence-ending full stop, at the end.
const sentenceEnders = (TEXT.match(/[.!?]/g) ?? []).length;
if (sentenceEnders !== 1 || !TEXT.endsWith(".")) {
  fail("entry must be exactly one sentence ending in a full stop");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");

console.log(TEXT);
console.log(
  `OK: ${charCount}/${MAX_CHARS} characters, written to ${join(outDir, "entry.txt")}`,
);
