---
'@discuss-ds/ui': minor
---

DataTable: `variant="card"` puts the toolbar, the table and the bottom bar in one bordered card (Figma: Respondents). The toolbar and bottom bar get padding and a divider, and the table drops its own border, so the header row runs to the card's edges with square corners. New `footerContent` prop for the left of the bottom bar, e.g. a row count. With row selection, each row's checkbox is now its row header (`TableHead scope="row"`), with a divider on its right that runs up through the select-all cell. Table: new `bordered` prop (default `true`) to turn off the table's own rounded border. The checkbox, expander and pin columns are square (44px, 32px when compact) with the control centred; in a sized table the last column takes any extra width. New `toolbarActions` prop for buttons on the right of the toolbar (e.g. Filters, Views); the Columns menu button now uses the columns icon.
