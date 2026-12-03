---
"@discuss-ds/ui": minor
---

`SelectionComment` gets an optional `requireComment` prop: Send stays disabled, outlined like `ChatInput`'s send, until a comment is typed, and `onSubmit` receives the trimmed comment. Without it nothing changes: an empty comment can still be sent.
