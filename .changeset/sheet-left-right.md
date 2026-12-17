---
"@discuss-ds/ui": minor
---

New `Sheet` (also called side drawer): a full-height panel that slides in from the left or right edge (`side="left" | "right"`, default right), with `SheetHeader`, `SheetTitle`, `SheetDescription`, `SheetBody` (scrolls), `SheetFooter`, `SheetTrigger` and `SheetClose`. On Radix Dialog: focus trapped, Escape or a click outside closes it, a corner close button (`closeLabel`, `hideClose`). No dark scrim: the page stays visible and a drop shadow separates the panel; slides in with the motion tokens, still under reduced motion.

Fix: `Select` and the `DateTimePicker` calendar open their list above dialogs, drawers and sheets (layer 40, was 20, under their layer 30), so they can be used inside one.
