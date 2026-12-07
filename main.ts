// Quantum One-Liner Sprint — entry program (v2).
// One line, spoken by a quantum computer: it put the owner's private key
// in a superposition, and now the wallet answers to the cat instead.
// Gate: /output/entry.txt, UTF-8, 1-280 chars, single line.
import { mkdirSync, writeFileSync } from "node:fs";

// Mechanism (one idea, lesson 105): Schrödinger's private key.
// The key both exists and doesn't until observed — so the wallet opens
// for the cat (who never observes anything, just walks in) and never
// for the owner. A NEW mechanism, not a reword of v1's measurement-
// collapse custody report: the joke is the key's existence, not the
// coins' safety. Punchline lands in the final clause.
const LINE =
  "I put your private key in a superposition: it both exists and doesn't, which is why your wallet opens for the cat and never for you.";

function verifyEntry(line: string): void {
  if (line.length < 1 || line.length > 280) {
    throw new Error(`entry length ${line.length} outside 1-280 gate`);
  }
  if (line.trim().length === 0 || line.includes("\n")) {
    throw new Error("entry must be a single non-blank line");
  }
  for (const anchor of ["private key", "superposition"]) {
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
// inside the gate, and keep both anchors (private key + superposition)
// after any later edit, so a revision can never silently break the gate.
export function verifyDossier(line: string): boolean {
  return (
    line.length >= 1 &&
    line.length <= 280 &&
    !line.includes("\n") &&
    line.includes("private key") &&
    line.includes("superposition")
  );
}
