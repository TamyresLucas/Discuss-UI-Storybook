---
"@discuss-ds/ui": patch
---

`VideoPlayer` with `controls="auto"`: while the control bar is hidden, a slim progress line (4px, the slider's accent fill on the muted track, no scrim) runs along the bottom edge of the video and follows the playback time. It fades out when the bar shows (no fade under `prefers-reduced-motion`), and is hidden from screen readers and clicks; the bar's slider stays the accessible control.
