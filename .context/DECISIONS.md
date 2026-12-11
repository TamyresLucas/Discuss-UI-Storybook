# Decisions

A log of settled tradeoffs, so this isn't re-litigated in a future task or
"fixed" by refactoring toward an approach that was already considered and
rejected. If a task seems to require reversing one of these, that's a signal
to raise it explicitly, not to quietly work around it.

Newest first. Add an entry here whenever a real architectural or tooling
tradeoff gets decided — not for routine implementation choices already
covered by [COMPONENT_CONTRACTS.md](./COMPONENT_CONTRACTS.md) or
[DESIGN_TOKENS.md](./DESIGN_TOKENS.md).

---

## PRs merge themselves: the "Merge when ready" workflow

**Decision (2026-12-11, Tamyres Lucas):** Nobody clicks Merge on a feature PR.
`.github/workflows/merge-when-ready.yml` (`scripts/merge-when-ready.mjs`) merges
an approved PR once every check on it has passed and it's up to date with
`main`, one PR at a time, oldest first; a green PR behind `main` is updated and
merged only after its checks pass again. Approved means: the maintainer's own
PR (she asked for the change; design sign-off on it is automatic), or anyone
else's PR with an approving review from someone other than its author, and
the maintainer's approval when it touches a `CODEOWNERS` path. High risk still
waits for the maintainer's `risk-approved` label (she can say it in chat and
Claude adds it). The "Version Packages" PR stays a manual merge: releasing is
the maintainer's last check. `do-not-merge` keeps a PR out.

Why a workflow: GitHub's auto-merge and merge queue need branch protection,
which this private repo's free plan doesn't have. It merges with
`RELEASE_TOKEN`, because a merge made with `GITHUB_TOKEN` starts no Release and
sends no email. On the free plan the rules stay advisory: anyone with write
access can still click Merge, so the team agrees not to. A GitHub Team
organisation would enforce them (required checks and reviews, code-owner
review) and make most of the workflow GitHub's own auto-merge.

**Changes:** teammates' PRs now need a review from someone other than the
author (the entry below had none outside `CODEOWNERS` paths): with merging
automatic, the review is the one human check left. Any teammate can review,
so the maintainer is not the bottleneck the entry below rejected.

**Rejected:** merging every green PR with no approval (nothing would check a
teammate's work); a third-party merge bot such as Mergify (another service
with write access, for what one script does); merging the release PR
automatically.

## Contributing on GitHub: CI gates, review only for shared parts

**Decision (2026-12-07, Tamyres Lucas):** With more designers contributing, the
repo avoids conflicts with automation and claims instead of reviews: a draft PR
claims a component, the Overlap check comments when two open PRs touch the
same component, and branches stay short. A PR merges on green required checks
(`check`, `storybook-tests`, `risk`, `label`) with no reviewer, except for the
files in `.github/CODEOWNERS` (tokens, shared helpers, the base components
others build on, dependencies and releases, CI and the rules), which need the
maintainer's review. The tracker no longer keeps counts by hand (they made every
component PR conflict on one line); the Storybook page works them out. Design
review stays in the weekly Slack sign-off, after merge.

**Rejected:** a required reviewer on every PR (the maintainer would be the
bottleneck); a merge queue (too much ceremony for three people); locking files
or components (draft PRs and the Overlap comment do the job).

## The project's name moves to a persistent top bar; three planned rows dropped as already covered

