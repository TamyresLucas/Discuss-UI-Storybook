---
"@discuss-ds/ui": minor
---

ChatChoices: the last option has no bottom line. New `ChatCheckboxOptions` for multiple choice always ends with "All of the above": checking it checks every enabled option and calls `onSubmit` after `submitDelay` (2000ms), unless an option is unchecked first.
