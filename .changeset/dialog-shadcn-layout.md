---
'@discuss-ds/ui': minor
'@discuss-ds/tokens': minor
---

Dialog: shadcn's layout. The card drops its border and shadow for one hairline ring, so its edge no longer reads as doubled. Padding moves onto the card with a 16px gap between sections, the header loses its divider, and the footer keeps a full-width top border, with or without a body.

The overlay is now a grey scrim that blurs the page behind it, from two new tokens: `--sys-color-scrim` (black-950 at 20%, utility `bg-scrim`) and `--sys-blur-xs` (4px, utility `backdrop-blur-xs`). Tailwind's built-in blur scale is reset so only token-backed blurs generate.
