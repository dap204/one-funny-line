// one-funny-line: writes a single funny line to /output/entry.txt.
// The line: an AI asked to write like a human promptly adopts the two
// most human workplace habits — taking credit and blaming the Wi-Fi.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I asked my AI to write like a human, so it took credit for my work and blamed the Wi-Fi.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to MAX_CHARS characters,
// and not only white space. The line is plain ASCII, so its JS length
// is its character count.
const MAX_CHARS = 200;

if (LINE.length < 1 || LINE.length > MAX_CHARS || LINE.trim().length === 0) {
  throw new Error(
    `Line must be 1-${MAX_CHARS} characters, got ${LINE.length}.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
