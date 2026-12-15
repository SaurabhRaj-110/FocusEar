# FocusEar: Idea Brief

**Tagline:** Choose the Face. Focus on the Voice.
**Competition:** iQOO Builders Cup, India Edition. **Track:** Productivity.
**Round 1 scoring (25 each):** Innovation, Mobile relevance, Feasibility, Real-world impact.

## 1. One-line pitch

Point your phone at a group, tap the person you need to hear, and FocusEar plays their voice through headphones while reducing competing voices and noise.

## 2. Problem

Several people talking at once is a daily reality in meetings, lectures, interviews and fieldwork. Conventional noise cancellation removes steady background sound (fans, traffic) but cannot tell which human voice matters to the listener. Overlapping speech remains unintelligible, and the cost is practical:

- missed details and repeated questions;
- poor recordings, which produce poor transcripts and notes;
- fatigue from straining to follow one voice;
- exclusion from conversations for people who already find speech in noise difficult.

## 3. Target users

| Group | Situation | What they need |
|---|---|---|
| Students | Crowded classrooms, group study | Follow the lecturer or a classmate through chatter |
| Professionals | Open offices, clinics, service counters | Hear one person clearly among many |
| Journalists, researchers | Public-place interviews | A cleaner voice to listen to and, later, transcribe |
| People who struggle with speech in noise | Restaurants, transport hubs, gatherings | A supplementary aid using a phone and ordinary headphones |

FocusEar is a productivity and assistive-listening tool. It is not a medical device and not a replacement for hearing aids or professional care.

## 4. Solution

The user taps a face on the camera view. The app feeds the selected person's mouth movements and the microphone audio into an audio-visual target-speaker extraction model, then plays the estimated target speech. Tapping a different face switches the target.

Productivity outcome: fewer repeated questions, cleaner notes, less time lost to missed speech.

## 5. Why the phone is essential

- **Co-located sensors:** camera and microphone in one device allow lip video and audio to be synchronised locally.
- **Latency:** live listening cannot wait for a cloud round trip.
- **Privacy:** faces and private conversations should be processed locally.
- **Interaction:** the touchscreen is the natural way to choose a person.
- **Delivery:** the phone already drives headphones.

These are design arguments. The proof (running on the iQOO 16 within a usable delay) is part of the build plan, not a claim made today.

## 6. Innovation and differentiation (honest version)

Audio-visual target-speaker extraction is an active research area and camera-guided listening exists in research and in some products. FocusEar does **not** claim to have invented it. Recent work even targets exactly the tap-to-switch interaction (see [RELATED_WORK_AND_SOURCES.md](RELATED_WORK_AND_SOURCES.md)).

FocusEar's contribution is a **practical, accessible Android product experience**:

1. Fast, visual tap-to-select and tap-to-switch as the primary interaction.
2. Local-first processing designed around privacy and latency.
3. Evaluation in noisy Indian conversational settings, including Hindi-English speech, which published benchmarks cover little or not at all (to be confirmed by our own tests).
4. A productivity framing (notes, transcripts, fewer repeats) alongside accessibility.
5. Radical transparency about what is simulated vs measured.

## 7. Real-world impact

See [BUSINESS_AND_IMPACT.md](BUSINESS_AND_IMPACT.md) for beneficiaries, second-order effects, risks of harm and viability. In short: lower the cost of hearing one voice in a crowd, using hardware people already own.

## 8. Feasibility summary

- Start from an open-source pretrained AV-TSE checkpoint instead of training from scratch.
- Gate 1: prove extraction on a laptop with two overlapping speakers.
- Gate 2: prove it runs live on the phone, and measure it.
- Fallbacks and honest scoping if Gate 2 is slow: [FEASIBILITY_AND_RISKS.md](FEASIBILITY_AND_RISKS.md).

## 9. What exists today

An interactive prototype of the experience (`index.html`) with working camera preview, manual speaker selection and switching, a raw mic-level display, and a captions layout with sample text. Real extraction is not yet integrated. Details: [SCOPE_AND_STATUS.md](SCOPE_AND_STATUS.md).
