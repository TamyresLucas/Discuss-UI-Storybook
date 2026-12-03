---
"@discuss-ds/ui": patch
---

Storybook restructure: the sidebar is now Introduction / Foundations / Components / Patterns. New Introduction and Foundations pages (color, typography, spacing, radius & elevation, motion, icons) read from the tokens. Titles use the exported component name without aliases, and Button, Table, Tab Navigation and Project Sidebar are each one page (their Figma sub-frames and parts are stories there). Story IDs change. No component API changes.
