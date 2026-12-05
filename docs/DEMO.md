# Demo walkthrough

[← Back to the overview](../README.md) · see [ARCHITECTURE.md](ARCHITECTURE.md) for how the backend works.

One scripted call, step by step, as it appears in the app. These clips show the real app talking to the real
backend; the calls are scripted transcripts played in, because Android does not give third-party apps access to
call audio.

## 1. Set up

Choose who the phone is for (yourself, yourself with bigger text, or an older family member with you as their
contact), then where calls are checked: cloud, hybrid or on the phone.

![Set up for yourself or someone else](images/demo/large/d1-setup.gif)

## 2. A genuine call stays quiet

A real passport-collection reminder. Words like "immigration" and "passport" do not trigger anything on their own.

![A genuine call stays safe](images/demo/large/d2-safe.gif)

## 3. Be careful: it names the trick

On the first sentence from a caller claiming to be an officer, ScamGuard says which warning sign it heard
(fake official) and what to check: call the official number yourself.

![Be careful warning](images/demo/large/d3-detect.gif)

## 4. Scam: two checks agree

Red appears only when the fast detectors and the BERT second opinion agree. The warning goes full screen and is
read aloud, with one-tap options to hang up, call family or call the 1799 ScamShield helpline.

![Full-screen scam warning](images/demo/large/d4-warn.gif)

## 5. What to do next

After the call: report to ScamShield (a short summary is copied for you), call 1799, or tell family.

![After-call guidance](images/demo/large/d5-remediate.gif)

## 6. Family dashboard

The week at a glance: calls caught, and a safe, careful and scam breakdown.

![Family dashboard](images/demo/large/d6-dashboard.gif)

## When things break

A detector container is killed and the aggregator restarted in the middle of a call. The call carries on.

![Killing a detector during a call](images/demo/large/c1-chaos.gif)
