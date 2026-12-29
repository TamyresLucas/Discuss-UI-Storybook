---
"@discuss-ds/ui": minor
---

Question cards fit narrow columns. `QuestionHeader` and `QuestionEditorCard` wrap their tags and actions when they don't fit on one line. `StimulusCard` under 400px wide puts its thumbnail on top, whole, with the text below. `QuestionOptionEditor` has a new optional `wrap` that shows a long label on several lines until it is edited. Wider cards, and options without `wrap`, are unchanged.
