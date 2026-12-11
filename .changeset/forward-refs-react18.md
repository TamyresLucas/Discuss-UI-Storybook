---
"@discuss-ds/ui": patch
---

`ChatOption` (action options), `DialogHeader`, `DialogBody`, `DialogFooter`, `MediaInfo`, `TableCellTwoLines`, `TopicCardMetaItem` and `TopicCardTag` now forward their `ref` with `React.forwardRef`, so a ref reaches their element on React 18 as well as React 19. Nothing changes in how they look or behave. The package's React peer range is now `^18.3.0 || ^19.0.0`.
