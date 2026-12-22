---
"@discuss-ds/ui": patch
---

TabItem: clicking a tab no longer shows the keyboard focus ring. Radix focuses the tab on mousedown, and on a page's first click the browser counted that as keyboard focus. A clicked tab now shows only its selected state; Tab and the arrow keys still show the ring. Your own `onPointerDown`, `onKeyDown` and `onBlur` handlers still run.
