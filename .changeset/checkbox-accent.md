---
'@discuss-ds/ui': minor
---

Checkbox: checked and indeterminate boxes use the `accent` fill (orchid-500) across the app. Inside a Table they keep the darker `accent-foreground` (orchid-600), so a ticked row stands out against the light plum selected-row fill. Disabled checkboxes no longer fade to 50%: they use muted plum (`input-muted` border, and fill when ticked), and CheckboxField's label turns `muted-foreground` instead of fading.
