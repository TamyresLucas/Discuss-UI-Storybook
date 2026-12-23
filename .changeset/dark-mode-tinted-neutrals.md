---
"@discuss-ds/tokens": minor
"@discuss-ds/ui": patch
---

Dark mode retuned to dark-UI standards. New primitive scale `plum-gray-50…950`: near-black greys with a slight plum tint, used for every dark surface, border and text instead of saturated purple. Raised layers get lighter (background < card < popover), text is off-white, the primary button is orchid-400 with plum text (hover orchid-300), the destructive button coral-400 (hover coral-300), ring and checked controls are orchid-400, status colours use their lighter steps, soft fills (tags, badges, alerts, table rows) are the hue mixed into the surface, hover overlays lighten, the modal scrim is darker and shadows are deeper. Media (video) controls now look the same in both themes. Every text pairing keeps 4.5:1 and every control 3:1. Light mode is unchanged.

Tooltip: the description and action of a detailed tooltip use the label colour (`text-label/80`, `/70`) instead of raw plum steps, so they're readable in dark mode (they were invisible there).

Storybook: the theme toolbar also sets `data-theme` on `<html>`, so dialogs, popovers and menus follow it.
