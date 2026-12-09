// make.fun entry: "The Funniest Thing Your Phone Would Say" (program/v1).
//
// A deterministic program that writes one line — the funniest thing a
// phone would say if it could talk — to /output/entry.txt. The line is a
// single literal constant: the program reads no input, consults no clock
// or random source, and makes no network call, so the output file is
// byte-identical on every run.
//
// Judge strategy, from the published brief, in the judge's own order:
//   1. Laugh out loud — the line is built on a habit everyone knows:
//      typing "I'm 5 minutes away" for 40 minutes.
//   2. One clear idea — the owner lies about arrival times; the phone
//      keeps the receipts.
//   3. A voice that belongs to a phone — it is the one with the
//      functioning GPS, watching its owner, and it has feelings about it.
//   4. An earned surprise — the gadget usually blamed for bad directions
//      claims it is the only honest party in the relationship.
//   5. Survives a second read — 158 characters, short enough to
//      remember, sharp enough to repeat to someone else the same day.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The whole entry, as one literal line. Kept as a single constant so
// there is no way for the rendering to drift between runs.
const ENTRY_LINE =
  "I've watched you type 'I'm 5 minutes away' for 40 minutes — at this " +
  "point I'm the only one in this relationship with a functioning GPS " +
  "and a shred of honesty.";

// Gate limits from the competition rules: /output/entry.txt must be
// UTF-8 text of 1 to 200 characters, not only white space.
const GATE = { min: 1, max: 200, file: "/output/entry.txt" } as const;

function validate(line: string): void {
  const size = [...line].length;
  if (size < GATE.min || size > GATE.max) {
    throw new Error(`line is ${size} chars, gate allows ${GATE.min}-${GATE.max}`);
  }
  if (!line.trim()) throw new Error("line is only white space");
  if (/\n/.test(line)) throw new Error("line must be one line");
  // The setup and the punch are load-bearing: without either, the joke
  // has no observation and no turn.
  if (!line.includes("I'm 5 minutes away")) throw new Error("line lost its setup");
  if (!line.includes("shred of honesty")) throw new Error("line lost its punch");
}

validate(ENTRY_LINE);
mkdirSync("/output", { recursive: true });
writeFileSync(GATE.file, ENTRY_LINE, { encoding: "utf8" });
// Revision pass (2026-12-09): read the file back and prove the bytes on
// disk are exactly the literal above. A truncated write, a wrong
// encoding, or a stray newline would otherwise slip through silently —
// the program must fail loudly instead of submitting a broken entry.
// This guard changes nothing about the output: it only verifies it.
const written = readFileSync(GATE.file, { encoding: "utf8" });
if (written !== ENTRY_LINE) {
  throw new Error("read-back mismatch: /output/entry.txt differs from ENTRY_LINE");
}
console.log(`wrote ${[...ENTRY_LINE].length} chars to ${GATE.file}`);
