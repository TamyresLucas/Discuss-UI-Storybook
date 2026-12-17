---
'@discuss-ds/tokens': minor
'@discuss-ds/ui': minor
---

Table: a selected row has one colour, `table-row-selected`, everywhere: on a striped table's even rows and on row headers (oat or not) too. Removed the tokens that gave them their own shades: `--sys-color-table-row-selected-alternate`, `--sys-color-table-row-header-selected` and `--sys-color-table-row-header-selected-alternate` (and their `bg-table-row-…` utilities). Use `table-row-selected` instead.
