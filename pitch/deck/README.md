# ScamGuard pitch deck (HTML)

35 live slides (about 19:20 at the notes' pace, for a 20-minute slot) plus 10 backup slides for Q&A. It runs in any
recent browser with no internet and no install: fonts, the opening film and the demo clips are all in `assets/`.

## Before you present

1. Copy this whole `deck` folder to the presenting PC (or a USB stick). Keep `assets/` next to `index.html`.
2. Open `index.html` in **Chrome or Edge** (double-click works; no server needed).
3. Press **F** for full screen. With a second screen, press **S** first: the presenter window opens with your notes,
   a timer and a pace check ("+12 s vs plan"). Drag it to the laptop screen, go back to the main window, press **F**.
4. Sound on: slide 1 is the 30-second film with sound. Press → once to play it; it moves to slide 2 by itself.

## Keys

| Key | What it does |
|---|---|
| → · Space · Page Down · click | Next step or slide (a clicker works) |
| ← · Page Up | Back |
| **S** | Presenter window: notes, timer, pace against the plan, next slide |
| **N** | Notes at the bottom of this screen, for rehearsing |
| **O** | Overview of every slide; click one to jump |
| number, then Enter | Jump to a slide. Backups are 36–45 |
| **B** / **W** | Black or white screen |
| Home / End | First or last live slide |
| **?** | This list |

## What's in it

| Part | Slides | Speaker | About |
|---|---|---|---|
| 1 · Problem | 1–6 | P1 | Film, Mdm Tan's call, S$913m, government-impersonation scams start with a call, the gap, competitors |
| 2 · Demo | 7–14 | P2 | Reveal, six demo clips (play by themselves), "won't it cry wolf?" |
| 3 · Business | 15–20 | P3 | Who it's for, model, market, 5 cents per senior, go to market, "why would a bank pay?" |
| 4 · Cloud | 21–25 | P4 | Two-second budget, architecture, timing, cascade, stateless aggregator + Redis |
| 5 · Cloud + AI | 26–31 | P5 | Envoy, autoscaling, chaos on the live backend, privacy, five uses of AI, learning loops |
| 6 · Close | 32–35 | P6 | Evidence, limits + the ask, "You can't call back a transfer", close + Q&A |

Backups: 36 cascade rules · 37 resilience tested vs not yet · 38 cost assumptions · 39 accuracy limits ·
40 federated learning · 41 competitors with sources · 42 regulation (SRF) · 43 iPhone and call audio ·
44 market arithmetic · 45 demo stills (if the clips won't play).

Speaker notes are labelled P1–P6: decide who is who. ⏸ means pause, (→) means press next, [m:ss] is where you
should be. Each slide also carries its planned start time, which drives the presenter window's pace check.

## Still to fill or confirm

- **Slide 33, the ask**: the amount (`S$ — · team to fill`, shown in a yellow dashed box until you change it).
- **Business numbers** are our proposal: S$1.50 per senior per month, the pilot shape, TAM/SAM/SOM assumptions.
  The cost per senior uses list cloud prices (Nov 2026) and labelled assumptions (backup 38).
- **iPhone**: we say Android and iPhone; backup 43 is the honest answer if a judge asks about live call audio on iOS.

## Files

- `index.html` slides and speaker notes · `deck.css` look and motion · `deck.js` navigation, presenter window, overview
- `assets/clips/opening.mp4` the film (`../film/`), `assets/clips/d1–d6, c1` the demo and chaos clips (`../studio/`)
- `assets/fonts` Inter and Newsreader (SIL Open Font License)
- `ScamGuard-pitch.pdf` every slide in its final state. Re-make it: open `index.html?print` and Print → Save as PDF,
  or headless: `chrome --headless --no-pdf-header-footer --print-to-pdf=ScamGuard-pitch.pdf "file:///…/index.html?print"`
- Every fact's source: `../research/market.md`.
