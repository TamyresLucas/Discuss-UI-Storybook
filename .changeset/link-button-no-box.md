---
"@discuss-ds/ui": minor
---

`Button` `variant="link"` now has no box of its own at any size: no height, minimum width or padding (before, it took the size's height and 16px side padding). A link now sits inline in a sentence and lines up with the text around it, so the `className="h-auto p-0"` many callers added can be removed. Check links that relied on the old padding for spacing.
