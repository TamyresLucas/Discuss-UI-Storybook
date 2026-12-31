---
"@discuss-ds/tokens": patch
"@discuss-ds/ui": patch
---

VideoPlayer: the large play button is near-black in light mode too, and denser (80%, was 60%), so its white icon keeps over 10:1 on any video frame and it no longer looks washed-out purple on a light one. It has the thin light edge in both modes. New token `--sys-color-media-control`; `--sys-color-media-border` is no longer transparent in light mode.

VideoPlayer: one tap on the large play button plays the video on touch screens. With `controls="hover"` it did nothing, and with `"auto"` it only brought up the controls, because the press hid the button before the tap counted.
