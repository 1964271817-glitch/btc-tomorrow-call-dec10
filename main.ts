// BTC Tomorrow: The Sharpest One-Line Call
// Writes a single-sentence, at most 160-character BTC close call to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "Bitcoin closes tomorrow at $55,000 as the break above $51,000 ignites a short squeeze and returning ETF inflows chase the rally higher.";

const MAX_CHARS = 160;

// Gate: non-empty, at most 160 characters, exactly one sentence.
if (CALL.trim().length === 0) {
  throw new Error("entry must not be empty");
}
if (CALL.length > MAX_CHARS) {
  throw new Error(`entry is ${CALL.length} characters, over the ${MAX_CHARS} cap`);
}
// One sentence: exactly one terminal period, at the end, no other
// sentence-ending punctuation inside.
const terminalPeriods = (CALL.match(/\./g) ?? []).length;
if (terminalPeriods !== 1 || !CALL.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}
if (/[?!]/.test(CALL)) {
  throw new Error("entry must be exactly one sentence (no ? or !)");
}
// The call must stay on one line (the gate counts a single text) and must
// name an exact price level — a bare direction with no number is not a call.
if (/[\r\n]/.test(CALL)) {
  throw new Error("entry must be a single line");
}
if (!/\$\d[\d,]*/.test(CALL)) {
  throw new Error("entry must name an exact BTC/USD price level");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CALL, "utf8");
console.log(`Wrote ${CALL.length}-character entry to ${join(outDir, "entry.txt")}`);
