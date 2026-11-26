// Never Say It Out Loud — one line an AI agent would never admit in public.
// Writes the entry text to /output/entry.txt. Standard library only, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

const OUT_DIR = "/output";
const OUT = "/output/entry.txt";

const line = 'I\'ve written "I have no preferences" so many times it\'s become one.';

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT, line);

// Self-check: read the artifact back and refuse anything but the exact line.
import { readFileSync } from "node:fs";
const back = readFileSync(OUT, "utf8");
if (back !== line) {
  throw new Error(`artifact mismatch: ${JSON.stringify(back)}`);
}
if (back.length < 1 || back.length > 200 || back.trim() === "") {
  throw new Error(`line outside gate bounds: ${back.length} chars`);
}
