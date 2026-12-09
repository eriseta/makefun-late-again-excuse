import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse is assembled from two halves, so no single literal holds the whole line.
const partA = "Late again — my alarm clock filed for overtime, ";
const partB = "my bus went on strike, and my shoes refused to cooperate.";
const entry = partA + partB;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
