// Funniest Error Message for Real Life.
// Error 404, motivation not found, Monday unopened since 2019.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const line =
  "Error 404: Motivation not found. The file 'Monday' exists, but the user has refused to open it since 2019.";

writeFileSync(outDir + '/entry.txt', line);

// Deadpan code, plausible file, punchline in the date.
