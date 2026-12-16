---
'@discuss-ds/tokens': minor
'@discuss-ds/ui': minor
---

Give selected table rows a background and document table header tones.

- Tokens: add the `orchid-75` primitive (halfway between orchid-50 and orchid-100), `sys.color.accent-subtle` (the lightest accent tint) and the `sys.color.table-*` group: header, row, alternate row, hover, selected, selected on a stripe, selected row header and the selected edge, in light and dark.
- `Table`: a new `headerTone="oat"` prop tints the column header row and row headers with the oat `table-header` background. `TableHead` takes `scope="row"` for a row header in the body.
- `TableRow`: a selected row now fills with `table-row-selected` (`table-row-selected-alternate`, orchid-75, on a stripe), lighter than hover. Hover still wins over a selected row.
- `DataTable`: pinned body cells take their row's background, so selection, hover and stripes show through them; pinned and sticky headers follow `headerTone`.
