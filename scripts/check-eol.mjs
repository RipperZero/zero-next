import fs from "node:fs";

import { getTrackedTextFiles } from "./utils/git-files.mjs";

/**
 * Converts tracked text files from CRLF to LF.
 */

const files = getTrackedTextFiles();

const crlfFiles = [];

for (const file of files) {
  const buffer = fs.readFileSync(file);

  for (let i = 0; i < buffer.length - 1; i++) {
    if (buffer[i] === 13 && buffer[i + 1] === 10) {
      crlfFiles.push(file);
      break;
    }
  }
}

console.log(`Scanned ${files.length} tracked text file(s).\n`);

if (crlfFiles.length === 0) {
  console.log("✅ All tracked text files already use LF.");
} else {
  console.log(`❌ Found ${crlfFiles.length} file(s):\n`);

  crlfFiles.forEach((f) => console.log(f));
}
