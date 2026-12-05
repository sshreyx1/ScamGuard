<p align="center">
  <img src="docs/images/logo.gif" alt="ScamGuard" width="150" />
</p>

<h1 align="center">ScamGuard</h1>

<p align="center"><b>Real-time scam-call detection that warns you while the call is still happening.</b></p>

<p align="center">
  <img alt="Dell Technologies Innovation Award: Champion" src="https://img.shields.io/badge/Dell%20Technologies%20Innovation%20Award-Champion-7c3aed?style=flat-square&labelColor=ede9fe" />
  <img alt="Rust" src="https://img.shields.io/badge/backend-Rust-7c3aed?style=flat-square&labelColor=f5f3ff" />
  <img alt="Kubernetes" src="https://img.shields.io/badge/runs%20on-Kubernetes-7c3aed?style=flat-square&labelColor=f5f3ff" />
  <img alt="Android and iOS" src="https://img.shields.io/badge/clients-Android%20%7C%20iOS%20%7C%20Web-7c3aed?style=flat-square&labelColor=f5f3ff" />
  <img alt="English and Mandarin" src="https://img.shields.io/badge/languages-English%20%7C%20%E4%B8%AD%E6%96%87-7c3aed?style=flat-square&labelColor=f5f3ff" />
</p>

<p align="center">
  <a href="https://www.youtube.com/watch?v=R9Xc2yB0ZPw"><b>Product video</b></a> ·
  <a href="docs/ARCHITECTURE.md"><b>Architecture</b></a> ·
  <a href="docs/API.md"><b>API</b></a> ·
  <a href="docs/MODELS.md"><b>Models</b></a> ·
  <a href="HOW_TO_RUN.md"><b>Run it</b></a>
</p>

<p align="center">
  <a href="https://www.youtube.com/watch?v=R9Xc2yB0ZPw">
    <img src="https://img.youtube.com/vi/R9Xc2yB0ZPw/maxresdefault.jpg" alt="Watch the ScamGuard product video" width="720" />
  </a>
</p>

---

Most phone scams are won during the call itself: a fake official builds authority and urgency until the
victim sends the money. Number blocking acts before the call and bank freezes act after the money has moved.
ScamGuard works **in between**. It listens alongside the call, scores every sentence the caller says, and
tells the user what it heard and why it matters, in English and Mandarin.

## Features

- **Warns during the call.** Each caller sentence is scored within about two seconds (41 ms median at light load).
- **Explains itself.** Three named warning signs (rushing you, money or OTP requests, fake official) tell the user why a call is suspicious.
- **Hard to fool, hard to spook.** Fast detectors score every sentence, and a BERT model must confirm any red alert, so no single sentence or model can raise or silence an alarm alone.
- **Private by design.** Choose cloud, hybrid or fully on-device detection. Nothing is stored unless the user explicitly shares a call.
- **Built to stay up.** Kubernetes with autoscaling, health checks and zero-downtime model updates. Killing detector pods mid-call lost no requests.
- **Made for families.** Set it up for yourself or for an older relative, with a family dashboard and clear next steps after a call.
- **Keeps learning.** Models improve from consented reports and from federated learning on phones, with differential privacy.

## Demo

<table>
<tr>
<td align="center" width="33%"><img src="docs/images/demo/small/d1-setup.gif" width="260" alt="Set up" /><br/><sub><b>Set up</b><br/>for you or someone you care about</sub></td>
<td align="center" width="33%"><img src="docs/images/demo/small/d2-safe.gif" width="260" alt="Safe" /><br/><sub><b>Safe</b><br/>a genuine call stays quiet</sub></td>
<td align="center" width="33%"><img src="docs/images/demo/small/d3-detect.gif" width="260" alt="Be careful" /><br/><sub><b>Be careful</b><br/>names the trick it heard</sub></td>
</tr>
<tr>
<td align="center" width="33%"><img src="docs/images/demo/small/d4-warn.gif" width="260" alt="Scam" /><br/><sub><b>Scam</b><br/>full screen, read aloud</sub></td>
<td align="center" width="33%"><img src="docs/images/demo/small/d5-remediate.gif" width="260" alt="After the call" /><br/><sub><b>After the call</b><br/>report, call 1799, tell family</sub></td>
<td align="center" width="33%"><img src="docs/images/demo/small/d6-dashboard.gif" width="260" alt="Dashboard" /><br/><sub><b>Dashboard</b><br/>the week at a glance</sub></td>
</tr>
</table>

<p align="center"><a href="docs/DEMO.md"><b>See the full walkthrough in larger size</b></a> · <a href="https://www.youtube.com/watch?v=R9Xc2yB0ZPw"><b>Watch the full product video</b></a></p>

The clips show the real app talking to the real backend. Calls are scripted transcripts played in, because
Android does not give third-party apps access to call audio. The same app ships as a native
[Android client](android-app/), an [iOS client](ios-app/) and a [browser version](web/) that needs no install.

## How it works

<p align="center"><img src="docs/images/architecture.gif" alt="ScamGuard architecture" width="860" /></p>

