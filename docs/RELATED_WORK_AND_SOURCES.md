# Related Work and Sources

Checked on 15 Dec 2026 via web search. "Verified" means the source page was found and the statement below matches it. Anything not verified is listed at the bottom as an open check. Re-verify before quoting in a pitch.

## Verified

### Falcon (open-source causal AV target-speaker extraction)
- Paper: *Efficient Streaming Audio-Visual Target Speaker Extraction for Real-World Acoustic Scenes*, Sang, Li, Li, Huang, Hu (NeurIPS 2026 poster; arXiv 2610.32749).
- Code: https://github.com/JusperLee/Falcon, described as Apache-2.0 licensed code.
- Weights: Hugging Face `JusperLee/Falcon` (paper model; 0.5 M trainable parameters plus a frozen visual encoder) and `JusperLee/Falcon-Big` (12.35 M total parameters).
- Public runtime example: 2 s mono 16 kHz mixture + 50 grayscale 96x96 mouth crops (25 fps) -> 2 s of target speech. Runs on Apple Metal, NVIDIA CUDA or CPU per its README.
- Reported timing in the paper's poster: 2 s audio + 50 video frames, batch 1, on an RTX 3090 GPU. **No phone measurement is reported.** Treat phone feasibility as unknown.
- The related RealSSA-Real dataset card limits use to non-commercial research. Check the weight licence on the Hugging Face model card before any commercial plan.


### Falcon: facts checked in its own repository (15 Dec 2026, commit 398f922)
- README states code and released weights are Apache-2.0; LRS2, LRS3, VoxCeleb2 are subject to their own licences. Re-check each Hugging Face model card.
- Checkpoints listed: Falcon (`falcon.pt`, 11.72 M parameters including the visual backbone), Falcon-Big (12.35 M), **Falcon-LRS2** (`falcon-lrs2.pt`, 11.72 M), Falcon-LRS3, Falcon-VoxCeleb2. Exact version to record at integration time: repo commit plus the Hugging Face revision hash.
- Studio design (its own README): latest 2 s window, 0.5 s hop, designed delay about 0.7 to 0.8 s, windowed inference that recomputes the full window each hop (not native streaming). On an Apple M5 Pro a 2 s window took about 0.12 s on Metal and about 0.65 s on CPU. No Android port is documented.
- Studio bundles MediaPipe face landmarker components for mouth cropping, a useful reference for our tracking module.
- Not done: weights could not be downloaded here (huggingface.co unreachable), so no reference inference was run.

### Tap2Listen (tap a face, switch target)
- Preprint: *Tap2Listen: Instant Target Switching for Streaming Audio-Visual Speaker Extraction* (Sungkyunkwan University; listed on arXiv 2610.36643, submitted Oct 2026).
- Claims, as stated by the authors: selecting a face conditions only the decoder, so a switch needs a short re-projection; improved SI-SNRi on LRS3-2mix over a baseline; reported to run in real time on a single CPU core; per-frame and switch timings given at p95.
- These figures are the authors' results on their hardware. Whether code and weights are released is **not verified**.
- Implication: the tap-to-switch interaction is not new in research. We position FocusEar as a product and deployment contribution.

### Online audio-visual autoregressive speaker extraction
- Pan et al., Alibaba Tongyi Lab, Interspeech (arXiv 2506.01270): online AV extraction with a lightweight visual frontend; studies a change of target speaker.

## Open checks (not verified here)
- Existing consumer products that do camera-guided speech focusing (for example phone "conversation" features and third-party hearing apps): confirm exact features and availability before naming them in the pitch.
- Falcon weight licence terms on the Hugging Face model cards.
- Whether Tap2Listen releases code or weights.
- iQOO 16 specifications (NPU, thermal behaviour) and supported Android/NN APIs.
- Official hackathon dates, rules on hybrid prototypes and scoring weights: confirm on the event page.

## How to cite in submissions
Name the paper and repository, state what it reports, and state plainly that FocusEar's own measurements are separate and (if absent) not yet measured.
