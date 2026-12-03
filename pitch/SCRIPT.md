# ScamGuard pitch script: 18 minutes, 6 speakers

**How to read this script**
- **▶** = click once (→ key or clicker). A ▶ in the middle of a line means click *at that word*.
- **⏸** = a one-beat pause (about a second). **⏸⏸** = a longer pause (two to three seconds; let the slide land).
- **[m:ss]** = where you should be when the slide comes up. The presenter window (**S**) shows the same plan as "+/− s vs plan".
- Pace: a relaxed ~140 words a minute, like explaining it to a friend. Learn the *ideas* of each slide rather than the
  exact words; saying it a little differently on the day sounds more natural, not less.
- Look at the audience, not the screen. The slides carry the numbers; you carry the story.
- Hand-overs are marked **→ Speaker N**. The next speaker is already standing up as the last line lands.

| Part | Speaker | Slides | Time |
|---|---|---|---|
| 1 · The problem | Speaker 1 · ______ | 1–7 | 0:00–4:03 |
| 2 · The demo | Speaker 2 · ______ | 8–16 | 4:03–7:18 |
| 3 · Business and rollout | Speaker 3 · ______ | 17–21 | 7:18–10:11 |
| 4 · Cloud-native design | Speaker 4 · ______ | 22–26 | 10:11–13:12 |
| 5 · Resilience, privacy, AI | Speaker 5 · ______ | 27–32 | 13:12–16:26 |
| 6 · Close | Speaker 6 · ______ | 33–36 | 16:26–18:00 |

---

## Part 1 · The problem · Speaker 1 (0:00–4:03)

**Slide 1 · Opening film [0:00]**
*(Lights low if possible. Stand still, facing the screen.)*
▶ *(Plays the 34-second film with sound. Say nothing. It moves to slide 2 by itself. Turn to the audience as the logo appears, and wait a beat.)*

**Slide 2 · Mr Zhang [0:34]**
That film was fiction. ⏸ This story isn't. ⏸⏸
In November last year, a sixty-seven-year-old man in Singapore, the papers called him Mr Zhang, saw a missed call. ⏸
So he did what most of us would do. He called back. ⏸
He was told his insurance was about to expire, and that someone from MAS, the Monetary Authority of Singapore, would
contact him. ⏸ They did. On a video call, they showed him a work ID, and got him to share his screen and raise his
transfer limit. ⏸ Six transfers followed, each time with the same promise: "You'll get it all back in four to five
days." ⏸⏸
▶ Three days later, over a hundred thousand dollars was gone. ⏸
Nobody hacked his bank. ⏸ He was talked into it, one phone call at a time.

**Slide 3 · Agenda [1:36]**
In the next eighteen minutes, we'll show you a way to stop that while the call is still happening. ⏸ The problem, a
demo, the business, how it's built, and how we use AI, each lined up with what you're judging. ▶

**Slide 4 · The numbers [1:53]**
And Mr Zhang is not a rare case. ⏸ Singapore lost over nine hundred million dollars to scams last year. It's now the
most common crime in the country. ⏸
▶ And in eight out of ten cases, the victim sent the money themselves. ⏸ No break-in. Just a person, a phone, and
someone very convincing. ⏸ A bank can freeze an account afterwards. It can't stop you pressing Transfer. ▶

**Slide 5 · Government impersonation [2:23]**
His scam has a name: government-official impersonation. Someone pretending to be the police, MAS, or ICA. ⏸
It took two hundred and forty-three million dollars last year, up sixty percent. ⏸ Ninety-four percent of these cases
start with a phone call. ⏸ The average case costs seventy-two thousand dollars. ⏸ And four in ten victims are over
sixty-five: our parents and grandparents. ▶

**Slide 6 · The gap [2:50]**
So what protects you today? ⏸ Before the call, number blocking. But scammers just switch numbers. ⏸ After the call,
freezes and police reports, when the money's already gone. ⏸
In between is the call itself, and the same three tricks every time. ⏸ **Authority**: "I'm calling from MAS." ⏸
**Urgency**: "Act now, or your account gets frozen." ⏸ **Secrecy**: "Don't tell your bank. Don't tell your family." ⏸
Each one is built to stop you thinking, and to cut you off from the one person who might say, "wait, this sounds
wrong." ⏸⏸
▶ That gap, during the call, is where ScamGuard works. ▶

