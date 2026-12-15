# Feasibility and Risks

## 1. Why a pretrained model, not training from scratch

- Audio-visual extraction models are trained on large audio-visual speech corpora with long GPU runs. A hackathon window of days cannot reproduce that.
- Open-source checkpoints exist (see [RELATED_WORK_AND_SOURCES.md](RELATED_WORK_AND_SOURCES.md)), so the project's risk moves from "can we train it" to "can we integrate and run it on a phone".
- The product contribution (interaction, integration, evaluation in our setting) does not require a new architecture.
- Training data licences are restrictive in places (one related dataset is limited to non-commercial research), another reason to reuse rather than retrain.

## 2. The two evidence gates

| Gate | Question | Pass condition | Evidence to keep |
|---|---|---|---|
| 1 (laptop) | Does a pretrained checkpoint extract one speaker from a two-speaker mixture using that speaker's mouth crops? | Target audibly dominant; clear difference when switching target; measured SI-SDR gain or WER drop on our test mixes | Input/output audio, notes, metric CSV |
| 2 (phone) | Does it run live on the iQOO 16 with usable delay, memory and heat? | Measured per-window compute and end-to-end delay acceptable for conversation; stable over a sustained session | adb/profiler logs, screen recording |

Until Gate 2 passes, **no document or slide may say FocusEar runs in real time on-device.** Until Gate 1 passes, the story is "integration in progress".

## 3. Model integration challenges

- **Input format:** the reference runtime expects 16 kHz mono audio and 25 fps 96x96 grayscale mouth crops in 2-second clips. Our crops must match its preprocessing (alignment, crop scale, normalisation).
- **Environment:** research runtimes target Python/PyTorch (CUDA, Apple Metal, CPU). Android needs an exported graph and a mobile runtime; operator support is the usual blocker.
- **Visual backbone:** some pipelines use a separate frozen lip-reading backbone that must be exported too.
- **Licensing:** code licence, weight licence and dataset licence can differ. Check each before any commercial claim.
- **State:** streaming models carry hidden state; a target switch may need a state reset or re-conditioning, which affects switch delay.

## 4. Mobile inference challenges

- Operator coverage and dynamic shapes on NPU/GPU delegates; silent fallback to CPU can hide slowness. Profile per delegate.
- Quantisation can reduce quality, especially for audio regression; compare before/after on our own mixes.
- Memory for model plus buffers plus camera pipeline.
- Sustained load causes thermal throttling, so a short demo can look better than minute five.
- Device-specific camera and audio behaviour on the iQOO 16 must be tested on the device.

## 5. Audio-video synchronisation

Camera frames and microphone blocks have independent clocks and latencies. Plan: timestamp both from one monotonic clock, measure a fixed offset (clap test: record a sharp clap on camera and mic and compare), then compensate. Expect per-device calibration.

## 6. Latency and thermal limits

- **Algorithmic latency:** a model that consumes 2-second windows cannot respond faster than its window/hop design allows, whatever the hardware. Read the model's windowing before promising "live".
- **Switch delay:** time from tap to the output following the new speaker; measured separately from steady-state latency.
- **Output path:** wired headphones avoid typical wireless audio delay.
- **Thermal:** measure temperature and throttling over at least five continuous minutes.

## 7. Risk register

| # | Risk | Likelihood | Impact | Mitigation | Fallback |
|---|---|---|---|---|---|
| R1 | Model quality poor on our real mixes | Medium | High | Gate 1 early; try second checkpoint | Narrow scope to two clear speakers, report honestly |
| R2 | Model too slow or too large on phone | Medium-High | High | Smaller checkpoint, shorter window, quantise, delegate tuning | Hybrid demo (laptop or edge host) clearly labelled, with the on-device path shown as in progress |
| R3 | Export/runtime incompatibility | Medium | High | Early export test of the exact checkpoint | Alternative runtime or model |
| R4 | A/V misalignment | Medium | Medium | Clap calibration, shared clock | Manual offset slider in a debug menu |
| R5 | Face not visible, turned, masked | High | Medium | Surface "target lost" state | Keep last-known state briefly, then pass-through or mute by user setting |
| R6 | Poor results on Hindi-English or accented speech | Medium | Medium | Test on our own recordings | Report as limitation, do not claim support |
| R7 | Thermal throttling | Medium | Medium | Profile, lower frame/window rate | Shorter sessions; document |
| R8 | Licence blocks commercial use | Medium | Medium | Read licences up front | Restrict to research/demo; plan alternative model |
| R9 | Privacy concern around filming people | Medium | High | On-device processing, no storage by default, visible camera indicator | Audio-only fallback mode is out of scope for now but noted |
| R10 | Schedule too short | High | High | Gates, cut scope (captions, recording) | Demo the strongest verified slice |
| R11 | Over-claiming | Medium | High | Honesty rules; claims only from measurements | Remove claim |

## 7.1 Ethical risks

- Recording or amplifying people's speech without their awareness: design for visible use, no default recording, and clear user guidance.
- Misuse for eavesdropping: keep range and use consistent with ordinary listening devices; do not market covert use.
- Over-trust: users may assume extracted speech is complete or accurate; the UI and docs state it is an aid.

## 8. What must be demonstrated before claiming on-device execution

1. The model file runs inside the Android app on the iQOO 16 (not a laptop, not a server).
2. Airplane mode on, camera and microphone live, extraction audible.
3. Per-window compute time and end-to-end delay measured and logged.
4. Delegate actually used (CPU/GPU/NPU) confirmed from the profiler, not assumed.
5. Sustained run of several minutes with temperature and memory recorded.
6. A repeatable demo with two real speakers and a tap switch.

Only after all six can the words "runs on-device" appear.

## 9. Fallback positioning

If on-device inference is not ready: present the working UI, the laptop evidence from Gate 1, the measured phone profile of whatever part does run, and an exact description of what is hybrid. Event rules reportedly allow hybrid prototypes; confirm on the official page and label clearly.
