# "The Longest Two Seconds" (opening film)

**In the deck now:** the team's 34-second film (`source/longest-two-seconds-v2.mp4`) with a new ending. After
"ScamGuard uses them." the screen blooms from black into the deck's own background and the ScamGuard logo
(`../deck/assets/logo/sglogo.js`, clear-background version) locks in, so the film hands over to slide 2 without a seam.
Re-make it: `node finish.mjs --deck` (renders `ending.html`, joins it at 28.6 s, keeps the original soundtrack).

The rest of this file describes the earlier synthesised version (`src/film.html`), kept as a fallback.

## Earlier version (30 s, synthesised)

Built from the creative brief: a phone on a dark table, a thumb slowly reaching for **Transfer** while a calm voice says
*"Read me the code the bank just sent you."*, the heartbeat climbing from 60 to 120 BPM, true silence at 0:18, one soft
tone at 0:19, ScamGuard's warning (the only red in the film) at 0:21, the thumb moving to **Hang up**, then
*"Two seconds is all you have. / ScamGuard uses them."* and the shield. No music, no real bank names, no statistics.

| File | What it is |
|---|---|
| `the-longest-two-seconds.html` | The film as one self-contained page: Play / Replay, Space, **D** shows the timestamp overlay. No network, no assets. |
| `out/the-longest-two-seconds.mp4` | The rendered video, 1920×1080, 60 fps, with sound (AAC). Use this in the deck. |
| `src/film.html` | Source. Everything on screen is `render(t)` of one master time; sound is one Web Audio graph used live and offline. |
| `audio/voice.wav` | The scammer's line (draft: the PC's built-in voice). |
| `build.mjs` / `render.mjs` | Inline the voice → the page; render the page → MP4 (frame by frame in headless Chrome + ffmpeg). |

## Re-make it

```powershell
cd pitch/film
node build.mjs                      # or: node build.mjs path\to\your-voice.wav
node render.mjs                     # about 3–4 minutes; --from 10 --to 14 renders a slice to check
```

Stills for checking a moment: open `src/film.html?render&t=19.5` through a local server.

## Production note (honest limits)

- **Simulated, not photographed**: the thumb, skin, nail, glass reflection and depth of field are drawn (SVG gradients,
  noise texture, blur). It reads as a thumb, but it is not photoreal; a real macro shot of a thumb over a phone
  (a phone on a table, a 100 mm macro lens or a phone's macro mode, the screen as the only light) would lift shots 2–5
  the most. The UI on the phone can stay exactly as it is and be composited.
- **Voice**: the draft uses Windows' built-in "David" voice, which sounds synthetic. Record a teammate saying the line
  calmly on a phone (quiet room, 20 cm away), trim it, and rebuild. The slowing, lowering and echo are applied in the
  film, so one clean take is all it needs.
- **Sound**: heartbeat, room tone and tones are synthesised (sine thumps, filtered noise). Good on headphones and a hall
  PA; a laptop speaker will lose most of the heartbeat, which is meant to be felt more than heard.
- **Typography** uses Segoe UI Light (system font on Windows). On a Mac it falls back to SF Pro.
