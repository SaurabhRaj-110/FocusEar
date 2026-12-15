# Evaluation tools

No results are included. `results_template.csv` is an empty table with the columns every reported number must have. Copy it to `results_private/` or a new file for real runs.

```bash
pip install numpy soundfile
python metrics.py selftest     # checks the metric code on synthetic signals
python metrics.py wer "reference words" "recogniser output"
python metrics.py sisdr clean.wav estimate.wav
```

- **WER:** run the same fixed speech recogniser on the raw mix and on FocusEar output, then compare each against the reference transcript.
- **SI-SDR:** needs a clean ground-truth recording of the target (Set A in [../docs/EVALUATION_PLAN.md](../docs/EVALUATION_PLAN.md)). Report the improvement over the raw mix.
- Put audio under `eval/data/` (git-ignored). Do not commit recordings of people.
