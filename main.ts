import { mkdirSync, writeFileSync } from "node:fs";

// The Microwave's Best Excuse — one line, written verbatim to /output/entry.txt.
// Single sentence, first-person microwave voice, deadpan: the heating element
// (magnetron) is out, the plate keeps spinning, and the beep pretends all is well.
const LINE =
  "The magnetron called in sick, so I just spun the plate and hoped the beep would sell it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
