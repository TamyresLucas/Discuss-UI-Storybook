---
"@discuss-ds/ui": patch
---

DataTable: pinned columns now always show their edge line. A column pinned to the end (e.g. Amount) has a visible line on its left, and a column pinned to the start keeps its right line while the table scrolls sideways. Before, the end-pinned line was drawn off-screen and the start-pinned one scrolled away.
