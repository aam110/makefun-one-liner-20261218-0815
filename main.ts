// The one reply that ends any group-chat argument.
// Writes the entry line to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The whole entry: one message, 24 words. Whoever speaks next pays in
// voice notes — and Priya is already recording hers.
const ENTRY_LINE =
  "New rule: whoever replies next sends it as a seven-minute voice note and listens to everyone else's. I'm exempt. Priya's been recording since 9:41.";

function writeEntry(outputDir: string): void {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), ENTRY_LINE + "\n", "utf8");
}

writeEntry(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