**Slide 7 · Competitors [3:36]**
Is anyone doing this? ⏸ Google is, but only on a Pixel 9 or newer. ⏸ GovTech's Pango checks messages, not calls. The
telco apps block known numbers. ⏸
▶ Nobody warns you during the call, on the phone you already own, tells you why, in Mandarin too, and lets you set it
up for someone else. ⏸ That's what we built. ▶
**→ Speaker 2**

---

## Part 2 · The demo · Speaker 2 (4:03–7:18)

**Slide 8 · ScamGuard [4:03]**
This is ScamGuard: making every conversation safer. ⏸ It listens alongside a call and, sentence by sentence, tells you
if something sounds wrong, and why. ⏸ English and Mandarin, and you choose how private it is. ▶

**Slide 9 · Three states [4:18]**
We kept it to three states, so you get it in one glance, even when you're stressed. ⏸
▶ Green: safe so far. It stays quiet. ⏸
▶ Amber: be careful. It names the trick it heard, like "this person claims to be an official." ⏸
▶ Red: scam. Only when two separate checks agree, and then it goes full screen and reads the warning aloud. ⏸
One honest note: the demo is our real app on our real backend, running on a laptop, with scripted calls played in. ▶

**Slide 10 · Demo 1, set up [4:55]**
*(Clips play by themselves. Talk over them.)*
Set-up takes a minute, and it's for anyone: yourself, yourself with bigger text, or someone else, like your mum, with
you as her contact. ⏸ Then you choose where calls get checked: cloud, phone, or a mix. ▶

**Slide 11 · Demo 2, a safe call [5:11]**
First, a genuine call: ICA, reminding you to collect your passport. ⏸ Immigration, passport, collection. A scammer
uses the very same words. ⏸ But it stays green, because it's listening for what the caller wants you to *do*, not for
scary keywords. ▶

**Slide 12 · Demo 3, detect [5:29]**
Now a scam call. ⏸ "Good afternoon, I'm an officer from the ICA." ⏸ Straight away: amber, fake official, and what to do
about it: call the official number yourself. ▶

**Slide 13 · Demo 4, warn [5:42]**
Then they push for money, and it goes red. ⏸ It says why: real officers never ask for money or codes over the phone. ⏸
And one tap hangs up, calls your family, or calls the 1799 helpline. ▶

**Slide 14 · Demo 5, remediate [5:58]**
After the call, it doesn't leave you alone with it. ⏸ Report to ScamShield, with the summary already written. Call
1799. Tell your family. ⏸ And it shows the exact sentences that set it off, so you know it wasn't guessing. ▶

**Slide 15 · Demo 6, dashboard [6:16]**
And the dashboard: your week at a glance, and which tricks scammers tried most. ⏸ If you set it up for your parents,
this is how you know they're okay. ▶

**Slide 16 · "Won't it cry wolf?" [6:29]**
You might be wondering: won't it cry wolf? ⏸ Sometimes, and that's on purpose. ⏸
A missed scam costs seventy-two thousand dollars on average. A false alarm costs a moment: you pause and call the
official number. ⏸⏸ So we'd rather warn than miss. ⏸
But we keep the cost down: amber only advises, red needs two checks to agree, and the sensitivity is tunable. ⏸
▶ Honestly: on twenty-three test calls, it caught twelve of thirteen scams, and flagged one genuine call, a real bank's
fraud team using the scam's exact words. ⏸ It's a small test, and too many alarms make people stop listening, so the
pilot measures false alarms every week. ▶
**→ Speaker 3**

---

## Part 3 · Business and rollout · Speaker 3 (7:18–10:11)

**Slide 17 · Business model [7:18]**
So who pays? ⏸ First: protection is free, for anyone. Checking on the phone costs us almost nothing, and we don't want
price to be why someone's grandmother isn't protected. ⏸
Families who want more pay two ninety-nine a month: our most accurate cloud checking, for up to five people, plus the
dashboard. ⏸ StarHub charges about that *per person*, just to block numbers. ⏸
We said no to ads and to selling data. It's a privacy product; do either, and nobody should trust us. ⏸ We reach families
through the app stores, invites from inside the app, and talks at community centres. ▶

**Slide 18 · Market [8:02]**
The buyer usually isn't the senior. It's the family, the son or daughter who worries. ⏸
About four hundred and seventy-three thousand households in Singapore have someone over sixty-five. ⏸ One plan each, at
two ninety-nine a month: a seventeen-million-dollar market every year, here alone. ⏸
We're aiming for thirty thousand paying families by year three, about six percent. ⏸ And on the right is what we're not
counting: people in their fifties, everyone else, more languages, and Malaysia. ▶

