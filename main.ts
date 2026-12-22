import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A dating profile written by the one appliance that has seen the evidence.
const OPENER = "Looking for someone to share his three mustards, one heroic egg, and the mystery container from March; ";
const PUNCH = "as his fridge, I warn you: he's not low-maintenance, he's long-term storage.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 200) throw new Error(`length ${text.length} outside 1-200`);
  if (text.includes("\n")) throw new Error("must be exactly one line");
  if (!text.includes("fridge")) throw new Error("the fridge must hold its voice");
}

const entry = OPENER + PUNCH;
validate(entry);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
