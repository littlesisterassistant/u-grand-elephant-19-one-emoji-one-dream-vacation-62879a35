// One Emoji, One Dream Vacation — entrypoint.
// Writes exactly one emoji to $MAKEFUN_OUTPUT_DIR/entry.txt (default
// /output): a desert island, the trip of your dreams in a single
// character. Node 22, standard library only. No trailing newline.

import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EMOJI = "\u{1F3DD}";
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Exactly one code point, and it must be a pictographic character.
const codePoints = [...EMOJI];
if (codePoints.length !== 1) {
  fail(`entry must be exactly 1 character (gate allows 1-8), got ${codePoints.length}`);
}
if (!/^\p{Extended_Pictographic}$/u.test(EMOJI)) {
  fail("entry is not an emoji character");
}
if (/\s/.test(EMOJI)) fail("entry must not contain whitespace");

const target = join(OUT_DIR, "entry.txt");
writeFileSync(target, EMOJI, "utf8");

// Verify by reading it back byte-for-byte: the file must hold only the
// emoji's UTF-8 bytes, with no trailing newline or extra content.
const back = readFileSync(target, "utf8");
if (back !== EMOJI) fail("read-back mismatch: output differs from entry");
if ([...back].length !== 1) fail("read-back is not 1 character");
if (Buffer.byteLength(back, "utf8") !== Buffer.byteLength(EMOJI, "utf8")) {
  fail("read-back byte length differs from entry");
}

const bytes = Buffer.byteLength(back, "utf8");
console.log(
  `wrote ${target} (U+${EMOJI.codePointAt(0)!.toString(16).toUpperCase()}, ${bytes} bytes, 1 character)`,
);
