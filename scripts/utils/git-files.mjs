import { execFileSync } from "node:child_process";
import { lstatSync } from "node:fs";

// Leave generated declarations and package manager lockfiles untouched.
const excluded = new Set([
  "next-env.d.ts",
  "pnpm-lock.yaml",
  "package-lock.json",
  "yarn.lock",
]);

export function getTrackedTextFiles() {
  // Git reports working tree EOLs even without a .gitattributes file.
  // NUL separators preserve spaces, tabs and non-ASCII characters in paths.
  const entries = execFileSync("git", ["ls-files", "--eol", "-z"], {
    encoding: "utf8",
  });
  const files = [];

  for (const entry of entries.split("\0")) {
    if (!entry) continue;
    const tab = entry.indexOf("\t");
    const info = entry.slice(0, tab);
    const file = entry.slice(tab + 1);

    // Skip binary files, explicit CRLF rules and Windows command scripts.
    if (
      !/\bw:(?:lf|crlf|mixed|none)\b/.test(info) ||
      /-text|eol=crlf/.test(info)
    )
      continue;
    if (excluded.has(file) || /\.(bat|cmd)$/i.test(file)) continue;
    if (!lstatSync(file, { throwIfNoEntry: false })?.isFile()) continue;

    files.push(file);
  }

  return files;
}