**Decision (2026-12-07, Tamyres Lucas):** The project switcher (with the project's name) is no longer in the project's
side navigation: it lives in a persistent top bar above the page. Planned row 5
becomes **Top Bar (with the project switcher)**, and `Project Sidebar` gets an
optional header (`project` and `action` optional; without both there is no
header) instead of products hiding it with class overrides.

Dropped as already covered, so they aren't built twice: **Card Container**
(the `Card` component), **Link Action** (`Button` `variant="link"`, boxless
since 0.50.0) and **Skeleton Line** (a shape of `Skeleton`).

## Stable means design sign-off; screen-reader testing is recommended, not a gate

**Decision (2026-12-07, Tamyres Lucas):** A component becomes `Stable` when
the designers sign it off in Slack by lazy consensus, one 👍 and no 👎 by
Thursday (the weekly round in [STABLE_SIGNOFF.md](./STABLE_SIGNOFF.md)), and it meets the automated a11y,
keyboard and focus requirements. The screen-reader pass is no longer required
for `Stable`. Every component built so far was signed off as `Stable` together
as the starting point.

**Why:** No component had reached `Stable`, because the screen-reader step
had no owner, so the status told product teams nothing. Sign-off by the
designers is something the team can do every week without a bottleneck.

While the system is being built and documented, the maintainer's own changes
are posted as FYI and signed off unless someone objects (no 👍 needed); this is
reviewed at the first quarterly review (2027-03-31).

**Rejected:** a "promote" button in Storybook (a static site can't change the
repo safely); one GitHub PR per component to track sign-off (hard to follow);
requiring 👍 from all three designers (one busy week blocks everything);
demoting a Stable component on every change (a bottleneck; only changes to an
existing state go back for sign-off, and the component stays Stable meanwhile).

---

## Real design tokens sourced from Figma, replacing the starter placeholders

**Decision:** The full color palette (8 primitive scales, 55 semantic
tokens), spacing, radius, and typography scales in `packages/tokens/src/tokens.css`
were replaced with real values pulled from Figma (`Discuss-Design-System`,
via the Figma Dev Mode MCP connection — `get_design_context`/`get_metadata`
against the "Design Tokens Reference" and "DESIGN.md" pages) on 2026-09-15.
Semantic token names were changed to match shadcn's own `X`/`X-foreground`
convention exactly (`background`, `primary`, `secondary`, `muted`, `accent`,
`destructive`, `border`, `input`, `ring`, `card`, `popover`, plus this
system's `success`/`warning`/`info` and `X-soft` extensions) rather than the
placeholder names invented earlier in this project (`bg-canvas`, `text-
primary`, `accent-default`, etc.). `comp-button-*`/`comp-badge-*`/`comp-card-*`
were retired — the real spec's "Component Token Patterns" has every
component consume `sys.*` semantic tokens directly, no component-scoped
alias layer.

**Brand override surfaced by this pass:** selected controls (Checkbox,
Radio, Switch, Toggle) and focus rings use `ring` (a distinct token,
Orchid/500), never `primary`/`accent` — this is an explicit, intentional
deviation from shadcn's own default (`data-[state=checked]:bg-primary`).
Every component built before this token pass used the placeholder
`accent-default` for these states, which is visually similar to `ring` by
coincidence but was not consuming the real, dedicated token — Button,
Switch, Checkbox, RadioGroup, Select, Slider, Form, and the two globals.css
guardrail fixes from this session were retrofitted to the real tokens as
part of this change; anything built after should already only see the real
names and does not need retrofitting.

**Why:** The previous placeholder values were an invented stand-in (see the
now-superseded "Status" note in [DESIGN_TOKENS.md](.context/DESIGN_TOKENS.md))
built before this system's actual Figma spec was available. Once available,
using anything else — including a plausible-but-invented name like
`accent-default` — means every component would need a second retrofit pass
later; doing it now, while few components exist, is far cheaper than doing
it after all 76 are built.

**Two follow-on infra fixes this surfaced** (both now fixed in `globals.css`):
Tailwind's `--theme` reset block cannot contain a literal `.` in a custom
property name (`--spacing-0.5` is invalid CSS), so fractional spacing steps
are generated via Tailwind's own `--spacing` multiplier instead of named
overrides — see the comment on `--sys-space-unit` in `tokens.css`. And a
CSS comment containing a literal `*/` mid-sentence (e.g. describing `p-*/gap-*`
utilities) closes the comment early and corrupts the rest of the `@theme`
block — avoid writing `*/` inside a comment body, not just at its end.

**Status:** Settled for light mode. Dark mode, shadow/elevation, and motion
values are not yet in the Figma source — see the "Status" section of
[DESIGN_TOKENS.md](.context/DESIGN_TOKENS.md).

---

## `@tanstack/react-table` and `@tanstack/react-virtual` added for `DataTable`

**Decision:** `packages/ui` depends on `@tanstack/react-table` (^9.3.1) and
`@tanstack/react-virtual` (^3.14), consumed only by `DataTable` (Data
Display). They supply the table state (sorting, selection, pagination,
visibility, pinning, sizing, ordering, filtering, grouping, aggregation,
expansion, cell selection and spanning) and row virtualization; all markup and
styling still come from `Table*`, `Checkbox`, `Input`, `Select`, `SearchBar`,
`Pagination` and `DropdownMenu`. No other component may import them.

**Why:** TanStack Table is headless, so it adds no visuals of its own, and
hand-rolling these models is exactly the behaviour a well-tested library should
own. Declared in `dependencies` (like `react-hook-form`), not as peers, so
consumers don't manage their versions. v9 is used with explicit
`tableFeatures`, not the deprecated `useLegacyTable` shim. Every feature is
registered once at module scope but only does work when its prop is set.

**Notes:** pinned-column offsets and column widths are inline styles because
they come from TanStack's sizing model at runtime (data, not design values).
Column ordering is by drag-and-drop on native HTML5 events plus Alt + arrow
keys, with no drag-and-drop dependency. The row-density toggle is a prop of
`DataTable`, not a TanStack plugin. Virtualization covers rows only, not
columns, and does not combine with detail panels or row pinning.

**Alternatives considered:** Re-exporting TanStack's hooks for consumers to
wire themselves (rejected: every product would rebuild the same Table wiring);
peer dependencies (rejected: extra setup for no consumer benefit).

**Status:** Settled for `DataTable` specifically. Not a precedent for other
state libraries in `packages/ui`.

---

## `react-hook-form` added for `Form`, breaking the "radix-ui only" primitive pattern

**Decision:** `packages/ui` now depends on `react-hook-form` (^7.88.0),
consumed only by `Form`/`FormField`/`FormItem`/`FormLabel`/`FormControl`/
`FormDescription`/`FormMessage` (see [COMPONENT_STATUS.md](./COMPONENT_STATUS.md)).
No other component may reach for it — a component that just needs local
open/closed or hover-flag state still uses plain React state, per the
"zero business logic" / "own only pure UI state" rule.

**Why:** shadcn's own `Form` isn't a Radix wrapper — it's a context/
accessibility layer (`aria-invalid`, `aria-describedby` wiring) over
`react-hook-form`'s `Controller`, and that's the actual value the component
provides (correct ARIA wiring driven by validation state), not something
worth reinventing with a bespoke form-state hook. Every other primitive in
this system wraps `radix-ui` for exactly this reason: don't hand-roll
behavior a well-tested library already owns.

**Alternatives considered:** A lighter primitive with no external
dependency — just a context tracking an error string, wiring
`aria-invalid`/`aria-describedby` without owning form state (rejected for
now — every consumer would still reach for some form-state library
themselves, so the design system would either duplicate that integration
per-consumer or under-deliver on what a "Form" component is expected to do).

**Status:** Settled for `Form` specifically. Not a precedent for pulling in
other state-management libraries elsewhere in `packages/ui`.

---

## Changesets for changelog/version management, scoped to `tokens` + `ui`

**Decision:** `@changesets/cli` (config in [`.changeset/config.json`](../.changeset/config.json))
manages `CHANGELOG.md` generation and version bumps for `@discuss-ds/tokens`
and `@discuss-ds/ui` only. `apps/storybook` and `apps/playground` are excluded
via `ignore` — they're not published packages and have no consumers outside
this repo. `tokens` and `ui` version independently (not `fixed` together):
a tokens-only change shouldn't force a `ui` version bump when nothing in
`ui`'s public API changed.

**Why:** These are the two packages this repo says (see
[ARCHITECTURE.md](./ARCHITECTURE.md)) are meant to be "versioned and
eventually published independently." A changelog needs to exist before that
publish moment, not get bolted on after — and Changesets is the standard
choice for a pnpm/Turborepo workspace, with per-change descriptions written
at PR time (by whoever made the change, when the context is freshest) rather
than reconstructed from commit history later.

**Alternatives considered:** Hand-maintained `CHANGELOG.md` per package
(rejected — drifts the moment someone forgets to update it, and produces
worse entries than one written by the author of the change); `conventional-changelog`/commit-message-driven
generation (rejected — this repo doesn't enforce a commit message convention,
and a changeset's consumer-facing description is more useful than a
mechanically derived one from a commit subject line).

**Status:** Settled. Both packages currently sit at `0.0.0`; `changeset
publish` will skip them (they're `private: true`) until that changes.

---

## MCP exposure starts from `@storybook/addon-mcp`, not a bespoke server

**Decision:** When this library needs to be consumable by external MCP
clients, the first move is to lean on Storybook's own `@storybook/addon-mcp`
(already installed and registered — see
[ARCHITECTURE.md](./ARCHITECTURE.md#mcp-readiness)), not to stand up a
separate MCP server or hand-roll a component-metadata export.

**Why:** Storybook already has the richest structured metadata about every
component (props, controls, args, docs) because that data is required for
autodocs anyway. Building a second, parallel metadata surface would mean two
sources of truth about the same components — exactly the drift this system's
other docs exist to prevent.

**Alternatives considered:** A standalone MCP server reading component source
directly (rejected — duplicates what Storybook already computes, and would
need its own parser for props/JSDoc); a generated JSON/registry file checked
into the repo (rejected for now — nothing consumes it yet, and it would go
stale the moment a prop changes without a build step regenerating it).

**Status:** Not yet built. This entry exists so the eventual work starts from
the addon and its gaps, rather than from a blank page.

---

## Two-layer token taxonomy: `sys.*` and `comp.*`, no third layer

**Decision:** Tokens are exactly two layers — raw/semantic system values
(`sys.*`) and component-scoped aliases (`comp.*`). No per-app or per-brand
override layer exists yet.

**Update (2026-09-15):** since the real Figma spec was sourced, `comp.*` is
no longer the default for a new component — its own "Component Token
Patterns" has every component consume `sys.*` semantic tokens (`primary`,
`secondary`, `background`, `border`, `input`, `ring`, …) directly. `comp.*`
still exists as a pattern for the rare case a component's needs genuinely
diverge from the semantic layer, not as a per-component alias every
component is expected to grow. See the "Real design tokens sourced from
Figma" entry above.

**Why:** Two layers is the minimum that separates "what a value is" from
"what uses it," which is what makes a global re-theme (e.g. "primary buttons
get a notch darker") a one-line edit in `tokens.css` instead of a hunt through
every component. A third layer (e.g. per-consuming-app theme overrides) adds
real complexity that nothing in this repo currently needs.

**Alternatives considered:** A single flat token layer (rejected — couples
every component directly to raw values, so a palette change means editing
every component that used that color). A per-brand theming layer on top of
`comp.*` (deferred, not rejected — revisit if/when a second brand or
white-label consumer actually exists).

**Status:** Settled. See [DESIGN_TOKENS.md](./DESIGN_TOKENS.md).

---

## All 76 components scaffolded as placeholders before any real implementation

**Decision:** Every component in the taxonomy gets a story + `Placeholder`
render up front (see [COMPONENT_STATUS.md](./COMPONENT_STATUS.md) and the
placeholder convention in [STORYBOOK_RULES.md](./STORYBOOK_RULES.md)) before
real implementation work starts on any of them.

**Why:** It fixes the full taxonomy, naming, and section structure (title,
`Overview.mdx`, sort order) before real code exists, so a component's
implementation never has to fight over "which section does this belong in"
or "is this a duplicate of something that already exists under a different
name" — that question gets settled once, at scaffold time.

**Alternatives considered:** Implementing components one at a time with no
upfront scaffold (rejected — leads to inconsistent section/naming decisions
made ad hoc, and no visibility into total scope or progress).

**Status:** Superseded (2026-12-03). Once the taxonomy was fixed, the
remaining placeholder stories were removed: they were empty sidebar entries.
Planned components now live only in [COMPONENT_STATUS.md](./COMPONENT_STATUS.md)
and get a story when they are built.

---

## `radix-ui` (unified package) over per-primitive `@radix-ui/react-*` packages

**Decision:** Use the single `radix-ui` package as the one primitive
dependency, not individual `@radix-ui/react-dialog`, `@radix-ui/react-popover`,
etc.

**Why:** One dependency to track/update instead of a dozen, and it's Radix's
own current recommended entry point superseding the older per-primitive
packages.

**Alternatives considered:** Per-primitive packages, installed only as each
component needs them (rejected — marginal bundle-size benefit at build time
since tree-shaking already drops unused primitives from the final output;
not worth a dozen separate dependency entries to manage).

**Status:** Settled. See
[TECH_STACK_DS.md](./TECH_STACK_DS.md).

---

## Tailwind v4, CSS-first config — no `tailwind.config.ts`

**Decision:** Tailwind is configured entirely in CSS via the `@theme` block
in `packages/ui/src/styles/globals.css`; there is no JS/TS Tailwind config
file anywhere in the repo.

**Why:** Tailwind v4 doesn't require a JS config for this setup, and a
CSS-first `@theme` block keeps the Tailwind→token mapping physically next to
the token import (`@import '@discuss-ds/tokens/css'`) in the same file,
instead of split across a CSS file and a separate `tailwind.config.ts` that
could drift out of sync.

**Alternatives considered:** A `tailwind.config.ts` with a `theme.extend`
block mapping to CSS vars (rejected — v4 makes this unnecessary, and it would
be a second place a token mapping could go stale).

**Status:** Settled. See [DESIGN_TOKENS.md](./DESIGN_TOKENS.md) and
[TECH_STACK_DS.md](./TECH_STACK_DS.md).

---

## `tsup` for package builds; `dist/` is not on the hot path for local dev

**Decision:** `packages/tokens` and `packages/ui` each build with `tsup`, but
`package.json#exports` points at `./src/*` directly — Storybook and the
playground app compile from source via Vite, never from `dist/`.

**Why:** Keeps local dev fast (no build step between editing a component and
seeing it in Storybook) while still keeping a real, working `build` script
for the day something needs to consume compiled output (external tooling, a
future publish).

**Alternatives considered:** Requiring a build step before Storybook/
playground can pick up changes (rejected — adds a rebuild-and-wait loop to
every single edit, for no benefit while nothing consumes compiled output
yet).

**Status:** Settled. Revisit when the packages are actually published — see
[TECH_STACK_DS.md](./TECH_STACK_DS.md).

---

## Motion tokens stay placeholders until Figma defines them

**Decision:** `--sys-motion-*` (150/200/300ms + three cubic-bezier curves) in
`tokens.css` remain starter values. As of the 2026-10-05 Figma sync the file
has no motion variables (collections: Primitives, Semantic, Typography, Border
Radius, Spacing, Opacity, Z-Index), so there is nothing to mirror.

**Why:** Figma is the source of truth; inventing durations/easings in code
would create exactly the drift the sync process exists to prevent.

**How to apply:** Components may consume `--sys-motion-*`, but treat the
values as provisional. When design adds a Motion collection, replace these
values and delete this entry's "placeholder" status in `tokens.css` and
`DESIGN_TOKENS.md`.

**Status:** Deferred — blocked on a Figma motion spec.

---

## Storybook grouped as Introduction / Foundations / Components / Patterns

**Decision:** The sidebar has four top-level groups: Introduction (welcome,
contributing, component status), Foundations (token pages read from
`tokens.css`), Components (the generic core, by purpose) and Patterns
(Discuss-specific compositions: AI Chat, Question Types, Research). Titles
use the exported component name with no aliases, one page per component
(Figma frames like Button (Primary) / (Icon-only) are stories on one page),
and titles, not folders, set the sidebar. See
[STORYBOOK_RULES.md](./STORYBOOK_RULES.md).

**Why:** Mature systems (Polaris, Primer, Carbon, Atlassian) open with
foundations and keep the core separate from the product layer built on it.
Before this, tokens weren't in Storybook, one import was spread over up to four
pages, and core and domain components sat side by side.

**Alternatives considered:** Moving source folders to match the new tree
(rejected for now — every cross-folder import and barrel would change for no
runtime gain); keeping the flat 12 sections and only adding Foundations
(rejected — leaves core and product components mixed).

**Status:** Settled (2026-12-03). Story IDs changed with the titles, so
Chromatic baselines and saved Storybook links were reset.

---

## Storybook interaction and accessibility tests gate CI

**Decision:** CI runs the Storybook tests (every `play` function plus axe on
every story) in a `storybook-tests` job, and `a11y.test` is `'error'`, so a new
accessibility violation fails the PR. Stories that already failed are listed
as known issues in [ACCESSIBILITY_GUIDELINES.md](./ACCESSIBILITY_GUIDELINES.md)
with a per-story `a11y: { test: 'todo' }`, to be fixed and removed one by one.

**Why:** Both kinds of test only ran by hand before, and two interaction tests
had been failing on `main` unnoticed. A known-issues list lets the gate start
strict for everything new without waiting for every old violation to be fixed.

**Alternatives considered:** Keeping `test: 'todo'` until all violations are
fixed (rejected — new violations would keep landing); running only the
interaction tests (rejected — accessibility is the hard gate in the
guidelines).

**Status:** Settled (2026-12-03). CI checks the light theme only.

