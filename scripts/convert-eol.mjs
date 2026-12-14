import { readFileSync, writeFileSync } from "node:fs";
import process from "node:process";

import { getTrackedTextFiles } from "./utils/git-files.mjs";

const dryRun = process.argv.includes("--dry-run");
const files = getTrackedTextFiles();
let count = 0;

for (const file of files) {
  // Use a one-to-one byte mapping to preserve the BOM and all non-EOL bytes.
  const original = readFileSync(file, "latin1");
  if (!original.includes("\r\n")) continue;

  if (!dryRun) {
    writeFileSync(file, original.replaceAll("\r\n", "\n"), "latin1");
  }
  console.log(`${dryRun ? "[Would convert]" : "[Converted]"} ${file}`);
  count++;
}

console.log(`Scanned ${files.length} tracked text file(s).`);
console.log(
  `${dryRun ? "Would convert" : "Converted"} ${count} file(s) from CRLF to LF.`,
);
