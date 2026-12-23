---
"@discuss-ds/ui": patch
"@discuss-ds/tokens": minor
---

VideoPlayer: every colour of the controls now comes from a media token with its own light and dark value, each checked for contrast on the scrim in both modes. New tokens: `media-scrim`, `media-foreground`, `media-foreground-muted`, `media-overlay`, `media-progress-line`, `media-progress-line-track` (with the existing `media-progress`); Tailwind `bg-media-*`, `text-media-*`. Visible change: the total time is softer in light mode (60%, 5.6:1); in dark mode it stays at 80% (5.7:1), the lowest that passes there. Everything else looks the same.
