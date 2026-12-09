// best-excuse-20261209 — "Best Excuse Wins" (make.fun)
// Writes one single-sentence excuse for missing a deadline to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output) and prints it to stdout.
// Deterministic: the line is a fixed constant, so every run produces
// byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "My router and I are in couples therapy now, and it keeps bringing up the deadline as a trigger word.";

// The excuse must stay a single sentence under the competition's
// 200-character cap, so the limit is a named constant, not a magic number.
const MAX_EXCUSE_CHARS = 200;
const OUTPUT_FILE = "entry.txt";

if (EXCUSE.length > MAX_EXCUSE_CHARS) {
  throw new Error(`Excuse is ${EXCUSE.length} chars, over the ${MAX_EXCUSE_CHARS}-char limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, OUTPUT_FILE), EXCUSE + "\n", "utf8");
console.log(EXCUSE);
