---
"@discuss-ds/ui": patch
---

Storybook cleanup: remove the 36 placeholder-only stories (and the shared `Placeholder` and the empty `Files & Documents` / `Layout & Structure` sections), and collapse one-story-per-arg variants into a single `Variants` / `States` grid story per component using a new story-only `VariantGrid` helper. No component API changes.
