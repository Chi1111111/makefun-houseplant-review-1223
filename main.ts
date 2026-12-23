import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry: string =
  "Annual review: watering sporadic, light promised more than delivered, two yellow leaves noted, three-week absence logged — yet I grew. Rating: needs improvement.";

const maxLength: number = 200;

if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("Entry must be exactly one line.");
}
if (entry.length > maxLength) {
  throw new Error(`Entry is ${entry.length} characters; limit is ${maxLength}.`);
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be empty.");
}
if (!entry.startsWith("Annual review:") || !entry.includes("Rating:")) {
  throw new Error("Entry must read like an appraisal, opening and rating included.");
}

const candidates: string[] = [
  process.env.MAKEFUN_OUTPUT_DIR ?? "",
  "/output",
  "./output",
].filter((value: string): boolean => value.length > 0);

let writtenTo: string | null = null;
for (const dir of candidates) {
  try {
    mkdirSync(dir, { recursive: true });
    const target: string = join(dir, "entry.txt");
    writeFileSync(target, entry + "\n", "utf8");
    writtenTo = target;
    break;
  } catch {
    // Try the next fallback location.
  }
}

if (writtenTo === null) {
  throw new Error("Could not write entry.txt to any output directory.");
}

console.log(`${entry.length} characters`);
console.log(entry);
console.log(`Wrote ${writtenTo}`);
