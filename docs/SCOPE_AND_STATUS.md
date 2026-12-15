# Scope and Status

## 1. In scope (core)

1. Tap-to-select and tap-to-switch a target speaker from the camera view.
2. Audio-visual extraction of the selected speaker using a pretrained model.
3. Playback through headphones.
4. A transparent evaluation (WER, SI-SDR, latency, resources).
5. Honest documentation of what is built, simulated and missing.

## 2. Stretch scope

- Live captions on the extracted audio.
- Recording the extracted speech on explicit user action.
- Automatic target suggestion (centre-of-frame or active-speaker hint).
- Saved speaker preferences within a session.

## 3. Out of scope (for this round)

- Training a new AV-TSE model.
- Clinical or hearing-aid claims, medical certification.
- Cloud inference as the default path.
- Face recognition or identity storage.
- iOS app, wireless low-latency audio engineering, multi-camera setups.
- Accounts, payments, analytics.

## 4. Feature status (authoritative)

| Feature | Status | Where |
|---|---|---|
| Landing page | Working | `index.html` |
| Listening screen layout | Working | `index.html` |
| Camera preview (permission-gated) | Working | `index.html` |
| Manual speaker frames, select and switch | Working | `index.html` |
| Raw mic level visualisation | Working | `index.html` |
| Captions toggle and panel | Working (sample text) | `index.html` |
| Listening state / AI status | Simulated | `index.html` |
| Demo transcript | Simulated | `index.html` |
| Face detection and lip tracking | Not integrated | planned |
| AV-TSE inference | Not integrated | planned |
| Extracted-audio playback | Not integrated | planned |
| Speech recognition | Not integrated | planned |
| Android app | Not started | planned |
| Evaluation results | Not measured | `eval/` template only |

## 5. Definitions

- **Working:** runs for real in the prototype.
- **Simulated:** shows the intended state without real processing; labelled in the UI.
- **Not integrated / not started:** absent.
- **Not measured:** no data exists.
