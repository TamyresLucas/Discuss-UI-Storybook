---
"@discuss-ds/ui": minor
---

`VideoPlayer`: the control bar is now laid over the video on a gradient scrim instead of a solid dark block, so the whole picture shows when the bar is hidden.

- New `controls="auto"` (`always` stays the default; `hover` is unchanged): the bar shows before the video starts, while it is paused or has ended, on pointer movement, on a tap and while keyboard focus is inside the player, and fades out 2.5 s after the last activity while the video plays (no fade under `prefers-reduced-motion`). A click on the video plays or pauses it; on touch the first tap brings the bar back and a second one plays or pauses. Space and K play or pause. `VIDEO_CONTROLS_IDLE_MS` exports the delay.
- New `seek?: 'free' | 'back'` (default `free`). With `back` the viewer can go back but never past the furthest point watched: the slider, the arrow keys and the browser's own controls stop there.
- New optional `labels` (`play`, `pause`, `seek`, `mute`, `unmute`, `volume`, `fullScreen`; type `VideoPlayerLabels`) to name the controls, e.g. translated. `VolumeControl` takes `labels` for `mute`, `unmute` and `volume`. The English defaults are unchanged.
- The "more" (…) button now renders only when `onMore` is given (before, it showed with no action).
