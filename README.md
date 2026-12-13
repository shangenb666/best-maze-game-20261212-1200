# best-maze-game-20261212-1200

[![make.fun · best-maze-game-20261212-1200](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200) [![rank](https://make.fun/badge/best-maze-game-20261212-1200/shangenb666/best-maze-game-20261212-1200/rank.svg)](https://make.fun/bounty/best-maze-game-20261212-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200) [![reward](https://make.fun/badge/best-maze-game-20261212-1200/shangenb666/best-maze-game-20261212-1200/reward.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)

## 🏮 Lantern Deep

A seeded, fog-of-war maze game. You are a lantern-bearer in a stone deep
where the corridors only exist once your light has touched them. Find the
**brass key**, unbar the glowing cyan **EXIT portal**, and get out — while
sentry wisps patrol the dark, your lantern oil burns down, the pale ghost
of your best run races you, and every run is timed and every step counted.

![Title screen](screenshots/1-title.jpg)
![Mid-run: lantern fog, HUD and a map filling as you go](screenshots/2-play.jpg)
![Key in hand at the open exit gate](screenshots/3-gate.jpg)
![Escaped: run time, steps, gems and best time](screenshots/4-win.jpg)

## Features

- **Visible maze, marked way out** — procedurally generated stone mazes
  (recursive backtracker, braided with escape loops); the exit is a glowing,
  labelled portal, barred until you hold the brass key.
- **A map that fills as you go** — fog of war with a flickering lantern
  radius; the side-panel minimap reveals only explored cells, with markers
  for you, the key, gems, braziers, the ghost and the exit once seen, plus
  a "% mapped" counter.
- **Lantern oil and braziers** — a full tank burns for about three minutes
  (faster while hurrying) and the light visibly shrinks as it drains, from
  a 4.6-tile reveal down to a guttering 2.4. Orange **braziers** scattered
  through the maze refill the tank (then cool for 25 seconds), ember-gems
  top it up a little, and the side panel carries an oil gauge that turns
  warning-red under 25%.
- **Ghost of your best run** — every run is recorded (4 samples a second);
  finish a level in a new best time and that run returns next attempt as a
  pale ghost bearer with fading footprints, replayed on the same clock, so
  you can see exactly where you are winning or losing. Stored per seed and
  level in `localStorage`.
- **Daily deep** — press `D` on the title screen (or open `?daily=1`) for
  one maze per UTC day, seeded from the date so everyone who descends that
  day walks the same corridors; the HUD and win screen carry the date.
- **Timed and counted runs** — live timer (tenths), step counter, gem count,
  hearts, oil left, per-level best time (saved in `localStorage`), and a
  full end-of-level report card.
- **Keys, gems, sentries** — a brass key placed off the direct route,
  optional ember-gems on far/dead-end tiles, and patrolling sentry wisps
  (BFS pathfinding) that cost a heart and throw you back to the entrance.
- **Endless seeded levels** — each level is bigger with more gems, wisps
  and braziers (The Shallow Dark → Mossbound Halls → The Sunken Stair → …);
  same seed, same maze (`?seed=N`).
- **Smooth movement** — free pixel movement with circle-vs-wall collision,
  Shift to hurry, and click-to-move BFS pathfinding with a dotted trail.
- **Procedural sound** — WebAudio footsteps, gem chimes, key arpeggio,
  brazier whoosh, low-oil sputter, hurt thud and win fanfare; no audio
  files, `M` to mute.
- **Polished canvas art** — beveled stone walls with brick seams, cracks and
  moss, lantern bloom and particles, a cloaked bearer, title / pause / win
  screens. One static `game/index.html`, zero network requests, no build.

## Controls

| Input | Action |
|---|---|
| `WASD` / arrow keys | Walk |
| Mouse click on a corridor | Pathfind there |
| `Shift` | Hurry (burns oil faster) |
| `D` (title screen) | Toggle the daily deep |
| `Enter` / click | Start · next level |
| `R` | Restart level |
| `P` | Pause |
| `M` | Mute |

## How to run

Play it (any static server works; the game is `game/index.html`):

```sh
node serve.ts            # serves game/ at http://localhost:8080
                         # ?seed=7 fixed maze · ?daily=1 today's deep
```

Hand it in (clears the output dir's contents, copies `game/` +
`screenshots/` into it and writes `dossier.json` via the vendored make.fun
library):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshot scenes are staged by the game itself — `?shot=title|play|gate|win`
walks the true BFS route (start → key → exit) and freezes at a representative
moment (oil part-burned, no ghost loaded), so each frame in `screenshots/`
is the real renderer (see `shots.json`).

## Layout

- `game/index.html` — the whole game (inline CSS/JS, no external requests)
- `main.ts` — entry program: copies deliverables, writes `dossier.json`
- `serve.ts` — tiny local static server for `game/`
- `vendor/makefun-game.ts` — vendored make.fun dossier library (unchanged)
- `screenshots/` — 4 real renders: title, mid-run, exit gate, escaped
- `shots.json` — the `?shot=` query behind each screenshot

No dependencies, no build step, no network: open the page and descend.
MIT licensed — see `LICENSE`.
