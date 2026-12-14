/* global process */

// Prefer the package manager's user agent. Fall back to its executable name
// when the installer does not provide a user agent.
const userAgent = process.env.npm_config_user_agent || "";
const executable = process.env.npm_execpath?.split(/[\\/]/).pop() || "";
const isPnpm = userAgent
  ? userAgent.startsWith("pnpm/")
  : /^pnpm(?:\.(?:c?js|mjs|cmd|exe))?$/i.test(executable);

if (!isPnpm) {
  console.error('Installation blocked. Run "pnpm install" in this project.');
  process.exit(1);
}
