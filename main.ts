// The Funniest Gym Excuse — make.fun bounty entry
// Written fresh from scratch in this recorded clean-room session.
// Output: exactly one line (the locked final excuse), no trailing newline,
// into <OUTPUT_DIR>/entry.txt (OUTPUT_DIR env, absolute; fallback /output).
// Node v26 (grader harness). No non-Node runtime APIs, no relative paths.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// FINAL LOCK (parent, single, do not change one character):
// "I tapped my gym card, the turnstile flashed red, so I went home rather
//  than argue with a waist-high bouncer." — 108 chars / 108 bytes.
const FINAL: string =
  "I tapped my gym card, the turnstile flashed red, so I went home rather than argue with a waist-high bouncer.";

// Absolute paths only: resolve everything from this file's own location.
const HERE: string = dirname(fileURLToPath(import.meta.url));
void HERE;

function main(): void {
  const outDir: string = process.env.OUTPUT_DIR ?? "/output";
  const chars: number = [...FINAL].length;
  const bytes: number = Buffer.byteLength(FINAL, "utf8");
  if (chars < 1 || chars > 200) {
    throw new Error(`gate 1-200 chars violated: ${chars} chars`);
  }
  if (bytes !== chars) {
    throw new Error("entry must be pure ASCII (bytes must equal chars)");
  }
  if (FINAL.includes("\n") || FINAL.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), FINAL, "utf8");
}

main();
