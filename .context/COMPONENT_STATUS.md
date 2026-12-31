# Component Status

The tracking source of truth for every component in `packages/ui`. Keep this in
sync with each component's `.stories.tsx` tags (see
[STORYBOOK_RULES.md](./STORYBOOK_RULES.md)) — the tag and this table should
never disagree.

**Lifecycle stages:** `Planned` → `In Progress` → `Review` → `Stable` →
`Deprecated`. A component moves from `Review` to `Stable` with the design
sign-off in [STABLE_SIGNOFF.md](./STABLE_SIGNOFF.md), once it meets the
accessibility requirements in
[ACCESSIBILITY_GUIDELINES.md](./ACCESSIBILITY_GUIDELINES.md) (automated a11y
checks clean, keyboard walk, focus management). Screen-reader testing is
recommended but no longer required for `Stable` (see
[DECISIONS.md](./DECISIONS.md), 2026-12-07).

**Counts** are worked out from the rows below on the Storybook page
(Introduction / Component Status); they aren't kept by hand here, so two PRs
never conflict over them. `Planned` means not built yet, with no story until it
is (see [STORYBOOK_RULES.md](./STORYBOOK_RULES.md)). Every component built by
2026-12-07 (the rows below plus those under **Also added**) was signed off
together as `Stable` that day; from then on a new component starts at `Review`
and goes through the weekly sign-off. The original Storybook scaffold
(`Example/Button`, `Header`, `Page`) has been removed — it predated this
taxonomy and was never part of it.

**Dropped from the plan** (2026-12-07, already covered): 63 Card Container (the `Card` component, row 30, with its padding and sections), 69 Link Action (`Button` `variant="link"`, which has no box of its own since 0.50.0), 72 Skeleton Line (a shape of 38 Skeleton, not its own component). **Changed:** 5 Project Switcher is now a persistent **Top Bar** holding the project's name and switcher; it is no longer in the project's side navigation, so `Project Sidebar` can leave its header out. See [DECISIONS.md](./DECISIONS.md), 2026-12-07.

