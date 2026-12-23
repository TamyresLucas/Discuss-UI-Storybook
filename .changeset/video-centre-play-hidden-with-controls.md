---
"@discuss-ds/ui": patch
"@discuss-ds/tokens": minor
---

VideoPlayer: play no longer shows twice. The large centre play button shows only while the video isn't playing and the control bar is hidden; whenever the bar is on screen, its own Play button is the only one. With `controls="always"` there is no centre button. With `controls="hover"` it hides while the pointer is over the player or focus is inside it. With `controls="auto"` the bar now also hides 2.5 s after the last activity while the video is paused, not started or ended (bringing the centre button back), and the pointer, a tap or keyboard focus brings the bar back as before.

VideoPlayer: the seek bar now passes the 3:1 contrast check for UI parts over any video. Its fill is light orchid (new token `media-progress`: orchid-100, orchid-950 in dark mode, where the scrim is light) instead of the accent, and the scrim behind the control bar is now a gradient of `primary` (deep plum; light plum in dark mode) instead of neutral grey, at least 80% up to the seek bar (it was 40% there). The large centre play button uses `primary` too. Measured: 4.5:1 or more against the track on a pure white frame (dark mode 5.6:1), where the accent fill measured 1.9 to 2.8:1. The slim progress line shown while the bar is hidden keeps the accent fill, which already passes (3.6:1 against its track).

Tokens: adds `--sys-color-media-progress` (Tailwind `bg-media-progress`).
