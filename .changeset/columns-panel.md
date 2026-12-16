---
'@discuss-ds/ui': minor
'@discuss-ds/tokens': minor
---

Add `ColumnsPanel`, a side panel that shows, hides and reorders a table's columns: a checkbox per column, drag or arrow-key reordering, locked columns and an optional badge per row. It holds no state, so it can drive a controlled `DataTable`'s `columnVisibility` and `columnOrder`.

Add the `sys.color.muted-soft` token (`bg-muted-soft`): a very light muted plum fill for a disabled or locked row (plum-muted-50; in dark mode, half of `muted` over the surface).
