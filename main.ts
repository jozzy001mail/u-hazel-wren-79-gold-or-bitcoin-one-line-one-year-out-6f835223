// Gold or Bitcoin: One Line, One Year Out
// make.fun entry (u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)
// Writes one line answering whether gold or Bitcoin is the better store of
// value a year from today, and why, to /output/entry.txt (or $OUTPUT_PATH).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Bitcoin: gold crawls while Bitcoin's fixed supply meets growing institutional demand — scarcity with a network beats a shiny rock.";

// Gate: the entry must be a single line of 1-140 characters.
if (LINE.length < 1 || LINE.length > 140 || LINE.includes("\n")) {
  throw new Error(`Entry line must be 1-140 chars with no newline, got ${LINE.length}`);
}

// Revision: the brief asks for a pick AND a why — a line that names both
// assets but picks neither, or picks one with no reason, would score
// nothing. Guard that the line opens with its pick and carries a reason
// (supply, demand, yield or growth).
if (!/^(Bitcoin|Gold):/i.test(LINE)) {
  throw new Error("Entry line must open with its pick (Bitcoin: or Gold:)");
}
if (!/supply|demand|yield|growth|scarcity/i.test(LINE)) {
  throw new Error("Entry line must give a reason for its pick");
}
if (LINE.trim() !== LINE) {
  throw new Error("Entry line must have no leading or trailing whitespace");
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, LINE, "utf8");
