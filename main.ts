// Loading tip, one line (make.fun entry, team03).
// Writes the frozen entry sentence to /output/entry.txt.
import fs from "node:fs";
import path from "node:path";

const ENTRY =
  "Loading tip: the progress bar is not measuring your game \u2014 it is measuring how long you will believe a bar that reached 99% four minutes ago.";
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 200;

function resolveOutputDir(): string {
  return fs.existsSync("/output") ? "/output" : "output";
}

function validateEntry(entry: string): void {
  const chars = [...entry].length;
  if (chars < GATE_MIN_CHARS || chars > GATE_MAX_CHARS || entry.trim() === "") {
    throw new Error(`entry fails gate: ${chars} chars`);
  }
  if (/[\r\n]/.test(entry)) {
    throw new Error("entry must be a single line");
  }
}

function writeEntry(entry: string): string {
  const dir = resolveOutputDir();
  fs.mkdirSync(dir, { recursive: true });
  const target = path.join(dir, "entry.txt");
  fs.writeFileSync(target, entry, { encoding: "utf8" });
  const written = fs.readFileSync(target, "utf8");
  if (written !== entry) {
    throw new Error("read-back mismatch: entry not written cleanly");
  }
  return target;
}

function main(): void {
  validateEntry(ENTRY);
  const target = writeEntry(ENTRY);
  console.log(`entry.txt written to ${target} (${[...ENTRY].length} characters)`);
}

main();
