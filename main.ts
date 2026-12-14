// Entry for make.fun's "Name a Tiny Holiday for Today" bounty.
// The whole deliverable is one invented holiday: a name, then a small
// celebration anyone could actually do before the day is over.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HOLIDAY =
  "Leftovers' Birthday: stick a candle in last night's rice, sing to it softly, and eat it like tonight was the plan all along.";

// The sealed gate accepts 1 to 140 characters of UTF-8 text.
const MAX_CHARS = 140;

function checkLine(line: string): void {
  // Count code points, not UTF-16 units, so the guard matches how a
  // character gate reads the file even if the text gains an emoji.
  const chars = [...line].length;
  if (line.trim().length === 0) {
    throw new Error("holiday line must not be blank");
  }
  if (chars > MAX_CHARS) {
    throw new Error(`holiday line is ${chars} chars, gate is ${MAX_CHARS}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("holiday must stay on a single line");
  }
  if (line !== line.trim()) {
    throw new Error("no leading or trailing whitespace in the entry");
  }
  // Judge's brief: a name plus a way to celebrate, or it loses to any
  // entry that has both. The colon is where name hands over to ritual,
  // so both sides of it must carry real words.
  const [name, ...rest] = line.split(":");
  const celebration = rest.join(":").trim();
  if (!name || name.trim().split(/\s+/).length > 4) {
    throw new Error("holiday name must be short and memorable");
  }
  if (celebration.split(/\s+/).length < 5) {
    throw new Error("celebration must name something doable today");
  }
}

checkLine(HOLIDAY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), HOLIDAY, "utf8");
