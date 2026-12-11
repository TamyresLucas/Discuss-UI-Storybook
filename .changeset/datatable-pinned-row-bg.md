---
"@discuss-ds/ui": patch
---

DataTable: a pinned row now takes the alternate background (`background`, the colour of a zebra table's even rows), including its pinned-column cells, to set it apart from the other rows. Because of that, `striped` is ignored when `enableRowPinning` is on, so zebra rows can't be mistaken for pinned ones.
