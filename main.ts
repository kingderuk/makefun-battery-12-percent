// make.fun entry: phone battery excuse for dying at 12 percent, first-person voice (100 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE: string =
  "I'm at 12% because you used me as a flashlight, a GPS, and a therapist — pick one job or plug me in.";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY_LINE, "utf8");
