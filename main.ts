// Quantum One-Liner Sprint — u-adzinsyariif-quantum-one-liner-sprint-fbe18676
// Writes exactly one quantum-themed joke line to /output/entry.txt.
// Deterministic: identical bytes on every run. No network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I asked my quantum computer if it loved me. It said yes and no at the same time — then collapsed into 'it's complicated' the moment I measured it.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Gate check (RULES.txt): /output/entry.txt must be UTF-8 text of 1-280
// characters, not only whitespace, exactly one line.
if (LINE.length < 1 || LINE.length > 280 || /\n/.test(LINE) || !LINE.trim()) {
  throw new Error(`entry line fails gate: ${LINE.length} chars`);
}

// Never delete /output itself (grader EPERM lesson): only ensure it exists.
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE, "utf8");
