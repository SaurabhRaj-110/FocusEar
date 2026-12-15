# Evaluation Plan

**Everything here is a proposed measurement. No results exist yet.** Results will be recorded in `eval/results_template.csv` (copy it, never overwrite the template) and only then quoted anywhere else.

## 1. Principles

- Measure on the actual target device for anything about speed, delay, memory, battery or heat.
- Use the same test mixtures for baseline (raw mix) and FocusEar output.
- Publish the protocol with the results so they can be reproduced.
- Report failures and ranges, not just best cases.

## 2. Test material

| Set | Content | Purpose |
|---|---|---|
| A: Synthetic mixes | Two known clean speech recordings summed at chosen levels (so a clean reference exists) | Objective separation metrics |
| B: Staged real mixes | Two people speaking at once, recorded by the phone camera and mic | Realistic behaviour |
| C: Noise conditions | Mixes A/B plus cafe, traffic or classroom noise at stated levels | Robustness |
| D: Language | English, Hindi, Hindi-English mixed, with accents of our team | Generalisation check |

Consent: record only team members or people who agree. Keep recordings out of the repo (`.gitignore` blocks audio and video).

Reference transcripts: team members read fixed scripts so the ground-truth text is known.

## 3. Metrics

| Metric | Definition | How measured | Where |
|---|---|---|---|
| Speaker extraction quality | SI-SDR improvement (dB) of the output over the raw mix, against the clean target | `eval/metrics.py si_sdr` on Set A | Laptop and phone output |
| Intelligibility | Word error rate of a fixed offline speech recogniser on raw mix vs extracted output, against reference transcripts | `eval/metrics.py wer`; same recogniser and settings for both | Sets A-D |
| Overlapping speech | Same metrics at stated overlap ratios (for example full overlap vs partial) | Vary mixing | Set A/B |
| Background noise | Same metrics at stated signal-to-noise levels | Add noise to Set A | Set C |
| Target-switching delay | Time from tap to the output following the new speaker | Record screen+audio, mark tap time and the first window where the new target dominates | On device |
| End-to-end audio latency | Speaker's sound to the sound reaching the headphones | Loopback test: a click at the mic, record headphone output on a second device, compare timestamps | On device |
| Per-window compute time | Model run time per window | Logged inside the app with a monotonic clock | On device |
| CPU/GPU/NPU use | Which delegate runs and how busy | Android profiling tools; confirm delegate use | On device |
| Memory | Peak and steady memory | Profiler | On device |
| Battery drain | Percentage per fixed duration, screen and headphones fixed | Same procedure each run, repeated | On device |
| Temperature | Skin/device temperature and throttling over 5+ minutes | Device temperature readout or thermal API logs | On device |
| Failure behaviour | Face lost, turned away, speaker leaves | Scripted trials, pass/fail notes | On device |

## 4. Protocol sketch

1. Fix the recogniser model, settings and normalisation before testing.
2. Generate Set A mixes with a script, record levels.
3. Run raw mix and FocusEar output through the same recogniser; compute WER and SI-SDR.
4. Repeat each condition at least three times; record mean and spread.
5. Run device tests in airplane mode, battery above a stated level, device cooled to a similar starting temperature.
6. Save logs and screen recordings; link them from the results table.

## 5. Reporting template

State for every number: device, build, model checkpoint, window settings, test set, number of runs, date. If a metric was not measured, write "Not measured".

## 6. Acceptance for claims

| Claim | Requires |
|---|---|
| "Extracts the selected speaker" | Gate 1 evidence (audio + metrics) |
| "Runs on the iQOO 16" | Gate 2 checklist items 1-6 in FEASIBILITY_AND_RISKS |
| "Improves intelligibility" | WER drop on Sets A-C with the protocol above |
| "Works for Hindi-English" | Set D results; otherwise say "evaluated" or "untested" |
| Any number in a pitch | A row in the results CSV |
