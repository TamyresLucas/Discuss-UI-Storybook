---
"@discuss-ds/ui": minor
---

Three additions, nothing changed for existing callers:

- **`DiffText`** (new): a proposed change to a text, read in place. `mode="words"` (default) strikes removed words in the destructive foreground and shows added words in the success foreground; `mode="whole"` strikes the old text and shows the new one after it, in the `accent` or `success` tone.
- **`ChatInput`**: optional `onAttach` shows an attach button (paperclip + visible word, as tall and round as Send) at the left of the actions row; `attachLabel` sets its text (default "Attach") and `attachAriaLabel` a fuller accessible name.
- **`InlineNumberEdit`** (new): a number edited in place, with `InlineEdit`'s read state showing the value and a short unit (`readUnit`), opening a `NumberInput` stepper. `size="sm"` is 24px tall in the caption style to sit beside a tag; `icon` adds a leading icon.
