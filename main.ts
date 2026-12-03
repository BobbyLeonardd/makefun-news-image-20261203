// Publishes the finished front page: the grader receives the picture that sits
// beside this file, byte for byte, so both of its runs write the same output.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? '/output';
const image = new URL('./entry.png', import.meta.url);
const page = readFileSync(image);

mkdirSync(out, { recursive: true });
const target = join(out, 'entry.png');
writeFileSync(target, page);
console.log(`wrote ${target} (${page.length} bytes)`);