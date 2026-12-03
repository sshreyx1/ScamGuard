# ScamGuard launch film (LinkedIn + YouTube)

A ~1:56 product film: the team's "Longest Two Seconds", then the real story, the product, how it's built, the award,
and the close. Plan and research notes: [PLAN.md](PLAN.md).

| File | What it is |
|---|---|
| `out/scamguard-launch-16x9.mp4` | YouTube, and LinkedIn on desktop (1920×1080) |
| `out/scamguard-launch-4x5.mp4` | LinkedIn feed (1080×1350): takes more of the screen on phones |
| `out/captions.srt` | Every on-screen line, timed. Upload it on YouTube and LinkedIn for accessibility and search |
| `out/music.wav` | The score on its own (synthesised; swap for a licensed track if you like) |
| `film.html` | Everything after the team's footage, one page; `?t=40` shows a moment, `?ar=45` the feed layout |
| `music.js` | The score, built from the film's own timeline so hits land on cuts |
| `render.mjs` | Renders frames + music and joins the team's film (`../film/source`) |

Re-make it (Chrome, ffmpeg, Node 22+; internet for Google Fonts):

```powershell
cd pitch/launch
node render.mjs              # 16:9, ~8 min
node render.mjs --ar 45      # 4:5
node render.mjs --stills 9,43.8,60   # quick look at moments (seconds into film.html, i.e. after the team's film)
```

The phone footage comes from `launch/frames/` (frames cut from `studio/out/raw/*.mp4`, the real app on the real
backend). To rebuild them, see the ffmpeg lines in PLAN.md's "How it's built".
