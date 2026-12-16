---
"@discuss-ds/ui": minor
---

`ProjectSidebar` gets `variant="floating"`: a white card set into the page (a border all round, `radius-lg` corners, 4px padding and gaps, as tall as its items) with 36px rows. Collapsed, it is a card of 36px icon squares with no captions, each showing its label in a tooltip.

An `expandable` `SidebarNavItem` now opens and closes its group when clicked (Radix Collapsible; `expanded` / `defaultExpanded` / `onExpandedChange`), showing its pages, the new `SidebarNavSubItem`, in a bordered list under the row. In a collapsed sidebar a group shows as selected (`aria-current="true"`) while one of its pages is; uncontrolled, it starts open while it holds the selected page, so expanding the sidebar shows that page still selected.

`ProjectSidebar` gets `onCollapsedChange`: with it, the sidebar shows its own collapse control at the top, with a separator under it — a "Collapse" row when expanded, an "Expand" item in the rail's shape when collapsed.
