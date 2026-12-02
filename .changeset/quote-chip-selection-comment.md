---
"@discuss-ds/ui": minor
---

New `QuoteChip`: a quoted reference (reply arrow, the quoted item or selected text cut with an ellipsis, an optional "With reply" tag via `hasComment`, and a remove button via `onRemove`). `ChatInput` gets a `quotes` slot that stacks them above the attachments and text; quotes count as something to send.

New `SelectionComment`: a popover with a one-line "Add a comment" field and a send button, anchored to a trigger element (`children`) or a rectangle such as a text selection (`anchorRect`). `onSubmit(comment)` fires with an empty or filled comment and closes it; Escape or a click outside closes it.

`ChatInput` now hides its placeholder while attachments or quotes are shown, and an empty `attachments` array no longer counts as something to send.
