import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Sorry — my alarm and I have an agreement: it rings, I negotiate, we both lose.";

function validate(text: string): boolean {
  if (typeof text !== "string") return false;
  if (text.length < 1 || text.length > 140) return false;
  if (text.trim().length === 0) return false;
  if (/[\r\n]/.test(text)) return false;
  if (text !== text.trim()) return false;
  const sentenceEnds = (text.match(/[.!?]+/g) || []).length;
  if (sentenceEnds !== 1) return false;
  if (!/[.!?]$/.test(text)) return false;
  const lower = text.toLowerCase();
  if (!lower.startsWith("sorry")) return false;
  if (!/(alarm|late|overslept|snooze)/.test(lower)) return false;
  return true;
}

function selfTest(): void {
  const bad: string[] = [
    "",
    "   ",
    "Sorry, " + "x".repeat(150) + ".",
    "Sorry — my alarm rang.\nI negotiated.",
    "Sorry, I overslept. The alarm betrayed me.",
    "My alarm and I have an agreement.",
    "Sorry, traffic was bad again.",
    "sorry — my alarm and i have an agreement",
  ];
  for (const sample of bad) {
    if (validate(sample)) {
      throw new Error("selfTest failed: bad sample accepted: " + JSON.stringify(sample));
    }
  }
  if (!validate(ENTRY)) {
    throw new Error("selfTest failed: ENTRY rejected");
  }
}

selfTest();

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
const readBack = readFileSync(outPath, "utf8");
if (readBack !== ENTRY) {
  throw new Error("read-back mismatch");
}

// Gate check: 1-140 chars, exactly one sentence, an excuse sayable out loud.
console.log(ENTRY);
console.log(`chars=${[...ENTRY].length} bytes=${Buffer.byteLength(ENTRY, "utf8")} gate=ok`);
