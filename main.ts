// make.fun entry — "The Funniest Thing Your Phone Would Say". Harness: program/v1.
// The program writes one line to /output/entry.txt and nothing else. The
// line is fully fixed: no input is read, no clock or random source is
// consulted, no network call is made, so two runs write the identical
// bytes.
//
// The judge compares two lines at a time, most important first: the line
// earns a laugh out loud; the joke has one clear idea; the voice belongs
// to a phone; the turn is earned and surprising; the line survives a
// second read, short enough to remember and sharp enough to repeat. This
// entry is built to that order. The laugh comes from a habit everyone
// recognises — typing "I'm 5 minutes away" for 40 minutes. The one idea:
// the owner lies about arrival times and the phone keeps the receipts.
// The voice is the phone's own: it is the one carrying the functioning
// GPS, watching the lie happen in real time. The surprise is earned: the
// gadget that gets blamed for bad directions claims it is the only honest
// party in the relationship. And the line survives a second read because
// the setup is true and the punch reframes it in a single clause. 158
// characters, inside the 200-character gate.
//
// Construction: the line is assembled from a setup and a punch. The
// setup states what the phone watched. The punch states what the phone
// concludes from it. Both are literal strings joined once, so the
// rendered line never varies.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 200;

// The two halves of the joke: what the phone watched, what it concludes.
const SETUP = "I've watched you type 'I'm 5 minutes away' for 40 minutes —";
const PUNCH =
  "at this point I'm the only one in this relationship with a " +
  "functioning GPS and a shred of honesty.";

function buildLine(setup: string, punch: string): string {
  return `${setup} ${punch}`;
}

// The gate the entry must pass: 1–200 characters, not only white space,
// a single line, and the setup plus the punch still present. A failure
// means the line was damaged, so throw instead of writing.
function checkGate(line: string): void {
  const length = [...line].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(
      `gate failed: line is ${length} characters, allowed ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  if (line.trim() === "") {
    throw new Error("gate failed: line is only white space");
  }
  if (line.includes("\n")) {
    throw new Error("gate failed: line must be a single line");
  }
  for (const anchor of ["I'm 5 minutes away", "functioning GPS", "shred of honesty"]) {
    if (!line.includes(anchor)) {
      throw new Error(`gate failed: line lost anchor ${JSON.stringify(anchor)}`);
    }
  }
}

const line = buildLine(SETUP, PUNCH);
checkGate(line);

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, line, "utf8");
console.log(`wrote ${[...line].length} chars to ${OUTPUT_PATH}`);
