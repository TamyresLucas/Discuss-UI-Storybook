---
'@discuss-ds/ui': minor
---

ProjectSidebar: floating and collapsed, it opens as the full card over the page while the mouse is over it (mouse only, not touch), without pushing the page, and closes when the mouse leaves. It grows from the rail's size to the full card and shrinks back (width and height, 200ms with the motion tokens; instant with reduced motion); Expand at the top keeps it open. New `expandOnHover` prop (default `true`) turns this off. Collapsed and floating, the selected fill slides from the old item to the new one when the selection changes (200ms, motion tokens; none with reduced motion).
