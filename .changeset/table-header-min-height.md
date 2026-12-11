---
"@discuss-ds/ui": patch
---

Table (and DataTable): the header row is now as tall as a row's minimum height, 44px (`h-11`), instead of 40px. Header and body cells share that minimum, so a header with its 16px label line no longer sits shorter than a row of 20px body text. Rows with taller content (e.g. a tag) still grow. DataTable's `estimateRowHeight` default goes from 40 to 45 to match a real row (44px plus its 1px line).
