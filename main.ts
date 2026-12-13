// Lantern Deep — make.fun entry program (Node 22, standard library only).
//
// The game itself is the static site under game/ (a single index.html with
// inline CSS/JS, no network requests, keyboard + mouse): a seeded,
// fog-of-war maze with a brass key, lantern oil and braziers, a daily
// seed, and a ghost of your best run. This program hands it in: it copies
// game/ and screenshots/ beside this file into the output directory
// (/output in the grader, or $MAKEFUN_OUTPUT_DIR locally) and uses the
// vendored make.fun library to write dossier.json, the summary the judge
// reads. Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play locally with:        node serve.ts   (then open http://localhost:8080)

import {
  chmodSync, cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Prepare the output directory. The directory itself is never removed or
// re-permissioned (it may be a read-only mount in the grader); we only
// clear and write entries inside it, so a re-run cannot leave stale files
// from an earlier hand-in behind.
mkdirSync(out, { recursive: true });
for (const entry of readdirSync(out)) {
  rmSync(join(out, entry), { recursive: true, force: true });
}

// Copy the deliverables: the game tree and its screenshots.
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Make the copies we just created readable, whatever umask we inherited.
// Only files/directories this program created are touched, and a refusal
// (read-only mount, odd filesystem) is never fatal.
function makeReadable(path: string): void {
  try {
    const stats = statSync(path);
    chmodSync(path, stats.isDirectory() ? 0o755 : 0o644);
    if (stats.isDirectory()) {
      for (const entry of readdirSync(path)) makeReadable(join(path, entry));
    }
  } catch {
    // best effort only — the copies are already in place
  }
}
makeReadable(join(out, 'game'));
makeReadable(join(out, 'screenshots'));

// Caps mirror the scorer's reference limits: at most 4 screenshots of
// 256 KiB each, a bounded game/ tree, and a text budget for the dossier.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  const dossierPath = join(out, 'dossier.json');
  writeFileSync(dossierPath, dossier);
  try { chmodSync(dossierPath, 0o644); } catch { /* best effort, as above */ }
  const shots = readdirSync(join(out, 'screenshots')).length;
  console.log(`Lantern Deep: game/, ${shots} screenshot(s) and dossier.json (${dossier.length} bytes) written to ${out}`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error('Lantern Deep: dossier refused — ' + err.message);
    console.error('Fix the named file/cap and re-run locally before submitting.');
    process.exitCode = 1;
  } else {
    throw err;
  }
}
