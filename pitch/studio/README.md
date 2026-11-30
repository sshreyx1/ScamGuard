# Demo studio: recording and editing the deck's demo clips

The clips come from the **real app and the real backend**: the web app (`web/`, Cloud mode) served by the Docker
Compose edge, so every verdict on screen is the real cluster's (detectors, aggregator, Redis, BERT).

1. **Record** (`record.mjs`): headless Chrome at iPhone size (390×844, 2×, light mode) runs a scene from `scenes.mjs`:
   scripted taps (with a soft touch indicator), typing, scrolls. Chrome streams a frame whenever the screen changes;
   frames are saved with timestamps and rebuilt at a constant 60 fps. It logs **cues**: when and where each moment
   happened (first warning sign, red alert, summary…).
2. **Edit** (`editor.html` + `edits.mjs` + `edit.mjs`): each deck clip is cut from a recording (segments, with
   speed-ups for the slow middle of a call), placed in a phone on the deck's lavender background, with a camera that
   eases in to where the cues say the action is. Rendered frame by frame to 1920×1080, 60 fps.

```powershell
docker compose up -d                       # the backend, app at http://127.0.0.1:8088/
cd pitch/studio
node record.mjs scam                       # setup | genuine | scam | family  (one at a time: capture is real time)
python -m http.server 8770 --directory ..  # in another terminal: the editor loads files over HTTP
node edit.mjs d3-spot                      # or no name for all clips -> out/clips/*.mp4 + poster .jpg
```

Preview an edit in the browser: `http://127.0.0.1:8770/studio/editor.html?clip=d3-spot` (Space plays, ←/→ step).

| Clip | From | Shows |
|---|---|---|
| `d1-setup` | setup | A family member sets the phone up: An older family member → Extra large → contact → PIN → hand over |
| `d2-genuine` | genuine | A real ICA call (passport, NRIC) stays Safe |
| `d3-spot` | scam | ICA → "China police" scam: warning signs light up, "Be careful" |
| `d4-warn` | scam | The red full-screen warning, Hang up |
| `d5-after` | scam | Call summary: what to do now, what triggered it |
| `d6-family` | family | Family view of the week, then the privacy choice (Cloud / Hybrid / On-device) |

Notes: `SG_NVENC=1` encodes on the NVIDIA GPU (needs driver 610+ for this ffmpeg build). The simulated outgoing call is a
dark screen, so the light-mode clips end on the call summary instead.
