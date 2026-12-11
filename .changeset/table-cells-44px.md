---
"@discuss-ds/ui": patch
---

Table (and DataTable): rows are now 44px, the header's height, even when a cell holds a tag, a small button or an avatar. Cells keep 6px above and below their content (was 12px) and centre it in the 44px row, so a 26px tag no longer stretches the row to 51px. Text-only rows look the same; taller content, such as wrapped text, still grows the row.
