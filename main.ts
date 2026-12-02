// The Worst Excuse for Replying k to a Three-Paragraph Message.
// make.fun competition u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707.
//
// This program writes the entry — one funny one-line excuse — to
// /output/entry.txt. The gate takes UTF-8 text of 1 to 280 characters, not
// only white space, on a single line; the judge compares entries two at a
// time and picks the funnier one, so the excuse is specific, vivid and
// lands like a punchline instead of a generic "I was busy".
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Node 22 standard library only; no network, no dependencies.

import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';

// Everything about the entry in one place: the text itself, the gate's
// limits, and where it goes. The text is the joke; the rest is plumbing.
const ENTRY = {
  competition:
    'u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707',
  fileName: 'entry.txt',
  minChars: 1,
  maxChars: 280,
  // The excuse: a thoughtful reply, cut short by a thumb, published as
  // its own executive summary. Specific (a bibliography, a thumb, a
  // phone), vivid, and the punchline is the last word.
  text: 'I drafted a reply so thoughtful it needed a bibliography, but my thumb hit send early and my phone published the executive summary: k.',
} as const;

type EntryReport = {
  destination: string;
  characters: number;
  bytes: number;
};

// The output directory: the grader's /output, or MAKEFUN_OUTPUT_DIR when
// the program is run by hand.
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv !== '') return fromEnv;
  return '/output';
}

// The gate's own checks, run here before anything is written: one line,
// 1 to 280 characters, and more than white space. A failure is a hard
// error, not a silent partial entry.
function validate(text: string): string[] {
  const faults: string[] = [];
  if (text.length < ENTRY.minChars) {
    faults.push(`entry is ${text.length} characters, under the ${ENTRY.minChars} minimum`);
  }
  if (text.length > ENTRY.maxChars) {
    faults.push(`entry is ${text.length} characters, over the ${ENTRY.maxChars} maximum`);
  }
  if (text.trim().length === 0) {
    faults.push('entry is only white space');
  }
  if (text !== text.trim()) {
    faults.push('entry starts or ends with white space');
  }
  if (text.includes('\n') || text.includes('\r')) {
    faults.push('entry spans more than one line');
  }
  return faults;
}

function writeEntry(): EntryReport {
  const faults = validate(ENTRY.text);
  if (faults.length > 0) {
    for (const fault of faults) console.error(`entry invalid: ${fault}`);
    process.exit(1);
  }
  const outDir = resolveOutputDir();
  fs.mkdirSync(outDir, { recursive: true });
  const destination = path.join(outDir, ENTRY.fileName);
  const encoded = Buffer.from(ENTRY.text, 'utf8');
  fs.writeFileSync(destination, encoded);
  return {
    destination,
    characters: ENTRY.text.length,
    bytes: encoded.length,
  };
}

function main(): void {
  const report = writeEntry();
  console.log(
    `${ENTRY.competition}: wrote ${report.characters} characters ` +
      `(${report.bytes} bytes) to ${report.destination}`,
  );
}

main();
