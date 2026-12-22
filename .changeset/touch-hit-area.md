---
"@discuss-ds/ui": patch
---

Touch screens: icon-only `Button`s (`size="icon"`, 40px, and `size="icon-sm"`, 32px) now take taps across a 44×44px area centred on them, the minimum touch target, through an invisible `::after` on `pointer: coarse`. They look the same, and nothing changes with a mouse. Icon-only buttons are now `position: relative` on every pointer (a `className` with `absolute`, `fixed` or `sticky` still replaces it), and their `::after` is taken on touch screens.

`Input size="sm"` uses 16px text on touch screens (14px with a mouse, as before), so iOS Safari no longer zooms the page in when it gets focus. `Input` at the default size and `Textarea` were already 16px.
