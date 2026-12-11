---
"@discuss-ds/ui": patch
---

DataTable: column structure is now marked with borders.

- A column that merges rows (`spanRows`) has a right border on every cell, so the rows beside a merged cell read as belonging to it.
- A header group (e.g. "Details" over Role and Status) is marked by a left and right border down every row, from the header to the footer.

There's no border at the table's own edges, and where one group ends and the next begins there's a single line.
