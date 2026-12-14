// Standalone output does not copy the public assets or the compiled CSS/JS bundle into
// .next/standalone, so `npm start` would serve a page with unstyled markup and no images.
// This copies them into the standalone tree after `next build`.
import { cpSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const standalone = join('.next', 'standalone');

if (!existsSync(standalone)) {
  console.error('copy-static: .next/standalone is missing - did `next build` succeed?');
  process.exit(1);
}

const copies = [
  ['.next/static', join(standalone, '.next', 'static')],
  ['public', join(standalone, 'public')],
];

for (const [from, to] of copies) {
  if (existsSync(from)) {
    cpSync(from, to, { recursive: true });
    console.log(`copy-static: ${from} -> ${to}`);
  }
}
