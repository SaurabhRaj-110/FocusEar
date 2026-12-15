# Technical Architecture

Status key: **[built]** exists in the web prototype, **[sim]** simulated in the prototype, **[planned]** designed but not built.

## 1. System diagram

```
                         +----------------------+
 Camera ---------------> | Camera / Face        | --> face boxes, landmarks
                         | Detection   [sim:    |
                         | manual frames]       |
                         +----------+-----------+
                                    |
 Touchscreen (tap) -----> +---------v-----------+
                          | Speaker Selection    | --> target id, mouth crop stream
                          | and Tracking [built: |     (25 fps, 96x96 grayscale)
                          | manual select]       |
                          +---------+------------+
                                    |
 Microphone ------------> +---------v-----------+
   Audio Capture          | A/V Synchronisation  | --> aligned audio window + mouth clip
   [built: level only]    | [planned]            |
                          +---------+------------+
                                    |
                          +---------v------------+
                          | AV-TSE Model Adapter | --> estimated target speech
                          | [planned; stub only] |
                          +----+-------------+---+
                               |             |
                  +------------v--+     +----v---------------+
                  | Audio Output  |     | Captioning /       |
                  | [planned]     |     | Transcription      |
                  +------+--------+     | [sim: sample text] |
                         |              +--------------------+
                    Headphones
```

Cross-cutting: the **Privacy and Local Data Handling** module [built for the prototype: no network, no storage] gates every module that touches camera, microphone or recordings.

## 2. Modules

### 2.1 Camera and face detection
- **Job:** produce face boxes and mouth-region crops each frame.
- **Prototype:** browser `getUserMedia` preview; face frames placed manually.
- **Planned:** Android CameraX/Camera2 at a fixed 25 fps; landmark model (MediaPipe or ML Kit) to locate mouth regions; crop to 96x96 grayscale, which matches the input format of the Falcon runtime example.
- **Risks:** rolling shutter, auto-exposure flicker, profile views, masks.

### 2.2 Speaker selection and tracking
- **Job:** map a tap to a face track; keep identity stable across frames; support switching.
- **Prototype:** `faces[]` and `sel` state; tap selects, button cycles. 
- **Planned:** simple IoU/centroid tracker, re-association after brief loss, "target lost" state exposed to the UI.

### 2.3 Microphone and audio capture
- **Job:** capture mono 16 kHz PCM with timestamps.
- **Prototype:** `AnalyserNode` level display only. Echo cancellation and noise suppression are disabled in the request so the raw signal is shown.
- **Planned:** Oboe/AAudio, low-latency input, unprocessed audio source where available. Verify per device that "unprocessed" really is.

### 2.4 Audio-visual synchronisation
- **Job:** align audio samples to video frames on one monotonic clock; build model-ready windows.
- **Why it matters:** lip-conditioned models rely on time alignment (25 fps video vs 16 kHz audio = 640 samples per frame). A constant offset of a few frames can degrade extraction.
- **Planned:** timestamp both streams from the same clock, estimate and calibrate camera-to-mic offset per device, buffer to the model's window size.

### 2.5 AV-TSE model adapter
- **Job:** hide the model behind a stable interface so models can be swapped.
- **Planned interface (language-neutral):**

```
interface AvTseEngine {
  load(config): Promise<void>
  // audio: mono float32 16 kHz, mouth: N x 96 x 96 uint8 at 25 fps
  process(audioWindow, mouthClip, targetId): TargetSpeech
  reset()           // clear state on target switch if the model needs it
  stats(): { msPerWindow, backend }   // measured, never hard-coded
}
```

- **Reference model (to be verified in the gate test):** Falcon, an open-source causal AV-TSE model. Its public runtime example takes a 2 s mono 16 kHz mixture plus 50 mouth crops (96x96, 25 fps) and returns 2 s of target speech. Its published timing is on a desktop GPU, not a phone. See [RELATED_WORK_AND_SOURCES.md](RELATED_WORK_AND_SOURCES.md).
- **Alternative to evaluate:** a model designed for instant switching (Tap2Listen, preprint) if code and weights are available.

### 2.5.1 Latency budget (design, not measurement)
Total delay the listener hears is the sum of: camera-to-mic alignment buffering, model **algorithmic** window (a 2 s window with a hop implies the output lags by at least the hop plus compute), compute time, and audio output buffering. The algorithmic term can dominate, so the first question for any model is its windowing, not only its speed. Target values will be set after the gate test; none are claimed here.

### 2.6 Audio output
- Prototype: none (no playback).
- Planned: Oboe output to wired USB-C headphones for the lowest and most predictable delay. Classic Bluetooth audio commonly adds noticeable delay; LE Audio is a future option subject to device support.

### 2.7 Captioning and transcription
- Prototype: sample text, labelled **"Demo transcript"**.
- Planned (optional stretch): on-device recogniser run on the extracted audio. Captions are not required for the core demo.

### 2.8 Privacy and local data handling
- Permissions requested only when the user presses Start.
- No uploads, no analytics, no persistent storage; tracks stopped on exit.
- Details: [PRIVACY.md](PRIVACY.md).

## 3. Data flow, one step

1. Camera frame t arrives with timestamp.
2. Face boxes updated; the selected track's mouth crop is appended to a 25 fps buffer.
3. Microphone samples arrive in blocks with timestamps; appended to an audio ring buffer.
4. When both buffers cover the model window, the adapter receives (audio window, mouth clip).
5. Model returns target speech; the overlap-add/stitching step joins windows.
6. Output goes to the audio output module (and to captioning if enabled).
7. A tap sets a new target id; the tracker supplies that face's mouth crops; the adapter resets or re-conditions per model requirements.

## 4. Mobile deployment approach

Detailed in [ANDROID_PORT_PLAN.md](ANDROID_PORT_PLAN.md): choose checkpoint, export, quantise carefully (compare quality before/after), profile per delegate, fall back to a smaller window or model if needed.

## 5. Prototype to Android mapping

| Prototype piece | Android counterpart |
|---|---|
| `getUserMedia` video | CameraX/Camera2 |
| `AnalyserNode` level | Oboe input callback |
| `faces[]`, `sel` | Tracker + selection state in a ViewModel |
| Captions panel | Same UI fed by recogniser |
| Status tiles | Live stats from `AvTseEngine.stats()` |
