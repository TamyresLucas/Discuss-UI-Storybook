---
"@discuss-ds/ui": patch
---

Dialog: a dialog with no `DialogBody` (a header and a footer only, like a confirmation) no longer shows the border under the header or above the footer, so the description reads as the body. Dialogs with a body keep both borders. `DialogHeader`, `DialogBody` and `DialogFooter` now carry `data-slot` attributes.
