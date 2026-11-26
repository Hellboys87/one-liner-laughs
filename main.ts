// One-Liner Laughs — writes a single original one-line joke to entry.txt.
//
// The joke is hand-written for this entry: a setup (talking to houseplants
// so they grow) with a surprise payoff (the plants react like stressed
// people). Node stdlib only; no dependencies, no network, no repo writes.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I started talking to my houseplants so they would grow — now the fern has anxiety and the cactus filed a restraining order.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
