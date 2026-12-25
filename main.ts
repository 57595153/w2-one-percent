import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const MAX_CHARS = 159;

const LAST_LINE =
  'My screen is dimming at 1%, so plug me in—if I die tonight, so does your 7 a.m. alarm.';

function main(): void {
  const charCount = [...LAST_LINE].length;
  if (LAST_LINE.trim().length === 0 || charCount < 1 || charCount > MAX_CHARS) {
    throw new Error(`Invalid entry length: ${charCount} characters`);
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, 'entry.txt'), LAST_LINE, 'utf8');
}

main();
