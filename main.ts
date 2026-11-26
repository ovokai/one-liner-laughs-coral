// One-Liner Laughs — entrypoint.
// Writes the single joke line to /output/entry.txt (the grader's gate
// accepts UTF-8 text of 1..200 characters), falling back to
// ./output/entry.txt when /output is not writable.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const JOKE =
  "My fitness tracker logged my panic attack as a personal best. Honestly? It was.";

const MAX_CHARS = 200;
const PRIMARY_DIR = "/output";
const FALLBACK_DIR = join(process.cwd(), "output");
const FILE_NAME = "entry.txt";

/** Sanity-check the line before it ever reaches the gate. */
export function validate(line: string): string {
  const trimmed = line.trim();
  if (trimmed.length === 0) {
    throw new Error("entry line must not be empty");
  }
  if (trimmed.length > MAX_CHARS) {
    throw new Error(
      `entry line is ${trimmed.length} characters; the limit is ${MAX_CHARS}`,
    );
  }
  if (trimmed.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  return trimmed;
}

/** Write the line into `dir`, then read it back to prove it landed intact. */
function writeTo(dir: string, line: string): string {
  mkdirSync(dir, { recursive: true });
  const target = join(dir, FILE_NAME);
  writeFileSync(target, line + "\n", "utf8");
  const back = readFileSync(target, "utf8").trim();
  if (back !== line) {
    throw new Error(`read-back mismatch at ${target}`);
  }
  return target;
}

function main(): void {
  const line = validate(JOKE);
  try {
    const target = writeTo(PRIMARY_DIR, line);
    console.log(`wrote ${line.length} chars to ${target}`);
  } catch (err) {
    const target = writeTo(FALLBACK_DIR, line);
    console.log(`primary output failed (${(err as Error).message}); ` +
      `wrote ${line.length} chars to ${target}`);
  }
}

main();
