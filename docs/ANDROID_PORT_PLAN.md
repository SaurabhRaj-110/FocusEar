# Android Port Plan (iQOO 16)

Not started. This is the sequence for turning the prototype into a running phone app.

## 1. Choose the model (pick model)
- Candidates: an open-source causal AV-TSE checkpoint (for example Falcon, Apache-2.0 code; verify weight licence), and any switching-optimised model whose code and weights are actually available.
- Compare on our mixes: quality (SI-SDR, WER) and parameter count, plus its window/hop design (algorithmic latency).

## 2. Export
- Export the audio and visual parts to a portable graph (ONNX or LiteRT-compatible).
- Fix input shapes (2 s window, 50 mouth frames, 96x96) or per-step streaming shapes.
- Verify the exported model matches the original on the same inputs before going further.

## 3. Quantise (make it fit)
- Try FP16, then INT8 where supported. Keep audio pre/post-processing in float.
- Compare quality against FP32 on Set A; keep the lightest variant that still passes our quality bar.

## 4. App skeleton
- Kotlin app, CameraX or Camera2 preview at a fixed rate.
- Face and mouth tracking, tap-to-select, ViewModel state.
- Oboe/AAudio mic capture and playback; wired USB-C headphones for the demo.
- Shared monotonic clock for audio/video timestamps; clap-test calibration.

## 5. Install (adb install)
- `adb install -r app-debug.apk`, then verify permissions, camera, mic, audio out, airplane mode.

## 6. Profile (tune it there)
- Log per-window model time and total pipeline delay in-app.
- Use Android profiling tools for CPU/GPU/NPU use, memory and thermals.
- Confirm which delegate really executes the model; check for silent CPU fallback.
- Try a smaller model or shorter window if the budget is missed.

## 7. Demo
- Run live, two speakers, tap switch, with telemetry shown from real logs.

## 8. Fail-safes
- Debug menu: A/V offset slider, window size, model variant.
- Pass-through mode if the model stalls, with an on-screen indicator.
- Clear "target lost" state when no face is visible.

## 9. Definition of done
All six items in section 8 of [FEASIBILITY_AND_RISKS.md](FEASIBILITY_AND_RISKS.md) are satisfied and logged.
