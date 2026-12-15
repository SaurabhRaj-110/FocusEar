# FocusEar

<p align="center">
  <a href="https://saurabhraj-110.github.io/FocusEar/">
    <img src="https://img.shields.io/badge/🚀_LAUNCH-INTERACTIVE_PROTOTYPE-F58220?style=for-the-badge" alt="Launch FocusEar Interactive Prototype">
  </a>
</p>

<p align="center">
  <strong>Try the interactive prototype directly in your browser — no installation required.</strong>
</p>

### Choose the Face. Focus on the Voice.

> **Project status (read first):** FocusEar is a concept with an **interactive UI prototype**. The prototype demonstrates the intended rear-camera interaction (tap a face, switch speakers, failure states, privacy) with separate Demo and Live capture modes. It does **not** yet separate real speakers. The audio-visual extraction model is **not integrated**, nothing has been run on the iQOO 16, and **no performance numbers have been measured**. See [Feature status](#feature-status).

---

## Contents

1. [Overview](#overview)
2. [The problem](#the-problem)
3. [Who it is for](#who-it-is-for)
4. [How FocusEar works](#how-focusear-works)
5. [Why it must be a phone](#why-it-must-be-a-phone)
6. [Technology stack](#technology-stack)
7. [Screenshots](#screenshots)
8. [Feature status](#feature-status)
9. [Known limitations](#known-limitations)
10. [Setup](#setup)
11. [Demo instructions](#demo-instructions)
12. [Repository map](#repository-map)
13. [Future development](#future-development)
14. [Honesty and integrity statement](#honesty-and-integrity-statement)

## Overview

FocusEar is an assistive-listening app concept. A user points a phone at a group, taps the face of the person they want to hear, and the app is designed to play that person's voice through headphones while reducing competing voices and background noise. Tapping another face switches the target.

The core idea is **audio-visual target-speaker extraction (AV-TSE)**: the model is given the mixed microphone audio plus the selected person's mouth movements, and estimates only that person's speech.

## The problem

In meetings, lectures, interviews and fieldwork, several people often talk at once. Conventional noise cancellation reduces steady background noise, but it cannot tell which human voice the listener wants. Overlapping speech stays hard to follow, so people miss details, ask for repeats, and end up with poor recordings and transcripts.

## Who it is for

- Students in crowded classrooms and lecture halls.
- Professionals in open offices, clinics and service counters.
- Journalists and researchers interviewing in public places.
- Anyone who needs to follow one speaker in a noisy room.
- People who struggle with speech in noise, as a **supplementary** listening aid. FocusEar is not a medical device and not a hearing-aid replacement.

Detail: [docs/BUSINESS_AND_IMPACT.md](docs/BUSINESS_AND_IMPACT.md).

## How FocusEar works

1. **Detect:** the camera finds visible faces and tracks mouth regions.
2. **Select:** the user taps a face. That face becomes the listening target.
3. **Extract:** an AV-TSE model combines microphone audio with the target's lip motion and estimates that speaker's speech.
4. **Listen:** the extracted audio plays through (preferably wired) headphones; optional captions.
5. **Switch:** tapping another face changes the target.

```
Camera -> Face detection -> Selected speaker + mouth crops --+
                                                              v
Touchscreen (tap = select / switch) ---------------> AV-TSE engine -> Selected speech -> Headphones / Captions
                                                              ^
Microphone -> Audio capture -> A/V synchronisation -----------+
```

Full architecture: [docs/TECHNICAL_ARCHITECTURE.md](docs/TECHNICAL_ARCHITECTURE.md).

## Why it must be a phone

| Phone capability | Role in FocusEar |
|---|---|
| Camera | Finds faces and supplies lip motion, the cue that separates overlapping voices |
| Microphone | Captures the real mixture of voices and noise |
| Touchscreen | The natural way to say "this person" |
| NPU / GPU / CPU | Intended to run the model locally to avoid network delay and uploads |
| Audio output | Delivers the extracted voice to the listener |

Camera and microphone live in one device, so video and audio can be time-aligned locally. Live conversation cannot tolerate a network round trip, and faces and private conversations should not need to leave the device. These are design arguments; on-device execution still has to be demonstrated ([docs/FEASIBILITY_AND_RISKS.md](docs/FEASIBILITY_AND_RISKS.md)).

## Technology stack

**Implemented (prototype):** single-file HTML, CSS and JavaScript; browser `getUserMedia` for camera and microphone; Web Audio API `AnalyserNode` for a raw mic-level display; no backend, no analytics, no network calls.

**Planned (not built):**

| Layer | Candidate |
|---|---|
| Android app | Kotlin, CameraX or Camera2 |
| Face and mouth tracking | MediaPipe or ML Kit face landmarks (to be chosen after testing) |
| Audio capture and playback | Oboe / AAudio, wired USB-C headphones for lowest latency |
| Model runtime | ONNX Runtime or LiteRT, with GPU/NPU delegates where they work |
| Model | Open-source pretrained AV-TSE checkpoint, e.g. Falcon (licence check required) |
| Captions | On-device speech recognition (to be selected) |

Decision note: the competition brief suggested React, TypeScript and Vite. We shipped a single-file prototype so judges can open one link with nothing to install. The component boundaries in the architecture doc map directly onto a Vite/TypeScript structure if the web demo grows.

## Screenshots

Screenshots are added from the running prototype. See [docs/images/README.md](docs/images/README.md) for what to capture. (No mock-up images are included on purpose.)

## Feature status

Labels: IMPLEMENTED AND TESTED, IMPLEMENTED BUT NOT FULLY TESTED, SIMULATED DEMO, IN DEVELOPMENT, NOT IMPLEMENTED.

| Feature | Status |
|---|---|
| Session and target-selection logic (select, switch, target lost, errors, stop) | IMPLEMENTED AND TESTED (18 unit tests) |
| UI flow driven in a simulated DOM (demo/live labels, denial, switching) | IMPLEMENTED AND TESTED (7 acceptance tests; no real devices) |
| Rear-camera preview, permission-gated, local only | IMPLEMENTED BUT NOT FULLY TESTED |
| Raw microphone meter with silent/clipping warnings | IMPLEMENTED BUT NOT FULLY TESTED |
| 13 failure states (camera/mic denial and no-model are real; others previewed) | IMPLEMENTED BUT NOT FULLY TESTED |
| Demo mode: simulated extraction, sample captions | SIMULATED DEMO |
| Automatic face detection and lip tracking | NOT IMPLEMENTED |
| Audio-video synchronisation | NOT IMPLEMENTED |
| AV-TSE inference and extracted audio | NOT IMPLEMENTED |
| Headphone routing | NOT IMPLEMENTED |
| Android app and on-device performance | NOT IMPLEMENTED |
| Recording, real captions | NOT IMPLEMENTED |

Evidence: no measurements exist ([eval/RESULTS.md](eval/RESULTS.md)). Workflow detail: [docs/PRODUCT_WORKFLOW.md](docs/PRODUCT_WORKFLOW.md).

## Known limitations

- The waveform shows your raw microphone level, not an extracted voice.
- Face frames are placed by hand, not detected automatically (browser model files cannot be loaded on the hosting used for the published demo).
- No audio is played back, so the prototype cannot show separation.
- Face turned away, occlusion, masks, poor light, and speakers outside the camera view are expected failure cases for any lip-conditioned system.
- Pretrained models are usually trained mainly on English; Hindi, Hinglish and Indian-accent performance is unknown until tested.

## Setup

No build step to run the prototype. To run the tests: `npm install && npm test` (Node 22+). After editing `src/session.js`, run `npm run sync` to inline it into `index.html`.

```bash
git clone https://github.com/<your-username>/focusear.git
cd focusear
python3 -m http.server 8000
# open http://localhost:8000 in Chrome, Edge, Safari or Firefox
```

Browsers only allow camera and microphone on `https://` or `http://localhost`. Opening `index.html` directly from disk may block them.

**Optional: GitHub Pages.** Repo Settings > Pages > deploy from branch `main`, folder `/ (root)`. Full steps: [docs/PUBLISHING.md](docs/PUBLISHING.md).

## Demo instructions

1. Open the page and press **Try FocusEar**.
2. Press **Start camera and mic** and allow permissions (or decline to see the graceful fallback).
3. Tap a speaker frame to select it; use **Switch speaker** to cycle. Tap empty space to add a frame.
4. Toggle **Captions** to see the layout with clearly labelled sample text.
5. Open **Privacy** for the feature-status table.

The 60 to 90 second judge script is in [docs/DEMO_SCRIPT.md](docs/DEMO_SCRIPT.md).

## Repository map

```
focusear/
  README.md                      this file
  index.html                     interactive prototype (open or host as-is)
  src/session.js                 tested session logic (inlined into index.html)
  tests/unit, tests/acceptance   18 unit + 7 acceptance tests
  tools/sync_session.py          inline/check script
  android/README.md              Android status (not implemented)
  eval/RESULTS.md                results (none yet)
  docs/KNOWN_LIMITATIONS.md      honest limits
  docs/PRODUCT_WORKFLOW.md       13-step flow with status
  CHANGELOG.md, NOTICE           history and third-party attribution
  .github/workflows/ci.yml       runs tests on push
  LICENSE                        MIT, code and docs of this repo only
  .gitignore                     blocks weights, recordings, secrets
  docs/
    IDEA.md                      competition idea brief
    TECHNICAL_ARCHITECTURE.md    modules, data flow, model and mobile plan
    FEASIBILITY_AND_RISKS.md     why pretrained, risks, evidence gates
    PRIVACY.md                   implemented vs intended privacy
    DEMO_SCRIPT.md               60-90 s judge script
    EVALUATION_PLAN.md           metrics and protocol (proposed, not measured)
    BUSINESS_AND_IMPACT.md       users, impact, viability, scope of involvement
    SCOPE_AND_STATUS.md          in/out of scope, per-feature status
    COMPETITION_ALIGNMENT.md     mapping to the judging rubrics
    ROADMAP.md                   day plan and path to Android
    ANDROID_PORT_PLAN.md         how the model gets onto the iQOO 16
    RELATED_WORK_AND_SOURCES.md  verified sources, prior art, open checks
    PUBLISHING.md                GitHub and Pages steps
    images/                      screenshots go here
  eval/                          metric code (WER, SI-SDR) and results template
  gate_test/                     Day-1 laptop experiment protocol
```

## Future development

Summary; detail in [docs/ROADMAP.md](docs/ROADMAP.md).

1. Run a pretrained AV-TSE checkpoint on a laptop with two overlapping speakers (the gate).
2. Build the Android app: camera, face selection, mic capture, playback.
3. Integrate and optimise the model; measure on the iQOO 16.
4. Evaluate with WER and SI-SDR on controlled mixtures, including Hindi-English.
5. Optional: captions, recording, speaker memory, wireless audio.

## Honesty and integrity statement

This repository contains no measured results, because none exist yet. Every metric in the docs is a **proposed** measurement. Numbers quoted from papers are attributed to those papers and were produced on the authors' hardware, not on a phone. We do not claim partnerships, customers or testimonials. The prototype's simulated elements are labelled in the interface.
