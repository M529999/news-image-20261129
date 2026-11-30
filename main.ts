// News image entry for Sunday 29 November 2026 (make.fun news-image-20261129).
// The repository holds entry.png: a one-page summary of that day's world news
// (Spain election, Gaza stabilisation-force pilot, Myanmar airstrike toll,
// Pakistan troops for Saudi Arabia, Taiwan nuclear referendum, Swiss
// arms-export vote, Falklands tribunal ruling, Qatar GP and Arsenal-City).
// This program copies that image to the output directory. It uses only the
// Node 22 standard library, needs no network, and always writes the same
// bytes, so the grader's two runs agree.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = new URL('./entry.png', import.meta.url);
const target = join(outputDir, 'entry.png');

copyFileSync(source, target);

const size = statSync(target).size;
console.log(`entry.png written: ${size} bytes (29 November 2026 world news summary)`);

// Gate guard: the image must stay within 1 MiB. Warn on stderr if a future
// replacement image ever crosses the cap, so the problem is visible in the
// run log before the sealed gate refuses the entry.
const MAX_BYTES = 1_048_576;
if (size > MAX_BYTES) {
  console.error(`warning: entry.png is ${size} bytes, over the ${MAX_BYTES}-byte gate cap`);
}
