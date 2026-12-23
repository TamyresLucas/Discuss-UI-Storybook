---
"@discuss-ds/ui": patch
"@discuss-ds/tokens": minor
---

VideoPlayer: every colour of the controls now comes from a media token with its own light and dark value, each checked for contrast on the scrim in both modes. New tokens, named in shadcn's `X` / `X-foreground` pattern like the `sidebar-*` family: `media` (the scrim), `media-foreground`, `media-muted` and `media-muted-foreground`, `media-accent` (button fills and tracks), `media-primary` (the played part) and `media-indicator` (the slim progress line); Tailwind `bg-media`, `text-media-foreground` and so on. Renames `media-progress` (added in the last release, not adopted yet) to `media-primary`. Visible change: the total time is softer in light mode (60%, 5.6:1); in dark mode it stays at 80% (5.7:1), the lowest that passes there. Everything else looks the same.
