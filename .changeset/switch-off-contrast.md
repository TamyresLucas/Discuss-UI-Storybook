---
"@discuss-ds/ui": patch
"@discuss-ds/tokens": patch
---

Switch: the off track uses `input` instead of `muted`, so it is easy to see in light and dark mode (3.4:1 and 3.5:1 against a card; it was 1.5:1 and 1.2:1). The size and the on state are unchanged.

VideoPlayer: the area behind a video, seen while there is none or beside one of another shape, is the page background (`background`) instead of the light purple `accent-soft`.

VideoPlayer in dark mode: the fade behind the controls and the large play button are near-black instead of purple (`--sys-color-media` is `plum-gray-950` in dark), and the play button has a thin edge from a new token, `--sys-color-media-border` (transparent in light mode, which is unchanged).
