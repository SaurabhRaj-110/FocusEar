# If We Are Shortlisted: Execution Plan

Based on the official timeline (as shown on the event page, 15 Dec 2026). Re-check exact times, submission format and rules on the portal; anything marked **confirm** is not stated on the timeline graphic.

## 1. The timeline we plan around

| Step | Date | What happens | Our focus |
|---|---|---|---|
| 01 Register | Dec 9 to 15 | Team, track, idea submitted | Done: idea, repo, prototype link |
| 02 Shortlist | Dec 16 | About 300 builders (about 100 teams) go on | Read the announcement, confirm the next deadline |
| 03 Prototype | Dec 16 to 20 | Online. USD 50 AI credits and a mentor for each team | Prove extraction, build the phone shell, collect evidence |
| 04 Top 15 teams | Dec 22 | 15 teams go to the final | Submission is judged; prepare for either outcome |
| 05 The Finale | Dec 26 and 27, Bengaluru | 30 hours of building on the iQOO 16, then live pitches | Port and profile on the actual device, demo live |

Teams are 1 to 3 people. Credits are given in 2 rounds (confirm which). Finalists build on the iQOO 16, so we may not have that phone before Dec 26. Everything before then happens on whatever Android phone we can borrow, and must be labelled that way.

## 2. Principles (from the judging rubrics)

At the Final, 60 of 100 points reward what runs on the phone: working solution 30, AI and phone use 20, HackTracker performance and integrity 10. Round 2 puts the most weight on technical merit and feasibility (35). So:

1. Evidence beats polish. A short, honest working slice beats a wide simulated one.
2. Every claim maps to a log, recording or CSV row.
3. Nothing remote is called on-device. Hybrid is disclosed on screen and in the repo.
4. We do not claim to have invented AV-TSE. Our contribution is the measured Android integration, tap-to-switch workflow, privacy controls and evaluation we complete.

## 3. Day 0: Dec 15 to 16 (shortlist day)

- [ ] Read the shortlist email or portal message: submission format, deadline time, mentor assignment, credit instructions.
- [ ] Assign roles (section 7) and agree a single communication channel.
- [ ] Freeze the repo main branch; work on feature branches; commit often (a visible history supports integrity scoring).
- [ ] Book the mentor's first call. Bring the questions in section 8.
- [ ] Decide what the credits will be used for (section 9) before spending any.
- [ ] Gather: one or two Android phones with USB debugging, wired USB-C headphones, a laptop with a GPU if available, a quiet room and a noisy playlist for tests.

## 4. Prototype window: Dec 16 to 20

Each day has an exit criterion. If it is missed, apply the fallback, do not push on blindly.

### Dec 16: Gate 1, prove extraction on a laptop
- Follow `gate_test/README.md`. Run a pretrained AV-TSE checkpoint (first choice: Falcon-LRS2; code and weights stated as Apache-2.0 in its README, re-verify the model card; record repo commit and checkpoint revision).
- Record two overlapping speakers, produce output for Speaker A and Speaker B from the same mixture.
- Exit: audible, repeatable extraction plus the first SI-SDR and WER rows.
- Fallback: try the larger checkpoint or another dataset variant; improve mouth-crop preprocessing; if still failing, re-scope the claim to "integration in progress" and ask the mentor about alternatives.

### Dec 17: Android shell
- Kotlin app: rear-camera preview (CameraX), microphone capture, wired-headphone playback test, permissions and lifecycle.
- Face and mouth tracking with a mobile landmark model; stable IDs; tap to select.
- Exit: APK installs by `adb install`, shows live rear camera, selectable faces and a live mic level on a real phone.

### Dec 18: Inference path
- Export the audio and visual parts to a mobile runtime; verify outputs match the laptop on identical inputs before optimising.
- Build the model adapter, the A/V synchronisation (shared clock, clap-test offset) and window stitching.
- Exit: extracted audio audible from the app, even if slow. Record whether it runs on CPU, GPU or NPU, from the profiler, not assumption.
- Fallback: if export fails, test a second runtime or a smaller model; if the phone cannot keep up, document exactly what runs where (hybrid, disclosed) while continuing on-device work.

### Dec 19: Measure and harden
- Per-window compute, end-to-end delay, switch delay, memory, temperature over a sustained run.
- Implement target-lost behaviour from real tracking, not just the demo menu.
- Run the evaluation protocol (`docs/EVALUATION_PLAN.md`) on at least the synthetic mixes and a few staged real ones.
- Exit: first measured table, desktop and Android kept separate.

### Dec 20: Submit
- Update README, status table, limitations and results to match reality. Remove any claim without a measurement.
- Record a 60 to 90 second demo that is clearly labelled as a recording.
- Submit early, not at the deadline (confirm the exact time); verify the repo and links in a signed-out window.

## 5. Dec 21 to 25: between submission and the final

- **Dec 21:** rest, fix issues the mentor flagged, improve evidence, do not add features.
- **Dec 22:** Top 15 announced. Branch the plan below.
  - **If selected:** go to section 6 and start logistics and device preparation.
  - **If not selected:** document results and lessons in the repo, publish an honest write-up, and keep the project alive as a measured prototype.
