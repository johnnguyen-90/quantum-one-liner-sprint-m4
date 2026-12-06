// Quantum One-Liner Sprint — entry program.
// One line, spoken by a quantum computer: it ran the numbers on your
// Bitcoin and the measurement collapsed the superposition the wrong way.
// Gate: /output/entry.txt, UTF-8, 1-280 chars, single line.
import { mkdirSync, writeFileSync } from "node:fs";

// Mechanism (one idea, lesson 105): superposition as a custody report.
// Before measurement the coins are safe AND stolen; the act of measuring
// collapses the wave function onto the bad outcome. The punchline lands
// in the final clause ("now it's just stolen"), first-person quantum
// voice, curious about its own strangeness rather than lecturing.
const LINE =
  "I ran the numbers: your Bitcoin is both safe and stolen — then I measured it, and now it's just stolen.";

function verifyEntry(line: string): void {
  if (line.length < 1 || line.length > 280) {
    throw new Error(`entry length ${line.length} outside 1-280 gate`);
  }
  if (line.trim().length === 0 || line.includes("\n")) {
    throw new Error("entry must be a single non-blank line");
  }
  for (const anchor of ["Bitcoin", "measured"]) {
    if (!line.includes(anchor)) {
      throw new Error(`entry missing anchor ${anchor}`);
    }
  }
}

verifyEntry(LINE);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);

// verifyDossier: post-build self-check — the entry must stay one line,
// inside the gate, and keep both anchors (Bitcoin + measured) after any
// later edit, so a revision can never silently break the gate.
export function verifyDossier(line: string): boolean {
  return (
    line.length >= 1 &&
    line.length <= 280 &&
    !line.includes("\n") &&
    line.includes("Bitcoin") &&
    line.includes("measured")
  );
}
