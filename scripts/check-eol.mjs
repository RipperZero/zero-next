import { readFileSync } from "node:fs";

import { getTrackedTextFiles } from "./utils/git-files.mjs";

const files = getTrackedTextFiles();
const matches = files.filter((file) => readFileSync(file).includes("\r\n"));

console.log(`Scanned ${files.length} tracked text file(s).`);
if (matches.length === 0) {
  console.log("No CRLF line endings found.");
} else {
  console.log(`Found CRLF line endings in ${matches.length} file(s):`);
  for (const file of matches) console.log(file);
}
