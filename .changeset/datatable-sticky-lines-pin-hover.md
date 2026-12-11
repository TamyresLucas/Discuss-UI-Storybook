---
"@discuss-ds/ui": patch
---

DataTable: the line under the sticky header and the lines of pinned rows stay visible while the table scrolls (they used to stay behind at the rows' place in the grid). An unpinned row's pin button now shows only when the row is hovered or the button has keyboard focus; a pinned row's filled pin is always shown. New `line-b` / `line-t` utilities draw a 1px border-coloured line inside a cell.
