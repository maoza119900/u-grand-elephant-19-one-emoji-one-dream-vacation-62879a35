// Writes a single emoji — Mount Fuji, the dream vacation — to entry.txt.
//
// Node 22. Reads MAKEFUN_OUTPUT_DIR (defaults to /output) and writes the
// fixed literal 🗻 (U+1F5FB MOUNT FUJI) with no trailing newline.
// No randomness, no timestamps, no network. After writing, the file is
// read back and verified byte-for-byte.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "🗻"; // U+1F5FB MOUNT FUJI
const MAX_CHARS = 8;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outputDir, "entry.txt");

// Self-checks on the fixed literal before writing anything.
// Note: ENTRY.length is 2 UTF-16 code units; count code points instead.
const codePoints = [...ENTRY];
if (codePoints.length < 1 || codePoints.length > MAX_CHARS) {
  fail(`entry must be 1-${MAX_CHARS} characters, got ${codePoints.length}`);
}
if (codePoints.length !== 1) {
  fail(`entry must be exactly one emoji, got ${codePoints.length} code points`);
}
if (ENTRY.trim().length === 0) {
  fail("entry must not be only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  fail("entry must not contain a newline");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, ENTRY, "utf8");

// Read back and verify byte-for-byte.
const written = readFileSync(entryPath, "utf8");
if (written !== ENTRY) {
  fail("read-back mismatch: entry.txt does not match the expected text");
}
const bytes = Buffer.byteLength(written, "utf8");
if (bytes !== 4) {
  fail(`expected 4 UTF-8 bytes, got ${bytes}`);
}

console.log(`wrote ${entryPath}: ${ENTRY} (1 code point, ${bytes} bytes)`);
