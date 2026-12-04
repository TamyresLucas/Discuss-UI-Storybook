---
"@discuss-ds/ui": minor
---

`InlineEdit` takes an optional `labelledLines` prop (multiline only): a value written as labelled lines ("Goal: …", "Tone: …") reads as a bulleted list with each label in bold. Marks keep their underline, hover highlight and card inside the list; editing stays the plain text, and text that isn't labelled lines reads as before. Nothing changes for fields that don't set it.