Each caller sentence goes from the phone through an Ingress to a Rust gateway, which fans it out to six
detectors over gRPC (urgency, money/OTP and impersonation, in two languages). A stateless aggregator combines
their scores with the call's history in Redis and asks DistilBERT for a second opinion only when the result
is unsure or alarming. Two learning loops, one consent-based and one federated, keep the models improving
without collecting raw calls.

Full breakdown: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

### Privacy levels

| Level | What runs where | What leaves the phone |
|---|---|---|
| **Cloud** | Interface only; scoring in the cluster | Each sentence, scored and never stored |
| **Hybrid** | Three detectors and rules on the phone | Last 5 sentences, masked, only when the local verdict is unsure |
| **On-device** | Detectors and MobileBERT on the phone | Nothing about calls; only optional, noised model updates |

All three levels use the same decision rules (ported to Kotlin and Swift, with unit tests asserting parity),
so changing level changes where scoring happens, not what counts as a scam.

### Security

- Call history lives only in Redis with a 1-hour TTL; transcript text is never logged.
- Sharing a call needs explicit consent. Shared calls are masked on the phone, masked again on the server and encrypted at rest.
- TLS at the Ingress. Only the gateway, web app, model downloads and update inbox are reachable from outside the cluster.
- Federated updates are clipped and Gaussian-noised, averaged server-side, and released only after the same quality check as a cloud retrain.

## Results

Measured on a single-node Kubernetes cluster (minikube) with scripted scam and normal calls replayed end to end.

| | Result |
|---|---|
| Median latency, light load | **41 ms** (p99 108 ms) |
| Median latency, 50 requests/s | 419 ms (p99 1,541 ms, inside the 2 s budget) |
| Call-level F1 | **0.923** over 23 scripted calls (13 scam, 10 normal, English and Mandarin) |
| Detector pod killed mid-call | **0 failed requests** |
| Rolling model update and rollback mid-call | **0 failed requests** |
| BERT unreachable | Keeps deciding from the detectors |

<p align="center"><img src="docs/images/demo/large/c1-chaos.gif" alt="Killing a detector during a call" width="760" /><br/><sub>A detector is killed and the aggregator restarted mid-call; the app keeps working.</sub></p>

Per-model accuracy and known weak spots: [docs/MODELS.md](docs/MODELS.md).

## Tech stack

| Layer | Technology |
|---|---|
| Gateway and aggregator | Rust (Actix-web, tonic/gRPC) |
| Detectors | Python, gRPC, scikit-learn (TF-IDF + logistic regression) |
| Second opinion | DistilBERT (multilingual), ONNX Runtime, int8 quantised |
| Call memory | Redis (optimistic concurrency via a versioned Lua script) |
| Load balancing | Envoy (per-request gRPC balancing and health checks) |
| Orchestration | Kubernetes, HPA autoscaling, Ingress with TLS |
| Federated learning | Flower, gradient clipping and Gaussian noise |
| Clients | Kotlin / Jetpack Compose, SwiftUI, static HTML/CSS/JS |
| Local dev | Docker Compose |

## Quick start

Needs Docker Desktop (8 GB memory is enough) and Python 3.10+. Step-by-step guides for the web, Android and
iOS apps are in [HOW_TO_RUN.md](HOW_TO_RUN.md).

```bash
docker compose up -d --build            # gateway, aggregator, Redis, 6 detectors, BERT, review, model service, edge
docker compose ps                       # wait until everything is Up
python tools/gateway_test.py --no-stop  # scam line -> warning, calm line -> SAFE
```

Then open **http://127.0.0.1:8088/** for the app in your browser, or try the API directly:

```bash
curl -X POST http://localhost:8080/v1/utterance \
  -H "Content-Type: application/json" \
  -d '{"call_id": "demo-1", "seq": 1, "speaker": "caller", "lang": "en", "text": "This is the police. Transfer the money to the safe account now and read me the OTP."}'
```

| I want to... | Go to |
|---|---|
| Run the Kubernetes demo (replicas, autoscaling, pod kills, rolling updates) | [demo/README.md](demo/README.md) |
| Run the Android app | [android-app/](android-app/) |
| Run the iPhone app (Mac and Xcode) | [ios-app/](ios-app/) |
| Run federated learning on its own | [backend/federated/README.md](backend/federated/README.md) |

## Documentation

| Doc | Covers |
|---|---|
| [ARCHITECTURE.md](docs/ARCHITECTURE.md) | Components, the cascade decision table, learning loops, Kubernetes, repo layout |
| [API.md](docs/API.md) | Gateway request and response shapes, the aggregator's rule table, Redis schema |
| [MODELS.md](docs/MODELS.md) | Each detector's version, scores and weak spots; how to retrain; the BERT second opinion |
| [DEMO.md](docs/DEMO.md) | Step-by-step demo walkthrough with larger clips |
| [HOW_TO_RUN.md](HOW_TO_RUN.md) | Web, Android Studio and Xcode set-up |

## Team

Shreya · Rhaylene · Goutham · Maryam · Mridula · Mufliha

## License

Copyright © 2026 the ScamGuard team. **All rights reserved.** The source is published for viewing and
assessment only. No permission is granted to use, copy, modify or distribute it without the team's written consent.
