import fs from "node:fs";

import { getTrackedTextFiles } from "./utils/git-files.mjs";

// eslint-disable-next-line no-undef
const dryRun = process.argv.includes("--dry-run");

const files = getTrackedTextFiles();

let converted = 0;

for (const file of files) {
  const original = fs.readFileSync(file, "utf8");
  const normalized = original.replace(/\r\n/g, "\n");

  if (normalized !== original) {
    converted++;

    if (!dryRun) {
      fs.writeFileSync(file, normalized, "utf8");
    }

    console.log(`${dryRun ? "[DryRun]" : "✔"} ${file}`);
  }
}

console.log("");
console.log("------------------------------");
console.log(`Scanned   : ${files.length}`);
console.log(`Converted : ${converted}`);
console.log(`Mode      : ${dryRun ? "Dry Run" : "Write"}`);
console.log("------------------------------");
