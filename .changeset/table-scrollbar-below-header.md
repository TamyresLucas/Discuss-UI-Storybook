---
"@discuss-ds/ui": patch
---

Table (and DataTable): the vertical scrollbar now starts below the header, so a sticky header never has the bar running beside it. Scrolling uses Radix ScrollArea: a 10px scrollbar with a `border`-coloured thumb (`input-muted` on hover), shown whenever the table overflows. When the rows overflow, the table keeps a 10px gutter on the right for the bar, so it never covers a cell, and the header's bottom line continues across the gutter. A left border separates the gutter from the cells. The same goes for the horizontal scrollbar: when the table scrolls sideways it gets a 10px gutter at the bottom, with a top border, instead of covering the last row. `containerClassName` and `containerRef` now apply to the scrolling element (Radix's viewport), so `containerClassName="max-h-96"` and virtualization or infinite scrolling keep working as before.
