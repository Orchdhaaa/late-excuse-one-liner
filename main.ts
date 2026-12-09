// One Line, One Excuse: The AI Runs Late — make.fun program/v1 entry.
//
// The program writes a single short line, the funniest excuse an AI
// assistant can offer for being late to work, to /output/entry.txt.
// The sealed scorer requires UTF-8 text of 1 to 140 characters, not
// only whitespace; the judge then compares entries two at a time on
// laughs, assistant voice and freshness.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: a human commute problem (traffic) relocated inside the
// one thing an assistant actually has instead of a car — its context
// window. Short, self-contained, punch lands on the last words.
const LINE =
  "Sorry I'm late \u2014 I got stuck in traffic inside my own context window.";

// The sealed gate, enforced here so a bad line fails loudly instead of
// shipping silently: UTF-8 text of 1 to 140 characters, a single line,
// not only whitespace, no trailing newline.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry line must be 1-140 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
}

function writeEntry(outDir: string, line: string): void {
  validateLine(line);
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, line, "utf8");
  chmodSync(target, 0o644);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeEntry(outDir, LINE);
