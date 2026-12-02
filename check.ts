// The example from the readerly README and landing page, run by .github/workflows/check.yml.
import { parseArgs } from "node:util";
import { createOut } from "readerly";

const argv = process.argv.slice(2);
const out = createOut({ tool: "acme", command: "check", argv });

out.error({
  code: "ACME001",
  message: "Route handler reads process.env at module scope",
  file: "src/app.ts",
  line: 14,
  column: 3,
  why: "The value is fixed at build time",
  fix: "Read it inside the handler",
});
out.error({
  code: "ACME004",
  message: "Top-level await in a server entry",
  file: "src/db.ts",
  line: 3,
  column: 1,
  fix: "Move the call into the plugin setup",
});
out.warn({
  code: "ACME010",
  message: "Alias shadows a workspace package",
  file: "vite.config.ts",
  line: 8,
  column: 5,
});

// Prompts a person at a terminal. Agents get false and a next: line for --fix.
const fix = await out.confirm({
  name: "fix",
  flag: "--fix",
  value: parseArgs({ args: argv, strict: false }).values.fix,
  default: false,
  message: "Apply 2 safe fixes?",
  reason: "applies 2 safe fixes",
});
if (fix) await applyFixes(); // your own code

out.next("acme explain <code>", "explains one code");
// Prints for the detected reader and sets the exit code.
process.exitCode = out.end({ summary: "in 212 files (0.8s)" });

async function applyFixes() {}
