# We Are Shortlisted: Execution Plan

Based on the official timeline (as shown on the event page, 15 Dec 2026). Re-check exact times, submission format and rules on the portal; anything marked **confirm** is not stated on the timeline graphic.

## 16 December — Gate 1: Laptop Audio Extraction

### Tasks
- Follow the instructions in [`gate_test/README.md`](../gate_test/README.md).
- Run a pre-trained Audio-Visual Target Speaker Extraction (AV-TSE) model on a laptop. Prefer Falcon-LRS2, after checking its licence and model card.
- Use a mixed-audio input containing two speakers.
- Extract Speaker A and Speaker B as separate audio outputs.
- Listen to both outputs and confirm that the intended speakers are audibly separated.
- Run the evaluation to generate the first SI-SDR and WER results.

### Gate 1 Pass Criteria
- Both speakers are extracted audibly and reliably from the mixed input.
- The first SI-SDR and WER results are generated.

### If the Gate Is Not Passed
- Try alternative model(s).
- Narrow or amend the scope of claims to match what has actually been demonstrated.
- Seek mentor guidance where needed.

---

## 17 December — Android App Development

### Tasks
- Develop a native Android app using Kotlin.
- Use CameraX to display the phone's back-camera image.
- Implement audio recording and playback.
- Play recorded audio through wired earphones.
- Implement and check camera and microphone permissions.
- Handle the Android app lifecycle correctly.
- Add on-device face and mouth detection to identify visible faces.
- Allow the user to tap a face to select it.
- Maintain a consistent face ID across sessions.
- Display microphone volume.

### Pass Criteria
- Successfully install the app on a real Android phone using `adb install`.
- Run the app on the phone.
- Display the back-camera image and allow the user to tap and select faces.
- Show microphone volume.

---

## 18 December — Gate 2: Model on Mobile

### Tasks
- Export the model for mobile execution.
- Before optimisation, compare mobile outputs with laptop outputs using the same inputs and confirm that they match.
- Develop the model interface within the Android app.
- Synchronise audio and video, using clapping to establish the audio/video offset.
- Implement window stitching so processed windows form a continuous output.
- Profile execution and record whether the model uses CPU, GPU and/or NPU. Report only what the profiler confirms.

### Gate 2 Pass Criteria
- Audio is audibly extracted through the app on the mobile device, even if processing is slow.
- The execution hardware (CPU, GPU and/or NPU) is identified using profiler evidence, not assumptions.

### If the Gate Is Not Passed
- Try alternative model(s) and/or reduce the model size.
- Clearly declare any hybrid processing approach. Do not describe it as fully on-device processing.

---

## 19 December — Gate 3: Assess and Strengthen

### Tasks
- Measure processing time per window.
- Measure speaker-switching time.
- Monitor power usage and device temperature during prolonged operation.
- Implement target-loss behaviour using real face tracking, not only the sample menu.
- Run the evaluation process described in [`EVALUATION_PLAN.md`](EVALUATION_PLAN.md) on:
  - Synthetic data.
  - Manually prepared real data.
- Maintain separate records for desktop and Android measurements.
- Prepare the first assessment summary, including test conditions, results and limitations.

### Gate 3 Pass Criteria
- A first assessment summary is complete.
- Performance and reliability have been assessed using recorded measurements.
- Desktop and Android results are clearly separated.

### If the Gate Is Not Passed
- Consider shorter processing windows or a lower processing rate.
- Narrow the claims to match demonstrated performance (for example, listening assistance and notes rather than real-time lip synchronisation).
- Record limitations transparently.

---

## 20 December — Gate 4: Submission

### Tasks
- Update the repository README and relevant results tables.
- Document restrictions, limitations and any hybrid processing accurately.
- Ensure all reported figures are supported by measurements and logs.
- Create a **60–90 second demonstration video**, clearly labelled as a demonstration.
- Check that repository documentation, tables and video describe the same tested build and results.

### Gate 4 Pass Criteria
- README and results tables are updated.
- Restrictions and limitations are clearly stated.
- A 60–90 second demonstration video is ready.
- All claims are factual and supported by recorded evidence.

---

## Evidence and Integrity Requirements (16–20 December)

- Keep evaluation logs in `eval/results_private/`.
- Maintain a brief `EVIDENCE.md` record containing:
  - Date.
  - Git commit.
  - Device.
  - Command or test procedure.
  - Outcome.
- Use real data for screenshots and video recordings.
- Do not invent statistics, collaborations or customer statements.
- Credit third parties for their work and results.
- Do not add videos of people to Git if they contain private or sensitive material.

---

**Working Rule:** At the end of each day, record whether the gate passed. If it did not, follow the fallback actions for that gate and adjust project claims to reflect the demonstrated capabilities.
- **Strong:** the app runs the model on a phone and switches between two real speakers, with measured numbers.
- **Finale win condition:** the live demo on the iQOO 16 works, the numbers on screen match the logs, and every claim is true.
