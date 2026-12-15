# Known Limitations

## Product and prototype
- No speech extraction exists. Demo mode is a simulation; Live capture shows camera and raw mic level only.
- Faces are not detected automatically. Users place frames by hand (browser model files cannot be loaded on the host used for the published demo). A frame means "selected by the user", not "speaking".
- No audio-video synchronisation, no headphone routing, no captions from real recognition.
- The failure messages other than camera/microphone denial and "no model" are previews, not detections.
- Headphone disconnect detection is best-effort: it relies on the browser's output-device list, which not all browsers expose.
- Web prototype only. It is not evidence of Android readiness.

## Model and latency (from the reference model's own documentation, checked 15 Dec 2026)
- Falcon performs windowed inference on the latest 2 s of audio and video, with a 0.5 s hop; its README says it is not a native streaming model and describes a designed delay of about 0.7 to 0.8 s on a laptop, with each hop recomputing the full window. Phone behaviour is unknown.
- A delay of that size can make the heard voice lag the speaker's lips. This is a core product risk, not a detail. Mitigations to test: smaller model or window, models designed for low latency, using the feature for listening and notes rather than live lip-synced conversation.
- Falcon's README reports laptop timings (Apple Metal and CPU) and its paper reports a desktop GPU. We have no phone numbers.

## Speech and environment
- Pretrained checkpoints are trained on LRS2, LRS3 or VoxCeleb2 style data. Hindi, Hinglish and Indian-accent performance is untested.
- Turned-away faces, masks, hands over the mouth, poor light, small faces and speakers outside the camera view will degrade or break lip-conditioned extraction.
- Rear-camera face size at conversational distance may be small; the mouth crop resolution needs testing.

## Privacy and legal
- The privacy page describes the prototype's real behaviour only. "On-device" is an intended design, not a tested fact.
- No legal review (for example under India's data-protection law) has been done.

## Evidence
- No measured performance, accuracy, latency, battery or thermal figures exist.
- This environment could not reach huggingface.co, so no pretrained weights were downloaded and no reference inference was run.
