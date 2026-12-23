---
"@discuss-ds/tokens": minor
---

Dark mode: the roles that are plum-muted in light mode (`muted`, `muted-foreground`, `border`, `input`, `input-muted`) now take a light plum-muted tint instead of neutral grey, from a new primitive scale `plum-muted-dark-300…800` (OKLCH chroma 0.04–0.055). Contrast is unchanged (muted text 8.2:1 on cards, checkbox borders 3.5:1). `muted` sits a touch above `popover`, so muted fills (switch tracks, code blocks) now show inside menus and selects. Surfaces, body text and secondary fills stay neutral, as in light mode. Light mode is unchanged.
