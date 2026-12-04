---
"@discuss-ds/ui": patch
---

InlineEdit: `multiline` text now uses the body text style (`text-body-base`: 16px, 28px line height) while showing and while editing, instead of the input value style (20px line height), so longer text reads with more room. Single-line InlineEdit keeps `text-ui-input-value`, and a `textClassName` with a text style (such as `text-heading-h4` on question text) still wins.
