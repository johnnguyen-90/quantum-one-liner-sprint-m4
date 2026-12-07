// Quantum One-Liner Sprint — entry program (v3).
// One line, spoken by a quantum computer: error correction means a
// thousand physical qubits stand behind a single logical one, and the
// machine is still counted as one employee on the books.
// Gate: /output/entry.txt, UTF-8, 1-280 chars, single line.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Mechanism (one idea, lesson 105): quantum error-correction overhead.
// v1 was a measurement-collapse custody report (r1 481,191); v2 was
// Schrödinger's private key (r3 408,058 and falling). v3 is a NEW
// mechanism, neither of those: the absurd overhead of making one
// logical qubit out of a thousand physical ones, told by the machine
// itself as a workplace grievance. The number is real physics, the
// punchline ("HR still counts me as a single employee") lands in the
// final clause, and nothing in the line explains the physics — it
// just complains about it. No superposition, no cat, no measurement.
const LINE =
  "It takes 1,000 of me to make one logical qubit, and HR still counts me as a single employee.";

function verifyEntry(line: string): void {
  if (line.length < 1 || line.length > 280) {
    throw new Error(`entry length ${line.length} outside 1-280 gate`);
  }
  if (line.trim().length === 0 || line.includes("\n")) {
    throw new Error("entry must be a single non-blank line");
  }
  for (const anchor of ["qubit", "1,000"]) {
    if (!line.includes(anchor)) {
      throw new Error(`entry missing anchor ${anchor}`);
    }
  }
}

verifyEntry(LINE);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt differs from LINE");
}
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);

// verifyDossier: post-build self-check — the entry must stay one line,
// inside the gate, and keep both anchors (qubit + the 1,000 count)
// after any later edit, so a revision can never silently break the gate.
export function verifyDossier(line: string): boolean {
  return (
    line.length >= 1 &&
    line.length <= 280 &&
    !line.includes("\n") &&
    line.includes("qubit") &&
    line.includes("1,000")
  );
}