**New dependency:** `@tanstack/react-table` (^9.3.1) and `@tanstack/react-virtual` (^3.14) for `DataTable` — see [DECISIONS.md](./DECISIONS.md). `@phosphor-icons/react` (Figma's icon set) and `react-day-picker` (Calendar — there is no Radix calendar primitive) were added to `packages/ui`.

**Also added** (Figma components outside the original 76-row queue, all at `Stable`): `Toggle (Menu)` (Buttons & Actions); `Inline Edit` (click-to-edit text; no shadcn or Figma original), `Numerical Input`, `Input with Action`, `Calendar`, `Date & Time Picker` and the shared `Field` wrapper (Forms & Data Entry); `Table Column` (cell-type story for Table, Data Display); `DataTable` (TanStack-powered table over `Table`: sorting, selection, pagination, visibility, pinning, sizing, resizing, ordering, filtering with faceting, grouping, aggregation, expanding, row pinning, cell selection and spanning, grouped headers, server-side data, virtualization, infinite scrolling, editable cells, density; Data Display); `Toast Inline` (in Overlays & Feedback); `Question Types` — `Question Card`, `Question Header`, `Question Option` (+ Other / editor row), `Open End Answer`, `Rating Scale`, `Rank List`, `File Upload`, `Media` (video player, image preview, thumbnails), `Stimulus Card` (image or video attached to a question, with the AI moderator's caption), `Question Type Icons`, `Question Editor Card`, `Question Nav Item`; `Stat Card` (Data Display); `File Attachment`, `Ask AI Toggle`, `Topic Card`, `Project Selector`, `Chat Choices` and `Ask AI Input` (Conversation & AI Chat). Toast is built on Radix Toast, not the `sonner` package the name suggests.

**Earlier dependency:** `react-hook-form` (^7.88.0) was added to `packages/ui`
to build `Form` — the first component whose upstream shadcn source isn't a
pure `radix-ui` wrapper. See [DECISIONS.md](./DECISIONS.md) if this needs a
recorded rationale.

---

## Components / Navigation

| # | Component | Source | Stage |
|---|---|---|---|
| 1 | Org Rail (App Sidebar): `NavRail` | Custom | Stable |
| 2 | Icon Button | shadcn | Planned |
| 3 | Project Sidebar | Custom | Stable |
| 4 | Sidebar Nav Item | Custom | Stable |
| 5 | Top Bar (with the project switcher) | Custom | Planned |
| 6 | Breadcrumb | shadcn | Planned |
| 7 | Tab Navigation | shadcn | Stable |
| 8 | Tab Item | shadcn | Stable |
| 9 | Collapsible | shadcn | Planned |
| 10 | Command Palette | shadcn | Planned |
| 11 | Sheet (Side drawer, left and right) | shadcn | Stable |
| 12 | Scroll Area | shadcn | Planned |

## Components / Actions

| # | Component | Source | Stage |
|---|---|---|---|
| 13 | Button (Primary) | shadcn | Stable |
| 14 | Button (Secondary) | shadcn | Stable |
| 15 | Button (Icon-only) | shadcn | Stable |
| 16 | Button (Small – Reaction) | shadcn | Stable |
| 17 | Toggle (Switch) | shadcn | Stable |

## Components / Forms

| # | Component | Source | Stage |
|---|---|---|---|
| 18 | Search Bar | Custom | Stable |
| 19 | Text Input | shadcn | Stable |
| 20 | Textarea | shadcn | Stable |
| 21 | Checkbox | shadcn | Stable |
| 22 | Select (Dropdown) | shadcn | Stable |
| 23 | Label | shadcn | Stable |
| 24 | Radio Group | shadcn | Stable |
| 25 | Form | shadcn | Stable |
| 26 | Slider | shadcn | Stable |

## Components / Data Display

| # | Component | Source | Stage |
|---|---|---|---|
| 27 | Table | shadcn | Stable |
| 28 | Table Header Row | shadcn | Stable |
| 29 | Table Row | shadcn | Stable |
| 30 | Card | shadcn | Stable |
| 31 | Session Card | Custom | Planned |
| 32 | Sentiment Card | Custom | Planned |
| 33 | Method Card | Custom | Planned |
| 34 | Suggestion Card | Custom | Planned |
| 35 | Video Player Card | Custom | Planned |
| 36 | Progress | shadcn | Stable |
| 37 | Hover Card | shadcn | Planned |
| 38 | Skeleton (block and line) | shadcn | Planned |
| 39 | Aspect Ratio | shadcn | Planned |
| 39a | Columns Panel | Custom | Stable |

## Components / Tags & Badges

| # | Component | Source | Stage |
|---|---|---|---|
| 40 | Badge (formerly Role Tag) | Custom | Stable |
| 41 | Tag (Status Badge) | Custom | Stable |
| 42 | ID Badge (Badge `id` type) | Custom | Stable |
| 43 | Count Badge (Badge `count` type) | Custom | Stable |
| 44 | Removable Tag (Chip) | Custom | Stable |

## Components / Identity

| # | Component | Source | Stage |
|---|---|---|---|
| 45 | Avatar | shadcn | Stable |
| 46 | Avatar Group | Custom | Planned |
| 47 | Org Monogram | Custom | Stable |

## Components / Overlays & Feedback

| # | Component | Source | Stage |
|---|---|---|---|
| 48 | Dialog (Modal) | shadcn | Stable |
| 48a | Drawer (Bottom sheet) | shadcn | Stable |
| 49 | Popover | shadcn | Planned |
| 50 | Dropdown Menu | shadcn | Stable |
| 51 | Tooltip | shadcn | Stable |
| 52 | Toast (Sonner) | shadcn | Stable |
| 53 | Alert Dialog | shadcn | Planned |

## Patterns / AI Chat

| # | Component | Source | Stage |
|---|---|---|---|
| 54 | User Message Bubble | Custom | Stable |
| 55 | AI Response Container | Custom | Stable |
| 56 | Chat Input | Custom | Stable |
| 57 | AI Mini Avatar | Custom | Stable |
| 58 | Timestamp | Custom | Stable |

## Files & Documents — planned, no Storybook section yet

| # | Component | Source | Stage |
|---|---|---|---|
| 59 | File List Item | Custom | Planned |
| 60 | Storage Info | Custom | Planned |

## Layout & Structure — planned, no Storybook section yet

| # | Component | Source | Stage |
|---|---|---|---|
| 61 | Page Header | Custom | Planned |
| 62 | Section Header | Custom | Planned |
| 64 | Divider (Separator) | shadcn | Planned |
| 65 | Accordion | shadcn | Planned |
| 66 | Resizable | shadcn | Planned |

## Utility — planned; Pagination is under Components / Navigation

| # | Component | Source | Stage |
|---|---|---|---|
| 67 | Chevron (Expand Icon) | Custom | Planned |
| 68 | More Menu (…) | Custom | Planned |
| 70 | Context Menu | shadcn | Planned |
| 71 | Pagination | shadcn | Stable |

## Patterns / Research

| # | Component | Source | Stage |
|---|---|---|---|
| 73 | Research Plan Panel | Custom | Planned |
| 74 | Activity Card | Custom | Planned |
| 75 | Market & Language Table | Custom | Planned |
| 76 | Project Tags Section | Custom | Planned |

---

Section headings follow the Storybook sidebar (`Components / …` for the core,
`Patterns / …` for Discuss-specific); Question Types and the other additions
listed above are in `Patterns / Question Types`.

## Updating this file

When a component moves stage:

1. Update its row here (your own row only; no counts to update).
2. Update its story's `status:*` tag to match (see
   [STORYBOOK_RULES.md](./STORYBOOK_RULES.md)).
3. If it just became `Stable`, confirm it's re-exported from
   `packages/ui/src/index.ts` (see
   [COMPONENT_CONTRACTS.md](./COMPONENT_CONTRACTS.md)) — a component isn't
   really "Stable" if consumers can't import it from the package root yet.
