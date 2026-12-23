---
"@discuss-ds/ui": patch
"@discuss-ds/tokens": minor
---

VideoPlayer: the seek bar's played part is light orchid (new token `media-progress`: orchid-100, orchid-950 in dark mode, where the scrim is light) instead of white, and the scrim behind the control bar is a gradient of `primary` (deep plum; light plum in dark mode) instead of neutral grey, 80% up to the seek bar. The large centre play button uses `primary` too, and the control bar's buttons use a light orchid overlay (`accent-soft` at 12%, 20% on hover for Play) instead of white; icons keep 6.5:1 or more on them. Measured: the fill keeps 4.5:1 or more against the track on a pure white frame (5.6:1 in dark mode), above the 3:1 needed for UI parts; white time text and icons reach 12:1 (8.4:1 on the grey).

Tokens: adds `--sys-color-media-progress` (Tailwind `bg-media-progress`).
