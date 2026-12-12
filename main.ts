// Entry for make.fun bounty u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b.
// Approach: one self-contained line/text, written verbatim to entry.txt;
// no external references, deterministic output (106 chars, max 200).
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', "Error 404: Motivation not found. The file 'Monday' exists, but the user has refused to open it since 2019.");

// Final text (106 characters) is the entry itself; wording kept
// tight so the joke/point lands in a single read.
