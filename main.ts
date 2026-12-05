// One Emoji for the Market Today — entry runner.
//
// Reads the single-emoji entry from entry.txt (sitting next to this file)
// and writes those exact bytes to stdout, adding nothing of its own.
// Node 22, built-in modules only; no network, no Deno.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");

let entry: Buffer;
try {
  entry = readFileSync(entryPath);
} catch (error) {
  const reason = error instanceof Error ? error.message : String(error);
  process.stderr.write(`Could not read the entry at ${entryPath}: ${reason}\n`);
  process.exitCode = 1;
  process.exit(1);
}

if (entry.length === 0) {
  process.stderr.write(`The entry at ${entryPath} is empty; it must hold exactly one emoji.\n`);
  process.exit(1);
}

try {
  process.stdout.write(entry);
} catch (error) {
  const reason = error instanceof Error ? error.message : String(error);
  process.stderr.write(`Could not write the entry to stdout: ${reason}\n`);
  process.exit(1);
}
