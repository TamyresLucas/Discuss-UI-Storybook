---
'@discuss-ds/ui': minor
---

ProjectSidebar: floating and collapsed, it opens as the full card over the page while the mouse is over it (mouse only, not touch), without pushing the page, and closes when the mouse leaves. It unfolds from the rail's corner and folds back (200ms, the motion tokens; instant with reduced motion); Expand at the top keeps it open. New `expandOnHover` prop (default `true`) turns this off.
