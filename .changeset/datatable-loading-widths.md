---
"@discuss-ds/ui": patch
---

DataTable: columns keep the same width while `loading` and once the rows arrive. Any column that sets a `size` now fixes the table's column widths (as `enableColumnSizing` does), so placeholder rows no longer change the layout. Without sizes, widths still follow the content. A right-aligned column (e.g. an amount) also shows its loading placeholder on the right, where its values will be.
