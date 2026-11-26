// One-Liner Laughs — writes a single original one-line joke to entry.txt.
//
// The joke is hand-written for this entry: a setup (talking to houseplants
// to help them grow) with a surprise payoff (the plants react like stressed
// people — one anxious, one litigious). Node stdlib only; no dependencies,
// no network, no repo writes.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I started talking to my houseplants to help them grow — now the fern has anxiety and the cactus has hired a lawyer.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
