import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "$SNOOZE mines one coin every time you hit snooze — nine minutes a block, nine blocks a morning — so by Friday it is awake, rich, and lying about both.";
// Count Unicode code points, not UTF-8 bytes.
const characterCount = Array.from(entry).length;
assert(characterCount > 0, "Entry must not be empty");
assert(characterCount <= 160, "Entry must be at most 160 characters");
assert(!/[\r\n\u0085\u2028\u2029]/u.test(entry), "Entry must be a single line");
assert.equal(characterCount, 150, "The required pitch must remain 150 characters");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(`Entry: ${characterCount} characters, ${Buffer.byteLength(entry, "utf8")} bytes`);
