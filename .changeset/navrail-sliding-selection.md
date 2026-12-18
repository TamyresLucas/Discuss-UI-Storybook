---
'@discuss-ds/ui': minor
---

NavRail: the selected square's fill is now one indicator drawn by the rail, which slides from the old item to the new one when the selection changes (200ms, `duration-base` / `easing-standard`; none with reduced motion). A `NavRailItem` used outside a `NavRail` still fills its own square. The collapsed docked `ProjectSidebar` (a NavRail) slides the same way.
