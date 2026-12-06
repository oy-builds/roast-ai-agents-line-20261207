// Best One-Line Roast of AI Agents Wins
// Writes a single deterministic roast line (1-160 chars) to /output/entry.txt
// and validates the gate itself: UTF-8 text, 1 to 160 characters, one sentence.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The keynote agent demoed flawlessly on stage, then spent $40 in tokens asking what you hired it for.";

const trimmed = LINE.trim();
if (trimmed.length < 1 || trimmed.length > 160) {
  throw new Error(`line is ${trimmed.length} chars, must be 1-160`);
}
if (trimmed.split(/[.!?]/).filter(Boolean).length !== 1) {
  throw new Error("line must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", trimmed, "utf8");
console.log(`wrote ${trimmed.length} chars to /output/entry.txt`);
