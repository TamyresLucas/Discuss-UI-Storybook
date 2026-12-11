---
"@discuss-ds/ui": minor
---

DropdownMenu and Select: the selected option now has the same oat fill as the selected item in the side panel navigation (`bg-secondary` with the 5% dark overlay) and the regular `surface-foreground` text in semibold; options that aren't selected use the support-text colour, `secondary-muted-foreground`. Hovering any option, selected or not, shows the orchid hover fill; its text takes the ghost button's hover text colour (`accent-soft-foreground`). In Select, the check mark now sits on the right of the selected option. In both, options are 4px apart (DropdownMenu's options inside a group used to touch).

SidebarNavItem (ProjectSidebar) matches: items that aren't selected use `secondary-muted-foreground`, the selected item is semibold `surface-foreground` on its oat fill, and hovering the selected item now shows the orchid hover too.

TabNavigation (filter variant): unselected tabs are now regular weight in `secondary-muted-foreground`, the support-text colour, matching the menus and the side nav. The selected tab keeps its label weight and the regular text colour. Hovering any filter tab, selected or not, now shows the dropdown's hover: the orchid `accent-soft` fill with `accent-soft-foreground` text (unselected tabs used to only turn their text orchid). The underline variant gets the same hover, selected or not. The toggle variant has no fill on hover: an unselected tab's icon or label goes from the lighter grey to the regular text colour.

TabItem: new `tooltip` prop, shown in the design system's Tooltip on hover and keyboard focus, e.g. to name an icon-only toggle tab.
