---
"@discuss-ds/ui": minor
---

ProjectSidebar: the header is gone. **Breaking:** the `project` and `action` props are removed, along with the 64px header that showed the project's name and an action such as a collapse button. The project's name now lives in the top bar above the page, and the sidebar's section label and items start at the top. To update, stop passing `project` and `action`, and show the project's name in your top bar.

ProjectSidebar also gets a very light oat tint: the new `overlay-oat-10` token (oat-500 at 10%) laid over its surface.
