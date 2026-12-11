---
"@discuss-ds/ui": patch
---

DataTable: pinned rows now stick where they actually fit — under the header (filter row included) and the pinned rows above, measured from the rendered sizes instead of assumed row heights. Rows taller than the minimum (a tag, wrapped text) no longer overlap the pinned row below them, and a change to the table's row or header size can't leave pinned rows under the header again.
