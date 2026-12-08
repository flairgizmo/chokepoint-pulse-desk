// Dump each episode's full spoken script (the `script` field, which is what
// the audio is voiced from) to a text file, one per episode.
// Usage: npx vite-node scripts/dump-podcast-scripts.mjs [n ...]
// With no args, dumps all episodes to .podcast-scripts/ep-NN.txt
import { EPISODES } from '../src/data/podcast.ts';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const wanted = process.argv.slice(2).map((n) => parseInt(n, 10));
const outDir = '.podcast-scripts';
mkdirSync(outDir, { recursive: true });
for (const ep of EPISODES) {
  if (wanted.length && !wanted.includes(ep.n)) continue;
  const file = join(outDir, `ep-${String(ep.n).padStart(2, '0')}.txt`);
  writeFileSync(file, `${ep.title}\n\n${ep.script}\n`);
  console.log(`${file}: ${ep.script.split(/\s+/).length} words`);
}