**Slide 19 · Unit economics [8:36]**
Can we afford to run it? ⏸ We load-tested one server and priced it at Singapore cloud rates: about five cents per
person per month. ⏸
▶ So a family of five costs us about twenty-five cents, and pays two ninety-nine. ⏸ And for the family: the average
older victim loses thirty-seven thousand dollars. ⏸ Stop one scam, and that's over a thousand years of the plan, paid
back. ▶

**Slide 20 · Rollout [9:06]**
Here's our proposed rollout. Every phase has a number we have to hit before moving on. ⏸
Three months to get ready: a beta with fifty people, real call audio on Android, and the cluster in two zones. ⏸
Then a pilot with five hundred families. False alarms under one in fifty genuine calls, and sixty percent still using it
after six months. ⏸ Public launch within a year, with Malay and Tamil. ⏸ Then Malaysia, and thirty thousand paying
families by year three. ▶

**Slide 21 · "Why would anyone install this?" [9:42]**
The fair question is: why would anyone install this, or pay? ⏸
▶ Installing is free and takes a minute. Paying buys accuracy and peace of mind. And the pilot is where we prove it: who
stays, and who upgrades. ⏸⏸
But to earn that trust, it has to answer in time, and keep answering when things go wrong. ⏸ So, how did we build it? ▶
**→ Speaker 4**

---

## Part 4 · Cloud-native design · Speaker 4 (10:11–13:12)

**Slide 22 · Two seconds [10:11]**
Everything starts from one number: two seconds. ⏸ Why two? ⏸
In our call scripts, after a scammer finishes a sentence, the next one comes about two and three-quarter seconds later.
⏸ Slower than that, and the warning shows up next to a sentence you've already moved past. ⏸ Under two seconds, it
lands right beside the one that caused it. ⏸
So we set seven goals. ▶ Two seconds. ▶ Any phone, because only text goes to the server. ▶ Two languages. ▶ No single
failure stops a verdict. ▶ Each part scales on its own. ▶ Nothing kept without consent. ▶ New models, no downtime. ▶ And
how: small, stateless services on Kubernetes. ▶

**Slide 23 · Architecture [10:56]**
Let's follow one sentence. ⏸
▶ The phone sends it over HTTPS to the Ingress, the only door open to the internet. ⏸
▶ The gateway sends it over gRPC, through Envoy, to the detectors, all at once. ⏸
▶ Each detector scores one warning sign, like urgency, in a few milliseconds. ⏸
▶ The aggregator combines those scores with what's already been said in the call. ⏸
▶ Only if it's unsure does it ask BERT, a bigger language model, for a second opinion. ⏸
▶ And the verdict is back on the phone in well under a hundred milliseconds. ▶

**Slide 24 · Why these technologies [11:38]**
Each of these choices had a trade-off. ⏸ Six separate detectors: if one crashes, you lose one warning sign, not the
verdict, but there's more to deploy and watch. ⏸ Kubernetes, not serverless: our models stay loaded, so there's no cold
start mid-call, but we run a cluster. ⏸ Envoy rather than a full mesh, because we only needed even balancing. ⏸ And no
GPUs anywhere. ▶

**Slide 25 · The cascade [12:06]**
So how does it decide? Think of it as two opinions. ⏸
If the fast detectors are calm, it's safe and BERT isn't asked. That's most sentences. ⏸ If they're unsure, BERT reads
the last five sentences and weighs in. ⏸ And red only happens if the detectors are alarmed *and* BERT agrees. If BERT
disagrees, it's amber, never straight to safe. ⏸
▶ Same accuracy as BERT on everything, with BERT on only about half the sentences. ⏸ And if BERT is down, you still get
an answer. ▶

**Slide 26 · Two aggregators [12:45]**
Why two aggregators? ⏸ Because neither keeps a call to itself. Either one can judge any sentence. ⏸
So when we killed one under load, the other carried on: six requests out of sixteen hundred failed, all within three
seconds. ⏸ We update them one at a time, so no downtime. ⏸ And a version check on every save stops them overwriting
each other. ▶
**→ Speaker 5**

---

## Part 5 · Resilience, privacy and AI · Speaker 5 (13:12–16:26)

**Slide 27 · Envoy [13:12]**
Here's something we only found by measuring. ⏸ We scaled a detector to two pods, and one did all the work while the
other sat idle. ⏸ gRPC holds one long connection, and Kubernetes balances connections, not requests. ⏸
▶ Put Envoy in front, and every request gets balanced: seventeen eighty-three against seventeen eighty-one. ⏸ Not a line
of app code changed. ▶

