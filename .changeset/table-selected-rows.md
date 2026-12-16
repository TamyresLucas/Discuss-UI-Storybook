---
'@discuss-ds/tokens': minor
'@discuss-ds/ui': minor
---

Give selected table rows a background and document table header tones.

- Tokens: add the `sys.color.table-*` group: header, row, alternate row, hover, selected, selected on a stripe, the selected row header (the selected fill with 5% `accent-soft-foreground` over it) and the selected edge, in light and dark.
- `Table`: a new `headerTone="oat"` prop tints the column header row and row headers with the oat `table-header` background. `TableHead` takes `scope="row"` for a row header in the body, with a divider on its right; `divider` draws the same line on the column header above them.
- `TableRow`: a selected row now fills with `table-row-selected` (orchid-50), or `table-row-selected-alternate` (accent-soft; its row header the same with 5% `accent-soft-foreground` over it) on a stripe. Hover (`table-row-hover`) is orchid-200, darker than both. Hover still wins over a selected row.
- `Tag`: inside a `Table` (now marked `data-slot="table"`), a tag's border takes its text colour at 60%; elsewhere it keeps its light border.
- `DataTable`: pinned body cells take their row's background, so selection, hover and stripes show through them; pinned and sticky headers follow `headerTone`.
