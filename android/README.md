# Android (not implemented)

No native Android code exists yet. The web prototype in `../index.html` shows the interaction only and is **not** evidence of Android readiness: a browser cannot run the final audio path, and a laptop model run says nothing about the iQOO 16.

Planned structure and steps: [../docs/ANDROID_PORT_PLAN.md](../docs/ANDROID_PORT_PLAN.md). Required modules and their web-prototype counterparts: [../docs/TECHNICAL_ARCHITECTURE.md](../docs/TECHNICAL_ARCHITECTURE.md).

Milestones that must be demonstrated on the phone (each with logs): rear-camera preview, stable face tracking with timestamped mouth crops, microphone capture, on-device model inference, low-latency wired-headphone playback, permission and lifecycle handling, performance monitoring.
