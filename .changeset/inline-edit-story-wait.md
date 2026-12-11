---
"@discuss-ds/ui": patch
---

InlineEdit: the "Changed while open" story's test now waits for the open field to take the outside value instead of checking at once, which raced and failed in CI. The component itself is unchanged.
