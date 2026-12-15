# Roadmap

Dates are the planned prototype window (confirm with the official schedule). Each step has an exit criterion so progress is evidence-based.

## Phase 0: done
- Idea submitted; interactive UI prototype; documentation set.

## Phase 1: prove extraction (planned Dec 16)
- Follow [gate_test/README.md](../gate_test/README.md) to run a pretrained AV-TSE checkpoint on a laptop.
- Exit: audible target extraction on two overlapping speakers, saved with notes, plus first SI-SDR/WER rows. If it fails, switch checkpoint before touching Android.

## Phase 2: build the Android shell (planned Dec 17)
- Camera preview, face tracking, tap selection, microphone capture, playback with a pass-through test.
- Exit: app installs via adb on the iQOO 16 and shows live camera and mic levels.

## Phase 3: integrate inference (planned Dec 18)
- Wire the adapter ([TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md)), buffer A/V windows, stitch output, test target switching.
- Exit: extraction audible in the app (even if slow).

## Phase 4: optimise and profile (planned Dec 19)
- Export, quantise, choose delegate, reduce window if needed; profile.
- Exit: logged compute time, delay, memory, heat.

## Phase 5: test, record, submit (planned Dec 20)
- Realistic noise tests, evaluation CSV, demo recording, final README update with real status.
- Exit: every claim in the repo matches a measurement.

## After the prototype
- Hindi-English test set and per-device calibration.
- Captions, optional recording, active-speaker hint.
- Study user feedback in classroom or clinic pilots.
- Licence review and model options for any commercial path.
- Wireless low-latency audio support when hardware allows.

## Cut list (in order, if time runs out)
1. Captions. 2. Recording. 3. Automatic target suggestion. 4. Polish animations. Never cut: Gate evidence, honest labelling, the switch demo.
