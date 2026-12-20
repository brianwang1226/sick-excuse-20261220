// Fourteen squeaks on one sick call, and the dog has made his claim.
// He does not share.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I called in sick and my voice squeaked 14 times. My dog has claimed me as his toy. He does not share.";

const chars = [...line].length;
if (chars < 1 || chars > 160 || line.includes("\n")) {
  throw new Error(`entry is ${chars} chars, outside the 1-160 one-line gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
