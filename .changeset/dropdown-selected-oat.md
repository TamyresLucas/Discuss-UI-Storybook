---
"@discuss-ds/ui": patch
---

DropdownMenu and Select: the selected option now has the same oat fill as the selected item in the side panel navigation (`bg-secondary` with the 5% dark overlay) and the regular `surface-foreground` text in semibold; options that aren't selected use the support-text colour, `secondary-muted-foreground`. Hovering any option, selected or not, shows the orchid hover fill; its text takes the ghost button's hover text colour (`accent-soft-foreground`). In Select, the check mark now sits on the right of the selected option. In both, options are 4px apart (DropdownMenu's options inside a group used to touch).
