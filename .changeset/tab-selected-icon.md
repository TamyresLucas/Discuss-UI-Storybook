---
"@discuss-ds/ui": minor
---

TabItem: new `icon` and `selectedIcon` props. `icon` sits before the label (or alone, in an icon-only tab), and `selectedIcon` replaces it while the tab is selected, e.g. the icon's filled version. Leave `selectedIcon` out when the icon has no filled version (like Code); the icon then stays the same. Tabs that pass their icon as children work as before.
