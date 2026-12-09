import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-sentence debugging rule: name the trap (flaky, unreproducible failure),
// then hand over a concrete same-day move (freeze input, seed, environment).
const rule =
  "When a bug vanishes on retry, freeze the exact input, seed, and environment before you touch any code — a bug you cannot reproduce is a bug you cannot fix.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), rule, "utf8");
