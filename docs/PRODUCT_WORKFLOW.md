# Product Workflow

Rear camera faces the group; the screen faces the user, so the user can see people and tap one. The front camera is an optional alternative.

| Step | What the user/app does | Status |
|---|---|---|
| 1 | Open FocusEar | IMPLEMENTED BUT NOT FULLY TESTED |
| 2 | Tap Start listening | IMPLEMENTED BUT NOT FULLY TESTED |
| 3 | Camera and mic permissions requested at that moment | IMPLEMENTED BUT NOT FULLY TESTED |
| 4 | Rear camera activates | IMPLEMENTED BUT NOT FULLY TESTED |
| 5 | Faces detected and tracked with stable identities | NOT IMPLEMENTED (manual frames) |
| 6 | User taps a face to select | IMPLEMENTED AND TESTED (state logic) |
| 7 | Mouth-region crops for the selected face | NOT IMPLEMENTED |
| 8 | Microphone captures the mixture (raw level shown) | IMPLEMENTED BUT NOT FULLY TESTED |
| 9 | Audio and video synchronised | NOT IMPLEMENTED |
| 10 | AV-TSE model extracts the selected speech | NOT IMPLEMENTED |
| 11 | Output to headphones | NOT IMPLEMENTED |
| 12 | Tap another face to switch | IMPLEMENTED AND TESTED (state logic; no audio effect yet) |
| 13 | Report target change and delay | IN DEVELOPMENT (change is logged; delay not measurable without a model) |

Failure handling: see the 13 states in `src/session.js` (`MSG`). The app never silently switches to another person and never plays audio it did not extract.
