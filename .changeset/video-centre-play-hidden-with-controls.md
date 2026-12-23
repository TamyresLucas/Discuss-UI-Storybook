---
"@discuss-ds/ui": patch
---

VideoPlayer: play no longer shows twice. The large centre play button shows only while the video isn't playing and the control bar is hidden; whenever the bar is on screen, its own Play button is the only one. With `controls="always"` there is no centre button. With `controls="hover"` it hides while the pointer is over the player or focus is inside it. With `controls="auto"` the bar now also hides 2.5 s after the last activity while the video is paused, not started or ended (bringing the centre button back), and the pointer, a tap or keyboard focus brings the bar back as before.
