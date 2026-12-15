# Demo Script (60 to 90 seconds)

Two scripts: **A** for the current web prototype, **B** for the finale once the Android build exists. Do not present Script B as done until it is.

## Setup checklist
- Two teammates (Speaker 1 on the left, Speaker 2 on the right), about one metre from the phone.
- Wired headphones for the judge (Script B). Airplane mode ON for the finale to show local processing.
- Quiet fallback: a pre-recorded backup video, clearly labelled as a recording.
- Screen recording running as evidence.

## Script A: web prototype (about 75 s)

| Time | Say | Do |
|---|---|---|
| 0:00 | "In meetings, classes and interviews, people talk over each other. Noise cancellation can't tell whose voice you need." | Home page |
| 0:10 | "FocusEar lets you choose the face, then focus on the voice." | Point to the phone illustration |
| 0:20 | "Here is the listening screen. I start the camera locally; nothing is uploaded." | Try FocusEar > Start camera and mic |
| 0:30 | "Two people are in view. I tap Speaker 1." | Tap frame 1; target label updates |
| 0:40 | "Now Speaker 2 starts talking. One tap and the target switches." | Tap frame 2 or Switch speaker |
| 0:50 | "Captions follow the selected speaker. This text is a labelled demo; real recognition is not connected yet." | Toggle captions |
| 1:00 | "To be clear: this prototype shows the interaction. The extraction model is not integrated yet; our plan and evidence gates are in the repo." | Open Privacy / status table |
| 1:10 | "Why a phone: camera, mic, touch and AI hardware in one device, processed locally." | Back to Home |

## Script B: finale on the iQOO 16 (only if verified)

| Time | Say | Do |
|---|---|---|
| 0:00 | "Airplane mode is on. Everything you hear runs on this phone." | Show airplane icon, open app |
| 0:10 | "Two people talk at the same time. Raw microphone first." | Judge listens to raw mix |
| 0:25 | "I tap Speaker 1." | Judge hears Speaker 1 emphasised |
| 0:40 | "Now Speaker 2." | Tap; judge hears the switch |
| 0:55 | "Measured on this device: per-window compute and delay." | Show profiler HUD with real logged numbers |
| 1:10 | "We also measured intelligibility on our test mixes." | Show eval CSV results, only if they exist |

## If something fails
- Say what failed, show the backup recording (labelled), and move to the evidence in the repo. Never present a recording as live.

## Questions to prepare for
- "Isn't this what existing apps/phones do?" Answer: related products and research exist; our contribution is the tap-to-switch Android experience, local processing, and testing in Indian settings. See [RELATED_WORK_AND_SOURCES.md](RELATED_WORK_AND_SOURCES.md).
- "Does it run on the phone?" Answer with the current gate status, truthfully.
- "What if the face is hidden?" Known limitation; the UI shows a target-lost state.
- "Is it a hearing aid?" No; supplementary listening aid.

## Prepared answers for judges (truthful as of this build)
- **Genuinely innovative?** Not the AV-TSE technique. Our contribution is the Android product integration, accessibility workflow, privacy controls and evaluation we actually complete.
- **Versus Google Conversation Mode and HeardThat?** Not verified in this repo; confirm their current features before comparing. Our intended difference: tap-to-select on a rear-camera view, lip-conditioned extraction, local processing, measured results.
- **What has been demonstrated?** An interface prototype and tested state logic. No extraction yet.
- **Which model?** Candidate: Falcon-LRS2 (Apache-2.0 per its README). Not yet run by us.
- **Synchronisation?** Planned: one monotonic clock for camera and mic timestamps plus clap-test calibration. Not implemented.
- **Speaker turns away?** Target-lost state; the app never switches silently.
- **Local or remote?** Today nothing is processed or sent. The finished app is designed to be local; that must be shown on the phone in airplane mode.
- **Real latency?** Not measured. The reference model's designed delay on a laptop is about 0.7 to 0.8 s.
- **Hindi and English?** Untested.
- **Private conversations?** Permissions at session start, no upload, no storage by default; see PRIVACY.md.
- **First market?** Students and researchers in noisy classrooms and interviews (pilot-friendly, no clinical claims).
