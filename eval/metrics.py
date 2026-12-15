"""Evaluation helpers for FocusEar. Pure Python + NumPy; no results are bundled.

Usage:
  python metrics.py selftest
  python metrics.py wer "reference text" "hypothesis text"
  python metrics.py sisdr clean.wav estimate.wav     (needs: pip install soundfile numpy)

SI-SDR improvement = si_sdr(estimate, clean) - si_sdr(mixture, clean).
"""
import re
import sys

import numpy as np


def si_sdr(estimate, reference, eps=1e-8):
    """Scale-invariant signal-to-distortion ratio in dB (higher is better)."""
    estimate = np.asarray(estimate, dtype=np.float64)
    reference = np.asarray(reference, dtype=np.float64)
    n = min(len(estimate), len(reference))
    estimate, reference = estimate[:n], reference[:n]
    estimate = estimate - estimate.mean()
    reference = reference - reference.mean()
    scale = np.dot(estimate, reference) / (np.dot(reference, reference) + eps)
    target = scale * reference
    noise = estimate - target
    return 10 * np.log10((np.dot(target, target) + eps) / (np.dot(noise, noise) + eps))


def _normalise(text):
    text = text.lower()
    text = re.sub(r"[^\w\s']", " ", text)
    return text.split()


def wer(reference, hypothesis):
    """Word error rate = (substitutions + deletions + insertions) / reference words."""
    ref, hyp = _normalise(reference), _normalise(hypothesis)
    if not ref:
        raise ValueError("reference is empty")
    d = list(range(len(hyp) + 1))
    for i, r in enumerate(ref, 1):
        prev, d[0] = d[0], i
        for j, h in enumerate(hyp, 1):
            cur = min(d[j] + 1, d[j - 1] + 1, prev + (r != h))
            prev, d[j] = d[j], cur
    return d[len(hyp)] / len(ref)


def _selftest():
    rng = np.random.default_rng(0)
    clean = rng.standard_normal(16000)
    assert si_sdr(clean, clean) > 60, "identical signals should score very high"
    noisy = clean + 0.5 * rng.standard_normal(16000)
    assert si_sdr(noisy, clean) < si_sdr(clean + 0.1 * rng.standard_normal(16000), clean)
    assert wer("the cat sat", "the cat sat") == 0
    assert abs(wer("the cat sat", "the bat sat") - 1 / 3) < 1e-9
    assert wer("a b", "") == 1.0
    print("selftest passed")


if __name__ == "__main__":
    if len(sys.argv) >= 2 and sys.argv[1] == "selftest":
        _selftest()
    elif len(sys.argv) == 4 and sys.argv[1] == "wer":
        print(f"WER = {wer(sys.argv[2], sys.argv[3]):.3f}")
    elif len(sys.argv) == 4 and sys.argv[1] == "sisdr":
        import soundfile as sf
        c, _ = sf.read(sys.argv[2]); e, _ = sf.read(sys.argv[3])
        print(f"SI-SDR = {si_sdr(e, c):.2f} dB")
    else:
        print(__doc__)
