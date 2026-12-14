---
"@discuss-ds/ui": minor
---

Button: new optional `filled` prop. Icon-only destructive (`size="icon"` or `"icon-sm"`) still drops its fill and tints the icon by default; with `filled` it keeps the red fill instead, for an action that must read as the strongest on screen, such as ending a call. At 40px it is a circle, like icon-only primary. Other variants and sizes ignore it.
