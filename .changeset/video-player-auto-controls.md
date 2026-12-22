---
"@discuss-ds/ui": minor
---

`VideoPlayer`: the control bar is now laid over the video on a gradient scrim instead of a solid dark block, so the whole picture shows when the bar is hidden.

- New `controls="auto"` (`always` stays the default; `hover` is unchanged): the bar shows before the video starts, while it is paused or has ended, on pointer movement, on a tap and while keyboard focus is inside the player, and fades out 2.5 s after the last activity while the video plays (no fade under `prefers-reduced-motion`). A click on the video plays or pauses it; on touch the first tap brings the bar back and a second one plays or pauses. Space and K play or pause. `VIDEO_CONTROLS_IDLE_MS` exports the delay.
- New `seek?: 'free' | 'back'` (default `free`). With `back` the viewer can go back but never past the furthest point watched: the slider and the arrow keys stop there, and a seek in the browser's own player (e.g. iPhone full screen) is sent back to it.
- A large centred play button (56px) shows over the video whenever it isn't playing (before it starts, paused, ended, or when autoplay was blocked). It is hidden from screen readers and the tab order; the bar's Play button stays the accessible one.
- The `<video>` has `playsInline`, so phones play it in the page instead of jumping to full screen; the full-screen button still opens it.
- New optional `labels` (`play`, `pause`, `seek`, `mute`, `unmute`, `volume`, `fullScreen`; type `VideoPlayerLabels`) to name the controls, e.g. translated. `VolumeControl` takes `labels` for `mute`, `unmute` and `volume`. The English defaults are unchanged.
- The "more" (…) button now renders only when `onMore` is given (before, it showed with no action).
