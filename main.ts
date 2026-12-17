// One bug-report subject line where the reporter is clearly at fault.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "Urgent: app stopped working the second I poured coffee into the keyboard to wake it up";

const limit = 200;
if (text.length > limit) {
  throw new Error(`text is ${text.length} characters, beyond the ${limit} allowed`);
}

const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(folder, { recursive: true });
writeFileSync(join(folder, "entry.txt"), text + "\n", "utf8");

console.log(`bug report filed: ${text.length} characters`);
