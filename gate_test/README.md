# Gate 1: laptop extraction test

Goal: prove, with evidence, that a pretrained audio-visual model can extract one speaker from a two-speaker mixture using that speaker's mouth crops. This must pass before investing in the Android UI. Nothing here has been run yet.

## Steps

1. Pick a checkpoint. Start with the open-source Falcon repo (https://github.com/JusperLee/Falcon, Apache-2.0 code). Read its README and the weight licence on the Hugging Face card first.
2. Install per its README (documented flow: clone the repo, `cd Falcon/studio`, `pip install -r requirements.txt`; Python 3.10-3.12; GPU optional).
3. Prepare inputs:
   - a 16 kHz mono mixture of two people talking at once (team members, with consent);
   - a mouth-crop array for the target person: 25 fps, 96x96 grayscale (`uint8`, shape `[frames, 96, 96]`). The repo documents the expected format; follow its preprocessing.
4. Run the documented whole-clip command (from its README):
   `python infer_file.py --audio mix.wav --mouth mouth.npy --out target.wav --model JusperLee/Falcon`
   Run again with the other person's mouth crops to get Speaker 2.
5. Listen to both outputs against the raw mix. Record observations.
6. Compute SI-SDR (if you have clean sources) and WER with `../eval/metrics.py`.
7. Time one window on your laptop to learn the compute order of magnitude (this is **not** a phone number).

## Record in a notes file (git-ignored data, commit only notes)

- checkpoint, commit hash, Python/PyTorch versions;
- input description and level of overlap;
- what you heard for target A and target B;
- metrics, with the exact commands;
- problems (preprocessing mismatches, artefacts, crashes).

## Pass / fail

- **Pass:** the selected speaker is clearly dominant and the output switches when the mouth crops switch.
- **Partial:** works on clean synthetic mixes but not on real recordings: note it and try the larger checkpoint or better crops.
- **Fail:** try another checkpoint before moving on. Do not proceed to Android on an unproven model.

Keep audio, video and weights out of git (`.gitignore` blocks them).
