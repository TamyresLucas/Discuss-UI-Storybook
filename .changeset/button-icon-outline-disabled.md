---
"@discuss-ds/ui": patch
---

Button: a disabled outline button, with a label or icon-only, now looks exactly like a disabled icon-only primary one: the `border` colour, no fill and a `muted-foreground` icon, at full opacity. It used to also fade to 50% opacity, so it looked lighter than the primary one; the labelled outline button also had a darker `input-muted` border.

A disabled ghost button now shows the same `muted-foreground` text and icon at full opacity, still with no border or fill (it used to fade to 50%).
