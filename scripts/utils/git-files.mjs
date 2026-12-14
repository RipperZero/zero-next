import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";

import { EOL_IGNORE } from "./config.mjs";

/**
 * Returns all Git tracked files.
 */
function getTrackedFiles() {
  return execFileSync("git", ["ls-files", "-z"], {
    encoding: "utf8",
  })
    .split("\0")
    .filter(Boolean);
}

/**
 * Determines whether a file is treated as a text file by Git.
 */
function isTextFile(file) {
  const result = execFileSync("git", ["check-attr", "text", "--", file], {
    encoding: "utf8",
  }).trim();

  // Example outputs:
  //
  // src/App.tsx: text: auto
  // src/App.tsx: text: set
  // image.png: text: unspecified
  // xxx: text: unset

  return result.endsWith(": text: auto") || result.endsWith(": text: set");
}

/**
 * Returns all tracked text files, excluding ignored files.
 */
export function getTrackedTextFiles() {
  return getTrackedFiles().filter((file) => {
    if (EOL_IGNORE.has(file) || !existsSync(file)) {
      return false;
    }

    return isTextFile(file);
  });
}
