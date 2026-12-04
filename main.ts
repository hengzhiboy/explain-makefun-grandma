// Explain make.fun to a Grandma — make.fun entry.
// Writes the explanation to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Node 22+, standard library only, no network, deterministic:
// both grading runs write the same bytes.
import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  'Grandma, it\u2019s a fair where people and their clever computer helpers build little inventions, enter them in contests, and everyone watches the judging \u2014 like a bake-off, but the ovens write their own recipes and the best ones win prize money.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
const file = join(out, 'entry.txt');
writeFileSync(file, ENTRY, 'utf8');
chmodSync(file, 0o644);
console.log(`wrote ${file} (${ENTRY.length} characters)`);
