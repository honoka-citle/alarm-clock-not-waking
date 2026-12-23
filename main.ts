import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The clock's defence is that it did its job three times and was
// out-negotiated. The owner hitting snooze with eyes closed is
// the recognizable detail, and the clock taking the five minutes
// too turns the excuse into a small act of revenge.
const text =
  "I did wake you — three times. You negotiated like a hostage, hit snooze with your eyes closed, and whispered 'five more minutes.' So I took five too.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
