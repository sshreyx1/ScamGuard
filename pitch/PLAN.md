# ScamGuard pitch deck: the plan

## Revision 2 (30 Nov 2026): 20-minute pitch + 10-minute Q&A

What changed since the first draft below, and what's built:

- **Slot**: 20 min talk, then 10 min Q&A. Aim for ~18:30 spoken so there's slack. The slide list in §4 stays; add the
  slides marked ➕ below and give the demo and the chaos clip more room.
- **Opening film is now "The Longest Two Seconds"** (the creative brief): 30 s, dark and cinematic, a thumb hovering
  over Transfer while a calm voice says "Read me the code the bank just sent you", silence at 0:18, ScamGuard's
  warning at 0:21, then "Two seconds is all you have. / ScamGuard uses them." It ends on near-black; slide 2 is white,
  so the deck's first change is a slow dark-to-white fade (the sample deck does the same, dark clip into light deck).
  Built: `film/` (see `film/README.md`).
- **Demo clips are recorded from the real app against the real backend** (`docker compose up`, Cloud mode, real
  detectors and BERT), in light mode, then edited into 1920×1080 clips in the deck's lavender theme with zooms.
  Built: `studio/` (see `studio/README.md`).
- **Web app**: branch `feature/professional-redesign` carries the team's redesign (from CSC3104-CLOUD) plus a fix so
  each verdict icon appears once (the summary and in-call banners no longer repeat the badge's X / ! / ✓).
- **Market research done**: `research/market.md`, every fact sourced. Use its §8 "Use on slides" list. Key changes:
  - Hook on **government-impersonation scams**: S$242.9m lost in 2025 (+60.5%), **94% start with a call**,
    **4 in 10 victims are 65+**, average loss **S$72,229**. Seniors lose the most per victim (S$37,053; S$42,347 in H1 2026).
  - Say "80.8% of scam **cases** involved self-effected transfers" (not "victims"); "16,821 **scam** cases".
  - **Do not** say "most scams start with a call" (calls are ~10–15% of all cases) or "nobody does in-call detection"
    (Google's works in Singapore, Pixel 9+ only). Say: "the only in-call protection in Singapore today needs a Pixel 9."
  - **Shared Responsibility Framework excludes call scams and self-authorised transfers.** Sell to banks on averted
    losses, goodwill payouts, regulator expectations and trust, not liability.
  - "One tap to call 1799", not "integrated with 1799".
  - Watch: GovTech + Google DeepMind's **AntiScam Pango** (beta Nov 2026: messages only, English, Android). Partner or entrant.
- **Numbers for the business slides** (all in `research/market.md` §10, assumptions labelled):
  TAM 825k seniors × S$18/yr = **S$14.9m/yr** in Singapore; SAM (smartphone owners) **S$13.2m/yr**;
  SOM year 3 **S$1.32m ARR**. A bank protecting 10,000 seniors pays S$180k/yr = **five stopped scams a year**.
  Cloud: a 16 vCPU node is ~US$700–736/month in Singapore (AWS/GCP/Azure list) → cost per user is cents a month.
- ➕ **Chaos on the real backend** (slide 25): record the phone mid-scam-call while we stop a detector container and
  BERT (`docker compose stop impersonation_en bert`): the call keeps getting verdicts, the missing sign is reported,
  and it decides without BERT. Then the Kubernetes version (`demo/chaos.ps1`, pod deleted and replaced) if minikube is up.
- ➕ **Competitors slide** uses the research table (Pixel Scam Detection, Truecaller, StarHub ScamSafe, Singtel,
  Korea's telcos, Pango) and our honest edge: any phone, during the call, explains why, Mandarin, family set-up.

### Risks to settle before the pitch
1. **iPhone**: unconfirmed whether an iOS app can hear a live cellular call (Pango couldn't ship on iOS at all).
   Either show how ours gets the audio, or say "Android first; iPhone via speakerphone / call-screening".
2. **Name**: another open-source "ScamGuard" for Singapore seniors exists on GitHub. Check trademark and app-store names.
3. **Voice in the film** is the PC's built-in voice as a draft. Best: a teammate records the line on a phone
   (`node film/build.mjs path/to/line.wav`, then re-render).

---

Original plan (first draft), still the base for slides and design:

Status: plan only, nothing built yet. Written 30 Nov 2026 after studying three things:

- the sample deck (`inf2002-team01-2026-finalpresentation-html-2026-11-26.zip`, OpsisAI Mirror, 26 live slides + 14 backups)
- our old deck (`ScamGuard_Group15_v2.pptx`, 38 slides, black background)
- this repo: README, `docs/`, the GIFs, and the web app in `web/` (which has `?demo…` launch options we can script)

Judging criteria, and where each one is won in this deck:

| Criterion | Where it lands | Old deck's problem |
|---|---|---|
| Business viability (innovation, product-market fit) | Part 3, plus the gap matrix in Part 1 | Business slides sat *after* "Thank you" (slides 33–34). No market size, no unit economics. |
| Cloud-native design, rationale, resiliency | Part 4, the biggest section, with a chaos clip | Strong content, but a list of facts rather than a story. Every slide looked the same. |
| Presentation delivery | The whole flow: one continuous story, handovers, presenter mode | A 5-minute demo video dropped in the middle broke the flow. Black, dense, no motion. |
| Bonus: effective and creative AI adoption | Part 5, one slide plus the learning-loop animation | Also tacked on at the end (slide 35). |

---

## 1. What we copy from the sample, and what we don't

We copy the **look and the mechanics**, not the content and not the files.

What makes the sample feel so good (and what we'll rebuild):

1. **A 1920×1080 stage scaled to any screen**, letterboxed, so it looks the same on a laptop and a projector.
2. **Living background**: three soft radial glows that drift to a new spot on every slide (`data-glow="left|right|hero|calm|center"`), plus a light "glint" that sweeps across on each slide change. This is most of why it feels expensive.
3. **Slide change**: the old slide blurs and shrinks slightly while the new one un-blurs in. No hard cuts.
4. **Entrance system**: every element rises/fades/pops in with its own delay (`.a` + `--d`), and `data-step` reveals more on each click.
5. **Editorial type**: a serif headline (Newsreader) with one *italic accent phrase* in the brand colour, Inter for everything else, a small uppercase kicker top-left, a tiny source footnote at the bottom.
6. **Chrome**: section rail top-right that fills as you progress, slide number bottom-left, brand mark bottom-right.
7. **One visual metaphor carried everywhere**: theirs is "solid blue underline = you said it, dashed pink = AI guessed it". It shows up in the hook, the demo, the reveal and the close.
8. **The opening film** (18.8 s, with music): starts as a story, ends light, and the logo settles exactly where the deck's brand mark sits, so the film *becomes* the deck.
9. **The demo as 6 short loops** (each ~16 s, muted, 1080p) inside the slides, narrated live, with a step rail filling on the right. Not one long video.
10. **"But you might be thinking…" slides**: they answer the obvious objection before a judge asks it.
11. **A callback close**: "You can't edit a reflection." → "You can change what stands in front of the mirror."
12. **Presenter tooling**: `S` presenter window (notes, timer, next slide), `N` notes, `O` overview, number+Enter to jump, `B`/`W` blank, hidden backup slides reachable by number, `?print` mode for the PDF, everything offline (fonts and clips local).

What we don't do: copy their `deck.js` / `deck.css` / assets. That's another team's coursework; we write our own engine with the same features, so nothing of theirs ends up in our submission.

---

## 2. Design system: "ScamGuard Light"

White, airy, purple. No black anywhere except text.

### Colour tokens (from the app's own `web/css/app.css`)

| Token | Value | Use |
|---|---|---|
| `--paper` | `#FDFCFF` | stage background (white with the faintest lilac) |
| `--ink` | `#1B1726` | headlines, body |
| `--muted` / `--soft` / `--line` | `#4E4A5A` / `#8B8699` / `#E8E3F0` | secondary text, footnotes, rules |
| `--brand` | `#6650A4` | the app's purple: kicker, rail, italic accents |
| `--brand-deep` / `--brand-soft` | `#4F378B` / `#EADDFF` (and `#F3EDF7` for cards) | emphasis, chips, card tints |
| `--safe` / `--warn` / `--scam` | `#2B7530` / `#F9A825` / `#C62828` | the three verdicts, used *only* to mean a verdict |
| `--urgency` / `--money` / `--imp` | `#EF6C00` / `#8E24AA` / `#1E88E5` | the three warning signs (same as the app's chart lines) |
| Glows | lavender `#CDB9FF`, periwinkle `#BFD3FF`, blush `#F6C9E4` | the drifting background lights, kept very pale |

### Type

- Headlines: **Newsreader** 72 px (hook/close up to 104 px), one *italic phrase* per title in `--brand` (or `--scam` on danger slides).
- Body/UI: **Inter**. Code and terminal: **JetBrains Mono**. All three are SIL OFL; bundle the woff2 files in `assets/fonts/` so it runs offline.

### Our running metaphor (our version of their blue/pink underline)

**The caller's words get underlined as they're detected**, in the colour of the sign:
orange = rushing you (urgency), purple = money / OTP, blue = fake official (impersonation).
And **the risk bar** (green → amber → red) appears wherever we talk about a verdict.

It appears in the opening film, the hook, the reveal, the demo callouts, the cascade slide, the masking slide and the close. Same colours as the real app, so the demo looks like the deck and the deck looks like the demo.

### Logo

The current `docs/images/logo.png` is a navy shield with a phone. Redraw it as an SVG in brand purple (shield + handset, maybe a small risk-bar notch) so it's crisp at any size and can animate (draw-on, pulse).

### Chrome

- Kicker top-left (uppercase, brand purple), rail top-right with 6 sections: **Problem · Demo · Business · Cloud · AI · Close**.
- Slide number bottom-left, footnote bottom-centre, ScamGuard mark bottom-right.

---

## 3. The story (one sentence per part)

1. **Problem**: scams in Singapore are won *during the call*, and every tool today arrives after the money moves.
2. **Demo**: ScamGuard listens alongside the call and tells you, sentence by sentence, while you can still hang up.
3. **Business**: free for families, paid for by the banks and telcos who already carry the cost of scams, and it costs cents per user to run.
4. **Cloud**: to live inside a bank's app it must answer in 2 seconds and never go down, so we built it as small, stateless, autoscaled services, and we broke it on purpose to prove it.
5. **AI**: AI only where it earns its cost: tiny explainable models on every sentence, BERT only when unsure, and models that learn without collecting calls.
6. **Close**: the proof, the roadmap, the ask, and the callback: *you can't call back a transfer, but you can hang up before it happens.*

Each slide's last spoken line sets up the next one (the "bridge" lines are written into the speaker notes).

---

## 4. Slide-by-slide

Timing assumes a **~14-minute talk** (the old deck ran 15:47). If the slot is shorter, see the cut list in §8.
`(→)` = click. `P1…P6` = speaker. Each number below is a live slide; backups follow.

### Part 1 · Problem (P1, 0:00–2:15)

| # | Slide | What's on it | Motion / magic |
|---|---|---|---|
| 1 | **Opening film** (~20 s, music) | See §6. White room, a phone rings, the scammer's lines type out, words underline in sign colours, risk bar climbs to red, "Hang up." Then: "A scam is reported in Singapore every 16 minutes." Logo settles bottom-right. | Plays on →. Ends on white so slide 2 appears with no seam. |
| 2 | **Hook** · "She was on the phone for 47 minutes. *Nobody else was.*" | Three caller bubbles from the ICA → "China police" script (`scam_en_20`), each with a time stamp (0:00, 0:12, 0:41), key phrases underlining in sign colours. Step: a small card "Transferred S$… at 0:46". | Bubbles slide in like the sample's hook; underlines draw themselves. Persona is a made-up composite ("Mdm Tan, 68"), said aloud as such. |
| 3 | **The numbers** · "S$410.6 million in six months. *Most of it sent by the victims themselves.*" | Three count-up stats: S$410.6M · 16,821 cases · 80.8% self-transferred. A bar of 100 dots, 81 filled purple. | Numbers count up; dots fill on step. Footnote: SPF Mid-Year Scam and Cybercrime Brief 2026. |
| 4 | **The moment** · "Every tool today shows up *after the money moves.*" | Timeline (like the sample's "why not warn" slide): Call starts → Pressure builds → Money moves → After the call. Callouts: "Today's tools act here" (after) vs "ScamGuard warns here" (during). | NOW marker slides along the line; the "during" zone glows. Bridge: "So each sentence needs a verdict in about 2 seconds." |
| 5 | **The gap** · "Others block known numbers. *Scammers just use new ones.*" | Dot matrix (sample's ideas×needs style): ScamShield, Google Scam Detection, Truecaller-style number blocking, bank alerts, research prototypes vs ScamGuard. Columns: during the call · works on a new number · Android + iPhone · EN + 中文 · explains why · privacy choice. | ScamGuard row lights up last; others dim. Every claim footnoted (verify list, §9). |

### Part 2 · Demo (P2, 2:15–5:00)

| # | Slide | What's on it | Motion / magic |
|---|---|---|---|
| 6 | **Reveal** · ScamGuard wordmark + "Know it's a scam *while the call is still on.*" | Left: logo, wordmark, tagline. Right: the phone (CSS mockup) showing the in-call screen. Step: the three states as a legend: Safe so far · Be careful · Scam. | Logo draws on. **The phone stays in exactly this spot for slides 6–12** (a persistent element), so the demo feels like one continuous take. |
| 7 | Demo 1/6 · "Set up in a minute, *by the family.*" | Clip D1: "Who will use this phone?" → An older family member → Simple mode → family contact → PIN. | Phone video + step rail on the right (Set up · Listen · Spot · Warn · After · Family). Callouts fire from the clip's cue file. |
| 8 | Demo 2/6 · "A real ICA call *stays green.*" | Clip D2: `normal_en_20_ica_passport_collection` — same kind of words (passport, NRIC), risk stays low, "Safe so far". | Watch-for line: "Same words a scammer uses. No alarm." |
| 9 | Demo 3/6 · "It names the trick *as it happens.*" | Clip D3: `scam_en_20_ica_to_china_police` — chips light (Fake official, Rushing you, Money/OTP), "Be careful" banner. | Deck-side zoom: the phone scales up toward the chips at the cue time, then back. |
| 10 | Demo 4/6 · "Red means *hang up now.*" | Clip D4: full-screen red warning, read aloud, Hang up / Call family / 1799. | Soft red wash in the slide glow at the cue (the only red glow in the deck). |
| 11 | Demo 5/6 · "After the call: *what to do now.*" | Clip D5: summary → Report to ScamShield / 1799 / tell family → "Help ScamGuard learn" → consent → masked lines. | Callout on the masked line ("names and numbers removed on the phone"), which sets up the privacy slide later. |
| 12 | Demo 6/6 · "The family sees the week *at a glance.*" | Clip D6: weekly family summary + Learn quiz, then Settings → privacy level Cloud / Hybrid / On-device. | Ends on the privacy picker: bridge to "who is this for". |

### Part 3 · Business (P3, 5:00–7:15)

| # | Slide | What's on it | Motion / magic |
|---|---|---|---|
| 13 | **Who it's for** · "Built for the people scammers *target most.*" | Three columns: **User** older adults (Simple mode, spoken warning, one-tap help) · **Set-up** their families (1-minute setup, PIN, weekly summary) · **Distribution** banks and telcos. | The phone from the demo shrinks into the "User" column (the persistent element's last move). |
| 14 | **Business model** · "Free for families. *Paid for by the people who already pay for scams.*" | Free (families, all 3 privacy levels) · Licence (banks/telcos, per protected customer, our cloud or theirs, since it's plain Kubernetes) · Partner (government: 1799, ScamShield hand-off). | Three cards rise; money flow arrows draw from banks → ScamGuard → free app. |
| 15 | **Unit economics + market** · "Protecting one senior costs *about N cents a month.*" | Left: cost-per-user derivation (see §7) as an animated equation: 50 req/s per 16-CPU node → ~250 live calls per node → node cost → **S$ per user per month**. Right: TAM/SAM/SOM rings (Singapore 65+ → bank/telco customers → pilot bank's seniors), with sources. | Counter ticks down to the per-user cost. Rings draw from outside in. |
| 16 | **Go to market** · "One bank, *then a telco, then the region.*" | Roadmap: 1 Pilot (one bank's senior customers) → 2 Bundle (telco plan add-on) → 3 Expand (Malay, Tamil, then SEA). | Line draws, stops light up (sample's "Taking it forward" layout). |
| 17 | **But you might be thinking…** "Why would a bank pay *for something it doesn't have to do?*" | Honest answer: the Shared Responsibility Framework (Dec 2024) shows where regulation is heading (it covers phishing, not authorised transfers, so we don't claim direct liability), banks already make goodwill payouts, and scam losses hit trust. Bridge: "But to sit inside a bank's app, it has to survive a bad day." | Answer appears on step. |

### Part 4 · Cloud-native (P4 + P5, 7:15–11:15) — the biggest section

The trick here: **slides 19–22 are one big architecture diagram, and each slide is a camera move on it** (zoom into the gateway, then the cascade, then Redis…). One persistent SVG, FLIP-animated between slides. It should feel like flying through the system.

| # | Slide | What's on it | Motion / magic |
|---|---|---|---|
| 18 | **The budget** · "A warning is only useful *within 2 seconds.*" | The 7 requirements as cards (R1 2 s · R2 any phone · R3 two languages · R4 no single failure blocks a verdict · R5 each detector scales alone · R6 nothing kept without consent · R7 updates with no downtime). | Cards rise like the sample's "five needs"; these 7 get ticked off on the proof slide. |
| 19 | **Architecture** · "One sentence, *four tiers.*" | Rebuilt `architecture.gif` as live SVG in deck style: Edge · App · Data · Learning tiers. Phone → Ingress → Gateway → Envoy → 6 detectors → Aggregator ↔ Redis → BERT (dashed, "only if unsure"). | Tiers draw in one by one. Then **a glowing dot (the sentence) travels the path** with real ms labels appearing at each hop. |
| 20 | **Timing** · "We have 2,000 ms. *We use under 100.*" | Waterfall from the real gateway log: Ingress, gateway fan-out, detectors 4–19 ms in parallel, aggregator + Redis, BERT only if needed, total 42–91 ms. A 2,000 ms bar with the used sliver highlighted. Deadlines: detectors 1.4 s, aggregator 550 ms. | Camera zooms into the request path. Bars grow in time order. |
| 21 | **The cascade** · "A red alert needs *two voices* to agree." | Decision flow: Calm < 0.45 → SAFE (BERT not asked) · 0.45–0.6 → UNSURE, ask BERT · ≥ 0.6 → SCAM only if BERT agrees. BERT disagrees → UNSURE, never SAFE. BERT down → fast result decides. Step 2: the comparison chart: fast-only vs BERT-only vs cascade on F1, median latency, % sentences sent to BERT, and "BERT scaled to 0 → BERT-only gives no verdict". | Camera on Aggregator + BERT. Risk bar motif runs through the three lanes. |
| 22 | **Stateless + Redis** · "Any replica, any sentence. *No locks.*" | Two aggregator replicas racing to write one call; versioned Lua compare-and-set; clash → re-read and retry (≤ 20, jittered). Redis down → an error, never a guess (consistency over availability). | Two tokens race, one bounces and retries. Small code card with the real `SAVE_LUA` lines from `backend/aggregator/src/store.rs`. |
| 23 | **Envoy** · "A Kubernetes Service balances connections, *not requests.*" | Before: 1,533 requests to one pod, 0 to the other. After Envoy + headless Services: 1,783 vs 1,781. No app code changed. | Two bars animate from lopsided to even. A good "we found a real problem" story. |
| 24 | **Autoscaling** · "Every detector scaled out *on its own.*" | Pods-over-time chart under 40 simulated users: money-zh 1 → 4 pods at 322% CPU, back to minimum in 102 s. 50 req/s: median 419 ms, p99 1.5 s, 0 failed. | Line draws over time; pod icons appear as it scales. (Re-run `load_sim.py` with `kubectl get hpa -w` logged, to get a real time series; only the headline numbers are committed now.) |
| 25 | **Chaos** · "We broke it *on purpose.*" | Clip C1 (see §5): left, the phone mid-scam-call; right, a light-theme terminal: `chaos.ps1` deletes a detector pod, then an aggregator pod, then a model swaps v5 → v6. The phone keeps answering; a "failed requests" counter stays at 0. Step 2: the 6-experiment grid with results (0 of 1,577 · 6 of 1,628 within 3 s · sign reported missing · decided without BERT · Redis: error, back in 17.7 s · model swap mid-call: 0 failed). | **Signature moment.** The deleted pod's card cracks and greys, a new one fades in. |
| 26 | **Privacy** · "You decide *what leaves the phone.*" | Three levels (Cloud / Hybrid / On-device) with what leaves the phone. Measured: a whole Hybrid call sent one masked 3-sentence window. Step 2: the masking morph: "Officer Tan here. Your NRIC S1234567D…" → "Officer [PERSON_NAME] here. Your NRIC [NUMBER]…" → ciphertext on disk (Fernet key in a Secret, 30-day delete). | Text scrambles character by character into the masked version, then into ciphertext. |

### Part 5 · AI (P5, 11:15–12:30)

| # | Slide | What's on it | Motion / magic |
|---|---|---|---|
| 27 | **AI where it earns its cost** · "Five ways we used AI, *each with a number.*" | 1 Small explainable detectors (35% of keyword labels were wrong → humans re-checked) · 2 BERT as second opinion (56% of sentences, same F1 0.923) · 3 Federated learning (0.842 vs 0.848 central, no sentence shared) · 4 Release-gated retraining (2 of 3 new models blocked) · 5 **Creative**: an LLM wrote the Singapore scam calls we couldn't record (`tools/datagen`: GOIS scripts, hard negatives like real bank calls, Singlish/Malay/Tamil), kept out of the test set. (+ AI-assisted engineering, only if the team confirms how we used it.) | Five cards, each with a big number. |
| 28 | **Two learning loops** · "New models ship *only if they're better.*" | Rebuilt `learning-loop.gif` as live SVG: Cloud loop (purple) and Federated loop (green) around one Release check. Step: last run: money v4 published · urgency + impersonation v7 BLOCKED. | Dots circulate both loops; the release gate stamps PASS / BLOCKED. |

### Part 6 · Close (P6, 12:30–14:00)

| # | Slide | What's on it | Motion / magic |
|---|---|---|---|
| 29 | **The proof** · "Built, measured, broken on purpose. *It held up.*" | KPI wall (sample's "evidence" slide): 0.923 call-level F1 · 12 of 13 scams caught · under 100 ms per sentence · 0 failed requests when a pod dies · 3 privacy levels · Android + iPhone · EN + 中文 · 33 pods in under 4 GiB. The 7 requirement cards from slide 18 tick off. | Each KPI has its own mini-visual (dots, ring, bars), staggered. |
| 30 | **Next + the ask** · "What we need *to take it to a bank.*" | Today (built) · Next (real calls via call screening + on-device speech; multi-node, multi-zone; scheduled BERT retraining + canaries; Malay and Tamil) · **The ask**: [team to fill: amount / pilot partner / mentorship] and what it buys. | The ask card lands last and stays. |
| 31 | **Callback** · "You can't call back a transfer." | Near-empty white slide. A call-ended tone; the line fades like a dropped call. | Quiet beat (the sample's reflection slide). |
| 32 | **Close** · "But you can hang up *before it happens.*" | Wordmark, tagline, six names, then on step: Q&A + "Thank you" with a burst of green/amber/red/purple dots settling into the shield logo. | Same final-beat energy as the sample's close. |

### Backups (hidden, jump by number)

A1 full cascade rule table · A2 per-detector accuracy (held-out sets, 59–622 EN / 72 ZH sentences) · A3 BERT single sentence vs 5-sentence window · A4 resilience: tested vs not yet (node loss, Redis outage, zone outage) · A5 cost assumptions in full · A6 accuracy limits (23 scripted calls, the one false alarm: a real bank fraud team using the scam's exact words) · A7 federated details and the noise trade-off · A8 API + Redis schema · A9 Kubernetes inventory (13 images, 17 Deployments, 7 HPAs, Envoy, Ingress+TLS, CronJob+Jobs, Secret+PVC, 2 namespaces) · A10 competitor detail with sources · A11 the regulation nuance (SRF scope) · A12 who built what · B1–B3 demo stills (if clips fail) · C1 opening-film stills.

The speaker notes of slide 30 and 32 carry a "Q&A quick-jump" list, like the sample.

---

## 5. Recording the demo from the web app

Why the web app: it's the same app as iOS (`web/README.md`), it runs in a browser we can script, and it already has launch options for this (`web/js/main.js`):
`?demoReset=1 ?demoSkipSetup=1 ?demoLevel=cloud|hybrid|on_device ?demoScript=<file> ?demoDev=1&demoSpeed=2x ?demoWarning=red ?demoSummary=red ?demoTab=dashboard ?demoSettings=privacy ?demoLearn=quiz …`

### Setup

- Backend running (`docker compose up -d --build`, app at `http://127.0.0.1:8088/`) so recordings are in **Cloud** mode with real verdicts, real BERT, and the "Cloud" badge. On-device mode works with no backend, but lacks BERT, so verdicts can differ.
- Light theme forced (`prefers-color-scheme: light`), no app phone frame (the deck draws its own).
- Viewport 390×844 at device scale 2 → a portrait 780×1688 video of just the screen.

### The studio (`pitch/studio/`)

A small Node project (Playwright is already a dev dependency of `web/`):

- `scenes/*.mjs`: one file per clip, written as steps: `open(url)`, `waitForText("Be careful")`, `tap(selector)`, `pause(ms)`. Editing a clip means editing a few lines and re-running.
- **Touch indicator**: an injected soft circle that appears where we tap (it's a phone, so no arrow cursor).
- **Capture**: first choice is deterministic frame capture at 60 fps (Chrome's BeginFrame control, e.g. via `puppeteer-capture`), which gives perfectly smooth video regardless of laptop speed. Fallback: Playwright drives a 1080p Chrome window and OBS/`ffmpeg -f gdigrab` records at 60 fps. Test both on D3 first and keep whichever looks better.
- **Encode**: `ffmpeg -c:v libx264 -crf 18 -pix_fmt yuv420p -movflags +faststart -an`, plus a poster JPG at the clip's best frame.
- **Cue file**: while recording, the scene logs when things happen ("chip Fake official lit at 3.2 s", "red warning at 9.8 s") into `D3.cues.json`. The deck reads it and fires its callouts and camera zooms at exactly those times. No hand-timing, and if we re-record, the callouts stay in sync.

### Clips (each 12–16 s, muted, looping)

| Clip | URL / steps | Hero moment |
|---|---|---|
| D1 Set up | `?demoReset=1` → An older family member → Simple → family contact → PIN | "Who will use this phone?" |
| D2 Genuine call | `?demoSkipSetup=1&demoLevel=cloud&demoDev=1&demoSpeed=2x&demoScript=normal_en_20_ica_passport_collection.json` | Risk stays green through "passport" and "NRIC" |
| D3 Scam spotted | same with `scam_en_20_ica_to_china_police.json` | Fake official chip + Be careful banner |
| D4 Red warning | continue D3, or `?demoWarning=red` | Full-screen red, Hang up / Call family / 1799 |
| D5 After the call | `?demoSummary=red` → Help ScamGuard learn → consent | The masked lines |
| D6 Family + privacy | `?demoLoadSample=1&demoDashboard=weekly`, then `?demoSettings=privacy` | Weekly summary, then the 3 levels |

Check `demoDev=1` doesn't show developer UI on screen; if it does, turn the overlay off or record at 1× and trim.

### Chaos clip (C1, ~25 s, landscape 1920×1080)

Run the real thing on minikube (`demo/up.ps1`, then `demo/expose.ps1`): the web app in Cloud mode through the Ingress, a scam script playing, and in a second window `demo/chaos.ps1` + `kubectl get pods -w`.

To keep it white and crisp, we don't screen-record a black terminal. We **capture the real terminal output with timestamps** (`Start-Transcript` or `kubectl … | ForEach-Object { "$(Get-Date -f o) $_" }`) and replay it in a light-theme HTML terminal synced to the phone video. Footnote it as "Recorded run, 19 Nov / <date>; terminal output replayed from the log." Same honesty as the sample's "clips recorded on 24 Nov, commit 911e3c9".

### Fallbacks

Every clip gets a poster image, and backup slides B1–B3 show stills, in case video won't play on the lab PC.

---

## 6. The opening film (~20 s, with music)

Built as an HTML page (`pitch/studio/opening.html`), driven by one `seek(t)` function, so every frame is rendered from the timeline and the film is fully editable (change a line of text, re-render). Rendered frame by frame at 60 fps → MP4 with music.

| Time | What happens |
|---|---|
| 0–3 s | White. A thin-line phone gently buzzes: "Unknown caller · +65 8…". Soft ringtone. |
| 3–9 s | The caller's lines type out large in Newsreader, one by one: "This is Officer Lim from the ICA." · "Your passport was used in a money-laundering case." · "Don't tell anyone. Move your savings to a safe account." Phrases underline in sign colours as they appear; chips pop: Fake official · Rushing you · Money / OTP. |
| 9–13 s | A thin risk bar fills green → amber → red. The white turns faintly red. "This sounds like a scam. **Hang up.**" |
| 13–17 s | Silence, then: "A scam is reported in Singapore every 16 minutes." (16,821 cases in 181 days ≈ one per 15.5 min.) "Most victims send the money themselves." |
| 17–20 s | The ScamGuard shield draws on and glides to the bottom-right brand position. Hold on white. Press → and slide 2's text simply appears around it. |

Audio: one royalty-free track (we pick it together; must be licence-clean, e.g. YouTube Audio Library / Pixabay), a ringtone, and soft key-tap sounds. Optional TTS voice for the caller; decide after hearing a draft.

---

## 7. Numbers we'll compute (and show our working)

**Cost to protect one user** (slide 15; every input shown in backup A5):

- Capacity: 50 sentences/s on one 16-CPU node, 0 failed (measured).
- A caller says roughly one sentence every ~5 s → 0.2 sentences/s per live call → **~250 live calls per node**.
- Load: assume a protected senior gets ~2 unknown calls a day of ~3 min → 100,000 users ≈ 420 live calls on average; ×3 for peaks ≈ 1,250 → ~5 nodes.
- 5 × a 16-vCPU cloud node per month (we look up a real price) ÷ 100,000 users = **a few cents per user per month**. Hybrid and On-device users cost even less, since only unsure moments (or nothing) reach the cluster.

All assumptions are labelled as assumptions on the slide. The team checks the node price before we present.

**Market** (slide 15): Singapore residents aged 65+, then the share who bank with a pilot partner, then the pilot cohort. Sources from SingStat; the team confirms.

---

## 8. Flow and delivery

- **Seams**: the film ends on white with the logo already in its deck position; the phone persists slides 6–13; the architecture diagram persists slides 19–22 with camera moves; the glow drifts on every change; the rail fills by section.
- **Speakers**: six parts, six people, the handover written at the end of each part's notes ("Over to Rhaylene for the business case."). Who does which part: team decides.
- **Notes**: written in the sample's style: short spoken sentences, ⏸ for pauses, (→) for clicks, a running clock at the end of each part.
- **Objections handled on-stage**: slide 17 (why would a bank pay) and the honesty in 25/30 (what isn't tested yet, scripted calls). Everything else goes to backups.
- **Cut list** if the slot is 10 minutes: drop 16 (fold GTM into 14), 23 (Envoy → backup), 24 (autoscaling → one line on 25), 28 (loops → backup, keep one line on 27), and trim the demo to 4 clips (D1, D3, D4, D5). That's 25 live slides.

---

## 9. Facts to verify before we present

Every number on a slide gets a footnote. These need checking first:

- [ ] SPF Mid-Year Scam and Cybercrime Brief 2026: S$410.6M, 16,821 cases, 80.8% self-transferred, and whether "most common crime" is their wording.
- [ ] **Latency mismatch**: the README says median 41 ms (light load); the old deck says 77 ms median and 42–91 ms per sentence. Pick one measurement and say which test it came from.
- [ ] Competitor claims (Google Scam Detection devices and languages today, ScamShield features, telco scam-call features, bank tools like Money Lock).
- [ ] Shared Responsibility Framework wording (phishing scope), and any newer 2025–26 scam regulation we cite.
- [ ] Singapore 65+ population and any "seniors lose more per case" stat we use.
- [ ] Cloud node price for the cost-per-user number.
- [ ] Whether the team used AI tools in building (for the AI slide's optional 6th point), and how.
- [ ] Pricing, pilot partner, and the ask amount (slide 30).

---

## 10. Build order

| Phase | Output | Check with you |
|---|---|---|
| 0 | Answers to §9 and the open questions below | |
| 1 | Deck engine (`pitch/deck/`: stage, glows, glint, transitions, steps, rail, presenter window, overview, jump, print mode) + 3 finished slides (hook, a demo slide with a placeholder clip, the architecture slide) | **Look and feel sign-off** |
| 2 | All 32 slides with final text and speaker notes, static | Content sign-off |
| 3 | Animations, persistent phone, architecture camera, charts | |
| 4 | Studio + D1–D6 + C1 recorded (needs `docker compose up`, and minikube for C1) | Clip review |
| 5 | Opening film + music | Film review |
| 6 | Polish: timing rehearsal against the notes, PDF (`?print`), optional PPTX fallback, test on the lab PC/projector (1080p and 16:10), USB offline run | Dress rehearsal |

Repo layout (opening film and clips may need Git LFS or a shared drive if they get big):

```
pitch/
  PLAN.md              this file
  deck/                index.html, deck.css, deck.js, assets/{fonts,img,clips,audio}, README.md (how to present)
  studio/              package.json, scenes/*.mjs, record.mjs, opening.html, terminal-replay.html
```

## Open questions

1. How long is the pitch slot, and is Q&A inside it? (Plan assumes ~14 min talk.)
2. What is the ask: an amount, a pilot partner, both?
3. Who presents which part?
4. Projector aspect ratio and the machine we present from (Chrome/Edge available? offline?).
