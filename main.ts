import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = "Day seven. I've stopped wilting for attention and started drafting my will - the fern gets the good light, you get the guilt.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || process.env.ENTRY_OUT || '/output';

function writeEntry(dir: string): string {
  mkdirSync(dir, { recursive: true });
  const target = join(dir, 'entry.txt');
  writeFileSync(target, entry + '\n', { encoding: 'utf8', mode: 0o644 });
  return target;
}

const written = writeEntry(outDir);
const readBack = readFileSync(written, 'utf8');
if (readBack !== entry + '\n') {
  throw new Error('entry read-back mismatch');
}
if (entry.trim().length === 0) {
  throw new Error('entry must not be blank');
}
function validatePlant(text: string): void {
  if (text.length > 160) throw new Error('houseplant line over 160 gate');
  if (!text.startsWith('Day seven.')) throw new Error('week without water missing');
  if (!text.includes('drafting my will')) throw new Error('will mechanism missing');
  if (!text.endsWith('the guilt.')) throw new Error('closer must land on guilt');
}
function describePlant(text: string): string {
  return 'sentences=' + text.split('. ').length + ', fern=' + text.includes('fern gets');
}
console.log('plant check: ' + describePlant(entry));
validatePlant(entry);
console.log('wrote ' + written + ' (' + entry.length + ' chars, gate 160)');
