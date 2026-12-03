# ScamGuard pitch deck (HTML)

36 live slides for an **18-minute** talk (+10 minutes Q&A), plus 12 extra slides for Q&A (hidden while presenting). It runs in any recent browser with no
internet and no install: fonts, the opening film, the demo clips and the logo are all in `assets/`.

- The spoken script for six speakers, with every click and pause: [`../SCRIPT.md`](../SCRIPT.md)
- Q&A prep with an owner per answer: [`../QA.md`](../QA.md)

## Before you present

1. Copy this whole `deck` folder to the presenting PC (or a USB stick). Keep `assets/` next to `index.html`.
2. Open `index.html` in **Chrome or Edge** (double-click works; no server needed).
3. Press **F** for full screen. With a second screen, press **S** first: the presenter window opens with your notes,
   a timer and a pace check ("+12 s vs plan"). Drag it to the laptop screen, go back to the main window, press **F**.
4. **Sound on.** Slide 1 is the 34-second film. Press → once to play it; it hands over to slide 2 by itself.

## Keys

| Key | What it does |
|---|---|
| → · Space · Page Down · click | Next step or slide (a clicker works) |
| ← · Page Up | Back |
| **S** | Presenter window: notes, timer, pace against the plan, next slide |
| **N** | Notes at the bottom of this screen, for rehearsing |
| **O** | Overview of every slide; click one to jump |
| number, then Enter | Jump to a slide. Q&A slides are 37–48 |
| **B** / **W** | Black or white screen |
| **?** | This list |

## The slides

| Part | Slides | Speaker | Time |
|---|---|---|---|
| 1 · Problem | 1 film · 2 Mr Zhang (AsiaOne case) · 3 agenda · 4 S$913m · 5 government impersonation · 6 the gap (authority, urgency, secrecy) · 7 competitors | 1 | 0:00–4:03 |
| 2 · Demo | 8 ScamGuard · 9 three states · 10–15 demo: Set up, Safe call, Scam call (Detect, Warn, Remediate), Dashboard · 16 "won't it cry wolf?" | 2 | 4:03–7:18 |
| 3 · Business | 17 free + Family plan · 18 market (families) · 19 unit economics and value · 20 rollout timeline · 21 "why install or pay?" | 3 | 7:18–10:11 |
| 4 · Cloud | 22 why two seconds (8 clicks) · 23 architecture walk (6 clicks) · 24 why these technologies · 25 cascade · 26 two aggregators | 4 | 10:11–13:12 |
| 5 · Cloud + AI | 27 Envoy before/after · 28 autoscaling · 29 chaos clip · 30 privacy (what leaves the phone, masking) · 31 AI · 32 learning loops | 5 | 13:12–16:26 |
| 6 · Close | 33 evidence · 34 moat and risks · 35 the ask · 36 close (2 clicks) | 6 | 16:26–18:00 |

Q&A slides: 37 cascade rules · 38 resilience tested vs not yet · 39 cost assumptions · 40 accuracy limits · 41 federated
learning · 42 competitors with sources · 43 iPhone and call audio · 44 rollout plan and assumptions · 45 market
arithmetic · 46 next market (Malaysia) · 47 masking example · 48 demo stills.

## Still to fill or confirm (yellow dashed boxes on the slides)

- **Q&A slide 43:** how Android call audio is captured.
- **Q&A slide 38:** what the app does when the cloud is unreachable.
- **Q&A slide 46:** Malaysia scam and regulation facts (not yet sourced).
- **The plan's assumptions** (price, one plan per household with someone 65+, 5% conversion, 30,000 families by year 3, the S$60,000 ask):
  Q&A slide 44 lists them all for the team to approve.

## Files

- `index.html` slides and notes · `deck.css` + `deck2.css` look and motion · `deck.js` navigation, presenter window,
  architecture walk, overview · `assets/logo/sglogo.js` the animated logo (clear background)
- `assets/clips/opening.mp4` the film (`../film/finish.mjs`), `d1–d6`, `c1` the demo and chaos clips (`../studio/`)
- `ScamGuard-pitch.pdf` every slide in its final state. Re-make it: open `index.html?print`, Print → Save as PDF.
