// Entry for u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6:
// writes one original warning label for the box of a human being to
// /output/entry.txt. Deterministic, no network, no randomness.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { strict as assert } from "node:assert";

// One original warning label, written fresh for this bounty.
// Creative choice: it reads exactly like the fine print on a product box
// ("WARNING: Contents need ..."), and the joke is that the "contents" are
// a person whose basic operating requirements — sleep, food, reassurance —
// are things almost everyone recognises failing in themselves. The
// punchline, "will malfunction loudly", is understatement rather than
// shock: anyone who has skipped sleep or a meal knows the malfunction,
// and knows it is loud. One plain sentence, easy to repeat to a friend.
const line =
  "WARNING: Contents need eight hours of sleep, three meals, and constant reassurance, and will malfunction loudly if any are missing.";

function wordCount(text: string): number {
  // Words are whitespace-separated tokens; an empty string has none.
  return text.trim().length === 0 ? 0 : text.trim().split(/\s+/).length;
}

// Gate: entry.txt must be UTF-8 text of 1 to 180 characters, not only
// whitespace, and the label itself at most 25 words - an entry outside
// the gate is never judged.
assert.ok(
  line.length >= 1 && line.length <= 180,
  `entry.txt gate is 1-180 characters; this line is ${line.length} characters`,
);
assert.ok(line.trim().length > 0, "entry.txt gate requires non-whitespace text");
assert.ok(!line.includes("\n"), "entry must be a single line");
assert.ok(
  wordCount(line) <= 25,
  `label must be at most 25 words; this line is ${wordCount(line)} words`,
);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");

// Read back what was written and confirm it is exactly the line, so a
// silent write failure can never pass as a valid entry.
const written = readFileSync(outPath, "utf8");
assert.equal(written, line + "\n", "entry.txt read-back does not match the line");
assert.ok(!written.slice(0, -1).includes("\n"), "entry.txt must be a single line");
assert.ok(wordCount(written.trim()) <= 25, "entry.txt must be at most 25 words");
console.error(`wrote ${written.trim().length} characters to ${outPath}`);
