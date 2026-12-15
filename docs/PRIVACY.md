# Privacy

FocusEar handles faces and private conversations, so privacy is a design constraint, not an afterthought. This document separates what the prototype **does today** from what the finished product is **intended** to do.

## 1. Implemented in the current prototype (`index.html`)

| Behaviour | How it is true today |
|---|---|
| Permissions asked only when needed | The browser permission prompt appears only after the user presses **Start camera and mic** |
| No upload of camera or microphone data | The page contains no code that sends media or analysis anywhere; it makes no network requests of its own beyond loading its web font |
| No recording stored | Media is shown in the page or analysed as a live level; nothing is written to disk, storage or memory beyond the live stream |
| No analytics, trackers or accounts | None included |
| Stopping releases devices | **Stop** and leaving the Listen screen stop all tracks and close the audio context |
| Permission denial handled | Clear message with the fix; the demo scene keeps working |
| Simulation labelled | "Simulation: no speech is separated" badge; "Demo transcript" badge |

Notes: the page loads a web font from Google Fonts, which is a normal third-party request unrelated to media. Hosts (GitHub Pages or similar) may keep standard server logs.

## 2. Intended design of the finished app (not yet built or tested)

- Process camera and microphone on the device; no cloud inference in the default configuration.
- No audio or video saved unless the user explicitly starts a recording.
- Clear on-screen indicators while camera and microphone are active.
- Local-only captions by default.
- Face data used only for the live session; no face recognition or identity database, and no cross-session storage of faces.
- Minimal permissions; no network permission is needed for the core feature.
- If any hybrid or remote processing is ever used for a demo, it must be opt-in, disclosed on screen, and described in the submission.

## 3. What we do not claim

- We do not claim complete on-device processing until Gate 2 in [FEASIBILITY_AND_RISKS.md](FEASIBILITY_AND_RISKS.md) is passed.
- We do not claim legal compliance (for example with India's data-protection law) without legal review.
- We do not claim speakers other than the user consent to being listened to; use norms for recording in public and private spaces apply.

## 4. Responsible use

- FocusEar is for ordinary listening assistance, not covert surveillance.
- Do not use it to record people without appropriate consent where law or norms require it.
- Pair the product with plain guidance in onboarding.

## 5. Verification checklist for reviewers

- [ ] Open browser developer tools > Network while using the prototype: no media upload requests.
- [ ] Confirm the camera light turns off after pressing Stop.
- [ ] Search the source: no `fetch`, `XMLHttpRequest`, `WebSocket` or analytics calls.