- **Dec 23 to 25 (finalists):**
  - Travel and accommodation for Bengaluru; carry chargers, USB-C cable, wired headphones, adaptors.
  - Pre-build everything that does not need the iQOO 16: model files in the exact export format, an APK that runs on our test phone, a one-command install script.
  - Rehearse the pitch twice. Prepare a backup recording labelled as such.
  - Write the finale checklist and the profiling script so the 30 hours are spent building, not remembering commands.
  - Learn the iQOO 16 from public documentation: Android version, supported APIs, what the platform exposes for profiling (verify; do not assume NPU access).

## 6. The Finale: Dec 26 and 27, 30 hours on the iQOO 16

The official workflow is: pick model, quantise, adb install, profile, demo. Our hour plan (adjust to the actual schedule):

| Hours | Goal | Output |
|---|---|---|
| 0 to 2 | Unbox, enable USB debugging, `adb install` our existing APK, verify camera, mic, headphones, airplane mode | Screenshot or log proving the app runs on the iQOO 16 |
| 2 to 6 | Run the model on the device on CPU first; fix any operator or shape issues | First on-device extracted audio, with logged time per window |
| 6 to 12 | Try GPU or NPU delegates; confirm which actually executes; quantise and compare quality against full precision | Delegate evidence, quality-versus-speed table |
| 12 to 18 | A/V sync calibration on this phone; stabilise tracking; implement switch behaviour and target lost | Repeatable two-speaker tap-to-switch |
| 18 to 22 | Sustained run: ten minutes, temperature, memory, dropouts; fix the worst problem | Measured performance table |
| 22 to 26 | Evaluation on staged mixes with WER and SI-SDR; update docs and numbers | Results that match the demo |
| 26 to 28 | Freeze features; rehearse the live demo; record backup | Final build tagged in git |
| 28 to 30 | Buffer, charge, final check of airplane mode and headphones | Ready |

Rules for the weekend: sleep in shifts; one person owns the profiler log; no new features after hour 26; commit regularly.

### Live pitch outline (adapt `docs/DEMO_SCRIPT.md`, Script B)
1. The problem in one sentence.
2. Live: raw mixture, tap Speaker A, tap Speaker B, with the judge listening on wired headphones.
3. Show measured telemetry from the real log: compute time, delay, switch delay.
4. Show the target-lost state and say honestly what fails.
5. State exactly what is on-device, what was measured, and what is next.

## 7. Roles by team size

| Team of | Allocation |
|---|---|
| 1 | Sequence the work: model gate, then Android shell, then integration. Cut captions and recording completely. Lean on the mentor. |
| 2 | Person A: model, export, evaluation. Person B: Android app, tracking, audio and sync. Both: demo and documentation. |
| 3 | Add Person C: evidence, evaluation scripts, testing, docs, pitch and logs. |

## 8. Questions for the mentor (first call)

1. How hybrid processing is treated in scoring if full on-device inference is not achieved.
2. Whether iQOO 16 units or specifications are available before the finale, and which profiling tools and NPU APIs are supported.
3. Exact submission format, deadline time and what HackTracker measures for integrity.
4. Whether the USD 50 credits can be used for model hosting or only for development help.
5. Advice on a smaller or lower-latency model given the 0.7 to 0.8 s designed delay documented for Falcon on a laptop.
6. Which on-device runtimes other teams are succeeding with.

## 9. Using the AI credits (USD 50)

- Use them for development help: code review, debugging exports, writing tests, documentation.
- Do not use them to run the speech extraction remotely and then call it on-device. If any remote step is ever used for convenience during development, keep it out of the demo path and disclose it.
- Keep a short log of what was spent on what.

## 10. Decision gates and fallbacks

| Gate | Pass | If it fails |
|---|---|---|
| G1 (Dec 16) laptop extraction | Audible, repeatable | Try another checkpoint; re-scope claim; ask mentor |
| G2 (Dec 18) model runs inside the Android app | Extracted audio from the app | Second runtime or smaller model; disclose any hybrid |
| G3 (Dec 19) acceptable delay and stability | Measured, sustained | Shorter window, lower rate, narrower promise (listening aid and notes, not live lip-sync) |
| G4 (Finale hour 6) runs on the iQOO 16 | Logged on-device output | CPU-only path; present measured results as they are |

## 11. Integrity and evidence log

- Keep `eval/results_private/` runs and a short `EVIDENCE.md` (not committed if it holds recordings of people): date, commit, device, command, result.
- Screenshots and screen recordings are taken from real runs only.
- No fabricated percentages, partnerships or testimonials.
- Third-party results are attributed to their authors.

## 12. Success definition

- **Minimum credible:** the repo shows honest documentation, tested logic, and a measured laptop gate, with a clear on-device plan.
- **Strong:** the app runs the model on a phone and switches between two real speakers, with measured numbers.
- **Finale win condition:** the live demo on the iQOO 16 works, the numbers on screen match the logs, and every claim is true.
