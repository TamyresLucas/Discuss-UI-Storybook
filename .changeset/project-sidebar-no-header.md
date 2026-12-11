---
"@discuss-ds/ui": minor
---

ProjectSidebar: the header is gone. **Breaking:** the `project` and `action` props are removed, along with the 64px header that showed the project's name and an action such as a collapse button. The project's name now lives in the top bar above the page, and the sidebar's section label and items start at the top. To update, stop passing `project` and `action`, and show the project's name in your top bar.

ProjectSidebar also gets a very light oat tint: the new `overlay-oat-5` token (oat-500 at 5%) laid over its surface.

New `collapsed` prop: the sidebar turns into the builder's secondary rail (`NavRail`, Figma "Design rail"), 64px wide with the same oat tint, and each `SidebarNavItem` becomes an icon square with its caption under it. The section label and the group carets are hidden while collapsed. You own the state and the control that toggles it (e.g. a button in the top bar).

NavRail (secondary): the selected item's square now has the same fill as a selected `SidebarNavItem`, `secondary` with the 5% dark overlay, so it stands out on the oat-tinted collapsed sidebar. This also applies to the builder's rail. Hovering it still shows the orchid fill.
