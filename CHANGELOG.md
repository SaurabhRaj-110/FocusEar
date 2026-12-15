# Changelog

## 0.2.0 - judge-focused upgrade
- Rear camera is now the default (`facingMode: environment`); front camera is an optional switch; preview is mirrored only for the front camera.
- Demo mode and Live capture mode are separate, each with an unmistakable banner. Live capture never shows extraction output; it states "AV-TSE model not connected".
- Two audio panels: real "Microphone input" meter (with silent and clipping warnings) and "AV-TSE output", which shows no waveform because no model exists.
- Face frames are labelled as manually placed; selected is not described as speaking. Labels use text plus an orange outline, not colour alone.
- 13 failure states with what happened and what to do. Camera/mic denial and the live-mode "no model" state are real; the others are previewed from a demo-only menu. Target-lost never auto-selects another person.
- Pause/resume and an immediate Stop. 44 px minimum touch targets; aria labels on frames, status and alerts.
- Session logic extracted to `src/session.js` (single source of truth, inlined into `index.html` by `tools/sync_session.py`).
- Tests: 18 unit tests on session logic, 7 acceptance tests that drive the real page in jsdom. CI workflow added.
- Docs: added KNOWN_LIMITATIONS, PRODUCT_WORKFLOW; corrected latency expectations using Falcon's own documentation; status labels standardised.

## 0.1.0
- First prototype, documentation set, evaluation helpers.
