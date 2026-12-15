# Competition Alignment

Scoring as shown on the official materials: **Round 1** (idea): Innovation, Mobile relevance, Feasibility, Real-world impact, 25 each. **Round 2** (prototype): Technical merit and feasibility 35, Innovation 20, Business viability 20, Phone readiness 15, Presentation 10. **Final** (on iQOO 16): Working solution 30, Use of AI and the phone 20, HackTracker performance and integrity 10, Innovation and track fit 15, Business viability 15, Pitch 10. (Confirm against the live event page.)

## Round 1

| Criterion | How FocusEar addresses it | Evidence in repo |
|---|---|---|
| Innovation | Visual tap-to-switch listening, honest prior-art positioning, Indian-conditions evaluation | IDEA.md, RELATED_WORK_AND_SOURCES.md |
| Mobile relevance | Camera, mic, touch, compute and audio output each have a job; local processing rationale | README, TECHNICAL_ARCHITECTURE.md |
| Feasibility | Pretrained model, evidence gates, risk register, fallback | FEASIBILITY_AND_RISKS.md, ROADMAP.md |
| Real-world impact | Named users and settings, productivity outcome, harm analysis | BUSINESS_AND_IMPACT.md |

## Round 2 and Final: what to demonstrate

| Rubric | Demonstrate | Status today |
|---|---|---|
| Working solution on iQOO 16 | Live camera selection, live mic, extracted speech, switching | Not yet (UI prototype only) |
| Use of AI and the phone | AV-TSE on device using camera + mic + touch + audio output | Planned; Gate 2 |
| HackTracker performance and integrity | Real profiler numbers, genuine build, no fabricated claims | Policy and templates ready |
| Innovation and track fit | Productivity framing, tap-to-switch, local-first | Documented |
| Business viability | Freemium, institutional pilots, partnerships (as hypotheses) | BUSINESS_AND_IMPACT.md |
| Pitch | 60-90 s demo script, honest status | DEMO_SCRIPT.md |

## The five-step "code it there, run it here" workflow

| Official step | FocusEar plan |
|---|---|
| Pick model | Evaluate open-source AV-TSE checkpoints (Gate 1); choose by quality and measured speed |
| Quantise | Test reduced precision; compare quality before/after on our mixes |
| adb install | Install the Android app on the iQOO 16 and verify camera, mic, audio out |
| Profile | Measure per-window compute, latency, memory, heat, delegate used |
| Demo | Two speakers, tap to switch, live, with telemetry from real logs |

## Integrity rules we follow

1. No number without a measurement row.
2. Simulation is labelled on screen.
3. Hybrid processing, if any, is disclosed.
4. Third-party results are attributed and not presented as ours.
5. No fake partnerships, users or testimonials.