**Slide 28 · Autoscaling [13:39]**
Under load, each detector scaled out by itself, one pod to four, and back down within two minutes of the peak. ⏸ The
typical answer took about four hundred milliseconds. ⏸ And ninety-nine in every hundred sentences were answered within
one and a half seconds, still inside our two-second budget. ⏸ Not one request failed. ▶

**Slide 29 · We broke it [14:03]**
*(The clip plays by itself. Point at the terminal panel as each command appears.)*
Then we tried to break it, mid-call. ⏸ Kill a detector. ⏸ Restart an aggregator. ⏸ Kill BERT. ⏸⏸
Watch the phone: verdicts keep coming the whole time, and it turns red once BERT is back. ⏸
▶ On Kubernetes we went further, even swapping a model in the middle of a call. ⏸ The verdicts kept coming. ▶

**Slide 30 · Privacy [14:30]**
An app that listens to your calls has to earn your trust. So you decide what leaves your phone. ⏸
Cloud is the most accurate, and nothing is stored. ⏸ Hybrid only sends a few masked lines when it's unsure. ⏸
On-device sends nothing about your calls at all. ⏸
▶ A call is only kept if you choose to share it. ⏸ Then names, NRIC and phone numbers are masked twice, it's encrypted
on disk, and deleted after thirty days. ▶

**Slide 31 · AI [15:04]**
AI is in every layer, and each use has a number. ⏸ Six small detectors that explain themselves. When we checked our
keyword-made labels, a third were wrong, so people re-checked them. ⏸ BERT as the second opinion, on half the sentences.
⏸ Federated learning, so phones learn without sending calls anywhere. ⏸ And a release check that held back two of three
new models. ⏸
The creative bit: we couldn't record real Singapore scam calls, so a language model wrote realistic ones, mixed with
real data, and kept out of every test. ▶

**Slide 32 · Learning loops [15:45]**
So how does it keep improving? Two loops, one rule. ⏸
On the left, the cloud loop: shared calls go to a review queue, a weekly job retrains, and the new model has to pass the
release check in the middle before it rolls out, pod by pod. ⏸
On the right, the federated loop: phones train on their own calls and send back only a noisy update, which goes through
the very same check. ⏸
▶ Last run, one model shipped and two were held back, so users kept the better ones. That's the gate doing its job. ▶
**→ Speaker 6**

---

## Part 6 · Close · Speaker 6 (16:26–18:00)

**Slide 33 · The evidence [16:26]**
So, to bring it together. ⏸⏸ It warns you during the call, while you can still hang up. ⏸ It answers in tens of
milliseconds. ⏸ We broke it on purpose, and it kept going. ⏸ And it costs about five cents a person. ▶

**Slide 34 · Moat and risks [16:46]**
Why us and not Google or the telcos? ⏸ It works on the phone you already have, tells you why, speaks Mandarin, and you can
set it up for someone you love. ⏸
And we're clear about what could stop us: false alarms, privacy law, running on one machine today, and Google catching
up. ⏸ Each one has a plan, right there. ▶

**Slide 35 · The ask [17:13]**
Today it works end to end. ⏸ Next year: real call audio on Android, the cluster across two zones in Singapore, and a
pilot with five hundred families. ⏸
So our ask is sixty thousand dollars for that twelve-month pilot, mostly to run the cluster, the rest for the pilot,
research and test phones. ⏸ And community partners, to help us reach those first five hundred families. ▶

**Slide 36 · Close [17:42]**
*(Slower now. Lower your voice. Look at the audience, not the screen.)*
Mr Zhang's money is gone. ⏸⏸
And you can't call back a transfer. ⏸⏸
▶ But you can hang up before it happens. ⏸⏸
▶ We're ScamGuard. ⏸ Making every conversation safer. ⏸ Thank you. [18:00]

---

## Timing checks for rehearsal

- Checkpoints: **4:03** slide 8 · **7:18** slide 17 · **10:11** slide 22 · **13:12** slide 27 · **16:26** slide 33.
- Running long? Cut in this order: the trade-offs on slide 24; the second paragraph on slide 32; slide 33 (say "so, to
  bring it together" and click on).
- Running short? Slow down on the close and the cry-wolf slide; never add new facts on the day.
- Multi-click slides to practise: slide 9 (3 clicks), slide 22 (8), slide 23 (6), slide 36 (2).
- The film is 34 s; the demo clips loop, so your pace is the only clock.
