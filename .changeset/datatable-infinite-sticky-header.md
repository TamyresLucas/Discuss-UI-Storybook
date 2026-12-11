---
"@discuss-ds/ui": patch
---

DataTable: with infinite scrolling (`onLoadMore`), the header now stays in view while the rows scroll, as it already did with virtualization and row pinning. Pass `stickyHeader={false}` to turn it off.
