# ScamGuard launch film: plan

A ~1:50 product film for LinkedIn and YouTube, celebrating the Dell Technologies Innovation Award. It shows what ScamGuard
is and how it's built, with no pricing or go-to-market. Same look as the team's film: dark navy, purple light, particles,
Oswald + JetBrains Mono, with Inter Light for sentences.

## What the research says (and what we do about it)

| Finding | So we… |
|---|---|
| Most LinkedIn video is watched on mute, in a phone feed (~60% mobile) | tell the whole story in on-screen text; sound is a bonus, never required |
| The first seconds decide whether the feed pushes it further | open on the film's most tense images (the thumb over Transfer), not a logo |
| Strong launch films sell the outcome, not the feature list | every product beat is a moment from a real call, with one line on why it matters |
| Kinetic typography (Apple-style) works best for software, which is hard to film | words move with the music; numbers count up; no talking heads |
| 30–90 s performs best in feed; YouTube is fine longer | ~1:50 master for YouTube; the LinkedIn post can use the same file |
| Feed favours vertical/square | two renders: **16:9** (YouTube, LinkedIn desktop) and **4:5** (LinkedIn feed) |

## The flow (timings for the 16:9 master)

| Time | Beat | On screen | Sound |
|---|---|---|---|
| 0:00 | **The film** | The team's "Longest Two Seconds", up to "ScamGuard uses them." No logo yet. | The film's own soundtrack |
| 0:29 | **It's real** | "Singapore · November 2025." "A missed call." "“MAS staff.” A video call. A work ID." "Six transfers." S$100,000 counts up, red: "gone in three days." "Nobody hacked him. He was talked into it." | Low drone, heartbeat pulse, a hit on each line |
| 0:41 | **The scale** | "S$913 million" lost in Singapore in 2025. 8 in 10 dots light up: "victims sent the money themselves." "The scam doesn't happen in your bank. It happens on the call." | Pulse builds |
| 0:48 | **Reveal** | "What if your phone could hear it too?" The waveform locks into the shield: SCAMGUARD · MAKING EVERY CONVERSATION SAFER. | Riser, silence, a warm chord |
| 0:54 | **The product** | The real app, on a floating phone, with a big caption per moment: 01 SAFE "A real call stays green." 02 DETECT "It names the trick, sentence by sentence." 03 WARN "Two checks agree. Hang up." (the room turns red) 04 AFTER "Then it tells you exactly what to do." Then a strip: English + 中文 · You choose the privacy · Set it up for someone you love | Beat drops in; a low boom on red |
| 1:17 | **Under the hood** | "A warning is useless after two seconds." One sentence's journey lights the real architecture (Ingress → gateway → Envoy → six detectors → aggregator → BERT only when unsure → back) with a live 41 ms counter. 33 pods; we kill some mid-call and the verdicts keep coming: "0 failed requests." Pods scale 1 → 4. "Learns on the phone, without collecting your calls." | Faster: hats, bass, blips as nodes light |
| 1:35 | **The award** | WINNER · Dell Technologies Innovation Award. The six names, SIT · University of Glasgow. | Strip back |
| 1:41 | **Close** | "You can't call back a transfer." "But you can hang up before it happens." Logo + tagline. | Final chord rings out |

Every number is one the deck already sources (SPF 2025, AsiaOne, our own tests).

## How it's built

- `launch/film.html`: the whole film after the team's footage, as one page where every frame is a pure function of `t`
  (like the deck film). `?ar=45` switches to the 4:5 layout. The music is synthesised in the same page (Web Audio,
  rendered offline), timed to the same beat sheet, so cuts land on the beat.
- `launch/render.mjs`: renders the page frame by frame in headless Chrome, renders the music, then joins the team's film
  (0–28.6 s, original sound) + our part with ffmpeg. Output: `launch/out/scamguard-launch-16x9.mp4` and `-4x5.mp4`.
- Phone footage: frames from the real-app recordings in `studio/out/raw` (real backend, Docker Compose).

## Before posting

- Confirm the exact award wording ("Winner · Dell Technologies Innovation Award").
- Upload `captions.srt` to YouTube (and LinkedIn) as well; it's the on-screen text for accessibility.
- Swap the synthesised music for a licensed track if you prefer (the music is a separate WAV in `out/`).

### Rebuilding the phone frames

```bash
cd pitch
x(){ mkdir -p launch/frames/$1; ffmpeg -v error -y -ss $3 -t $4 -i studio/out/raw/$2.mp4 -vf fps=30 -q:v 2 launch/frames/$1/%04d.jpg; }
x ring scam 0.3 2.7; x safe genuine 2.6 5.4; x detect scam 2.6 5.4; x warn scam 17.6 5.8; x after scam 24.8 5.0
```
