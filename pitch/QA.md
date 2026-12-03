# ScamGuard Q&A prep (10 minutes)

Answers use only what's in the deck, the repo and `research/market.md`. Keep each answer under 40 seconds, then
offer the extra slide at the end of the deck (type its number, then Enter). Fill in each **Owner**.

---

**1. How do you get live call audio on a phone?**
Owner: ______ · extra slide 43
Honestly: phones don't hand apps the audio of a cellular call, which is why our demo plays scripted calls through the
real app. On Android our route is: **[TEAM TO CONFIRM how audio is captured]**, then on-device speech-to-text feeding
the same detectors. On iPhone we don't claim live checking today; the options are speakerphone with a second device, or
app-level signals such as iOS 27's Trust Insights. Getting the Android route working is phase 1 of our rollout.

**2. Why is flagging 1 in 10 genuine calls acceptable?**
Owner: ______ · Slide 16, extra slide 40
Because the costs aren't equal: a missed government-impersonation scam costs S$72,229 on average; a false alarm costs a
moment and a call back to the official number. We limit the harm: amber only advises, red needs the fast detectors and
BERT to agree, and a BERT disagreement drops red to amber. It's 1 of 10 on a small scripted set (the one was a real bank
fraud team using a scam's exact words), and the thresholds are tunable. Alert fatigue is real, so the pilot's bar is
under 1 false alarm per 50 genuine calls.

**3. Why would a family pay for, or install, this?**
Owner: ______ · Slides 17, 19, 21
Installing is free: warnings, hybrid and on-device checking, the summary. Families pay S$2.99 a month for cloud accuracy
(BERT), up to five people, and the dashboard. One stopped scam saves the average older victim S$37,053, over a thousand
years of the plan, and the family is who carries that loss. We'll prove willingness to pay in the pilot by retention and
upgrades. **[TEAM: add any interviews or user tests you've done.]**

**4. Why not just use Google's Pixel feature?**
Owner: ______ · Slide 7, extra slide 42
If you have a Pixel 9 or newer, it's good. Most people, and most seniors, don't. ScamGuard runs on the phones people
own, names the trick in plain words sentence by sentence, does Mandarin today, and lets a family member set it up and
see the week. Google's help page doesn't state which languages it supports in Singapore.

**5. What happens if a server or the node dies?**
Owner: ______ · Slide 29, extra slide 38
Every service is stateless and replicated, so Kubernetes replaces a dead pod and the others keep answering: killing a
detector pod failed 0 of 1,577 requests; killing an aggregator pod failed 6 of 1,628, all within 3 s. If BERT goes, the
fast detectors still decide. Today it's one node, so losing the node takes everything down; phase 1 runs the same
manifests across two zones. (If asked about the app: hybrid and on-device modes check on the phone itself
**[TEAM TO CONFIRM how the app behaves when the cloud is unreachable]**.)

**6. Is the federated learning actually private?**
Owner: ______ · extra slide 41
Partly, and we say so. No sentence leaves a phone: only clipped, noised model updates do. Without noise, the result is
within 0.006 of central training (0.842 vs 0.848). With noise and only 10 phones, accuracy drops (0.810 at σ 0.1). Strong
differential-privacy guarantees need hundreds of phones per round, and secure aggregation isn't built yet.

**7. You're not working with banks or telcos. How do you reach people and make money?**
Owner: ______ · Slides 17–20, extra slide 44
Direct to families: free in the app stores, invites from inside the app (a family member sets it up for a parent), and in
person at community centres and senior activity centres with scam-awareness talks and a live demo
**[community partners to confirm]**. Revenue is the ScamGuard Family plan at S$2.99 a month. Compute is about S$0.05 a
person a month, so a family of five costs about S$0.25 to run.

**8. What does your rollout look like, and how will you know it's working?**
Owner: ______ · Slide 20, extra slide 44
Four phases. Ready (months 0–3): closed beta of 50, Android audio route, two zones. Pilot (3–6): 500 families, false
alarms ≤ 1 per 50 genuine calls, 60% still active at month 6. Launch (6–12): public launch, Malay and Tamil, 40,000
installs and 2,000 paying families. Grow (12–24): Malaysia from month 18, 30,000 paying families by year 3. We track scams
flagged, false alarms per user per week, families onboarded, and taps to 1799. All of it is a proposed plan.

---

### Other likely questions (one line each)

- **Why two seconds?** In our scripted calls the next caller sentence comes a median 2.75 s later; under 2 s the warning
  lands beside the sentence that caused it. (Slide 22)
- **Why Kubernetes, not serverless?** Models stay loaded in memory (BERT is 136 MB), gRPC streams are long-lived, and HPA
  autoscaling works per detector; it also runs on any cloud. (Slide 24)
- **Was this tested on a real cloud?** No: on minikube and Docker Compose on a laptop. A Singapore-region cluster is phase 1
  of the ask. (Slides 28–29)
- **Why is the ask S$60,000?** Three 16-vCPU nodes across two zones at list price for 12 months is about S$35,000; the rest
  is the pilot, user research, test phones and contingency. Our estimate. (Slide 35)
- **What about Malay, Tamil, Hokkien, Cantonese, Singlish?** Malay and Tamil detectors in phase 3; Hokkien, Cantonese and
  Singlish in phase 4. Each is a new detector service on the same cluster. (Slide 20)
- **Name clash?** Another open-source "ScamGuard" for Singapore seniors exists on GitHub; we'd check trademark and
  app-store names before launch.
