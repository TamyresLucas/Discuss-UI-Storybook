# Design Tokens

Source of truth for every visual value in the system. If a value isn't a token, it
doesn't ship — see the negative constraints in [CLAUDE.md](../CLAUDE.md).

## Where tokens live

`packages/tokens/src/tokens.css` — plain CSS custom properties, published as
`@discuss-ds/tokens`. Nothing else defines a color, space, radius, shadow, or
font value. Components import the layer transitively via
`@discuss-ds/ui/styles.css` (which does `@import '@discuss-ds/tokens/css'`),
never by re-declaring values themselves.

There is no JS token object (`theme.colors.blue500`-style). Tokens are consumed
two ways only:

1. **Tailwind utility classes** — `packages/ui/src/styles/globals.css` maps each
   Tailwind theme key to a token via `@theme { --color-x: var(--sys-color-x); }`.
   This is how components should consume tokens 95% of the time: `className="bg-background text-foreground rounded-lg"`.
2. **Raw `var(--sys-...)` / `var(--comp-...)`** — for the rare case Tailwind's
   utility set doesn't cover (an inline SVG stroke, a canvas draw call, a
   z-index or Radix layout variable — Tailwind has no themeable namespace for
   either). Always the token variable, never the literal it resolves to.

## Two-layer taxonomy — `sys.*` and `comp.*`

**`sys.*`** (system layer) — raw primitives and semantic values with no
knowledge of any specific component: `--sys-color-plum-500`,
`--sys-color-primary`, `--sys-color-ring`, `--sys-space-4`, `--sys-radius-lg`,
`--sys-font-size-sm`, `--sys-shadow-md`, `--sys-focus-ring-color`. This is the
only layer that changes between light and dark mode (see below). The semantic
names follow shadcn's `X`/`X-foreground` convention exactly (`background`,
`foreground`, `primary`, `secondary`, `muted`, `accent`, `destructive`,
`border`, `input`, `ring`, `card`, `popover`), plus this system's own
extensions (`success`/`warning`/`info`, the `X-soft`/`X-soft-foreground`/
`X-soft-border` triplets, `chart-1..5`, `sidebar-*`, `table-*`) — see
[design.md](../design.md) for what each one means and when to reach for it.

**`comp.*`** (component layer) — aliases scoped to one component family, for
the rare case a component needs a value distinct from any `sys.*` semantic
token (there are currently none in use: every shipped component consumes
`sys.*` semantic tokens directly, per the Figma "Component Token Patterns"
spec — e.g. a Button is `bg-primary`/`bg-secondary`/`bg-destructive`, not a
`comp-button-*` alias). Add a `comp.*` token only when a component's needs
genuinely diverge from the semantic layer, not by default.

**Rule of consumption:** components never invent a new raw value. If neither
`sys.*` nor `comp.*` has what a component needs, add the token to
`tokens.css` first (as a real PR to the design system, not an inline
workaround), then consume it.

## Naming convention

CSS custom properties can't contain dots, so the `sys.color.*` dot notation
from design tooling (Figma variables) maps to kebab-case:
`sys.color.primary` → `--sys-color-primary`. When talking about tokens in
docs/PRs/Figma, the dot form is fine and expected — it's only the CSS custom
property name that's kebab-case. Fractional values (`spacing/0.5`) are the one
exception: CSS custom property names can't contain a literal `.`, so those
exist only as reference values (`--sys-space-0-5`) — see the comment on
`--sys-space-unit` in `tokens.css` for how Tailwind actually generates the
fractional utility classes.

Current groups: `sys-color-*` (primitive scales — `plum`, `orchid`, `oat`,
`plum-muted`, `black`, `dandelion`, `coral`, `success` — plus the semantic
layer aliasing them), `sys-space-*`, `sys-radius-*`, `sys-font-*`,
`sys-line-height-*`, `sys-tracking-*`, `sys-text-*` (composite type styles: `heading-h1`…`ui-input-value`, exposed as `text-<name>` utilities), `sys-opacity-*`, `sys-shadow-*`,
`sys-focus-ring-*`, `sys-motion-*`, `sys-z-*`. New component families add
their own `comp-<component>-*` group only if/when they actually need one —
don't overload an existing component's namespace for an unrelated one.

## Scale units

- **Spacing, radius, font-size, line-height:** `rem`, on a 4px (`0.25rem`) base
  step for spacing (`--sys-space-1` = 4px … `--sys-space-16` = 64px). Never `px`
  in a token value — `rem` respects user font-size preferences, `px` doesn't.
- **Borders / hairlines:** `px` is acceptable only for 1px hairline borders,
  since a 1px line shouldn't scale with root font size.
- **Shadows:** composed directly as token values (`--sys-shadow-sm/md/lg`)
  rather than built from separate x/y/blur/color primitives — shadows are
  rarely mixed-and-matched across scales in practice, so a single alias per
  elevation step is simpler to consume correctly.

## Dark mode mapping

Dark mode is a `[data-theme='dark']` attribute selector on any ancestor
element (Storybook's preview applies it via the theme toolbar — see
`apps/storybook/.storybook/preview.tsx`). Only `sys.*` values are redefined
under that selector; `comp.*` aliases automatically follow because they
reference `sys.*` through `var()` chains — **never redefine a `comp.*` token
directly inside a `[data-theme='dark']` block.** If a component looks wrong in
dark mode, the fix is almost always "this component hardcoded a `sys.*`/color
literal instead of using its `comp.*` alias," not "add a dark-mode override to
the component."

The `[data-theme='dark']` block in `tokens.css` was first sourced from the Figma
"Semantic" collection's Dark mode (2026-10-05) and retuned on 2026-12-22 to the
dark-UI rules below; Figma's Dark mode needs the same values (the drift check
lists them until it does).

**Dark-mode rules.**
- **Neutrals are `plum-gray`:** near-black greys with a slight plum tint (OKLCH hue 300, chroma 0.01–0.03). Saturated purple (`plum-*`, `plum-muted-*` dark steps) is never used for large areas: it vibrates and tires the eye.
- **Elevation is lightness:** `background` (plum-gray-950) < `card`/`surface` (900) < `popover` (800). Shadows barely show on dark, so they are deeper (redefined) but secondary.
- **Neutrals follow light mode's family:** a role that is `plum-muted` in light mode (`muted`, `muted-foreground`, `border`, `input`, `input-muted`) takes the tinted `plum-muted-dark` step (chroma 0.04–0.055); roles that are white, oat or black in light mode stay `plum-gray`. `plum` is only for brand emphasis (headings, `primary-soft`, tooltips); `orchid` is only for active, selected and hover states and the primary button, in both themes. Tinted neutrals stay at or under chroma 0.055 and orchid states at 0.09 or more, so a border or fill never reads as selected.
- **Text is off-white:** body `plum-gray-100`, headings `foreground` plum-100, muted `plum-muted-dark-300`; never pure white on near-black.
- **Accents get lighter and softer:** `primary` is orchid-400 with plum-950 text (7.5:1), hover orchid-300; destructive is coral-400, hover coral-300 (hovered fills lighten); ring and checked controls orchid-400; status colours move to their 300–400 steps.
- **Soft fills are the hue mixed into the surface** (`color-mix`, 14–22%, borders 45%) with a 200 text step, instead of the hue's darkest step.
- **Overlays lighten:** `overlay-dark-*` become white at 4/6/10% (a black overlay vanishes on a dark fill); the modal `scrim` is black at 60%.
- **Media controls keep a dark scrim in both themes:** plum-950 in light, `plum-gray-950` in dark (no purple on near-black surfaces; Tamy, 2026-12-30). What sits on the scrim doesn't change.
- Every text pairing keeps 4.5:1 and every control 3:1 on background, card and popover. Field borders (`input-muted`) are 2.1:1, as in light mode (1.9:1); the field's fill and label identify it.

## CSS variable syntax rules

- Always resolve through `var(--token-name)`, never string-interpolate a token
  name.
- A fallback value on `var()` (`var(--sys-color-accent-default, #3468e0)`) is
  only acceptable in code that must render before `@discuss-ds/tokens` has
  loaded (extremely rare — e.g. a loading-shell inline style in an HTML
  `<head>`). Components never need this; if you find yourself adding a
  fallback in a component, the real bug is a missing CSS import somewhere.
- Component-level CSS (Tailwind `@theme` block, any future CSS Modules file)
  may only alias an existing `sys.*`/`comp.*` custom property — it may not
  introduce a new literal value under a different name.

## Status

Re-synced against the Figma file's local variables and effect styles on
2026-10-05. Primitives, spacing, typography and z-index were unchanged; radius
(`xs`, `xxs`), opacity (30–95), shadows (`xs`…`2xl`, `none`), dark mode and the
Figma-only semantic tokens (`surface`, `accent-muted`, `input-accent`, `input-muted`,
`secondary-muted-foreground`, `info-border`) were added; card/popover,
`muted-foreground`, `info`, and the `accent-soft`/`primary-soft` triplets were
re-pointed to match Figma.

**Figma is the source of truth.** Code keeps shadcn-style names and takes
Figma's values literally: `accent`/`accent-foreground` = Figma
`background-accent`/`foreground-accent`, `destructive-foreground` = Figma
`foreground-destructive`, `muted-foreground` = `foreground-muted`, and so on
(`pnpm tokens:check` enforces this). Figma text styles (`heading/h1`…) are
mirrored as `sys-text-*` tokens + `text-<name>` utilities (the auto-line-height
`p` and `table-head` styles are intentionally skipped).

### Which slot to use (contrast-driven)

- **Text on a dark fill** (primary, destructive, any dark button/chip): use
  `text-label` (Figma `foreground-label`). It is deliberately neutral — never
  tied to primary/destructive/accent. `primary-foreground` is only a
  shadcn-compat alias of the same value.
- **`*-foreground` is NOT "text on the matching solid fill".** In Figma,
  `foreground-destructive` / `-accent` / `-success` / `-warning` are text
  colours for feedback on a page/surface (destructive alert, error message,
  destructive ghost button, link). Putting them on their own solid fill gives
  1.0–3.5:1. No Figma component sets text on a solid success/warning fill.
- **Hover/selected surfaces** use the *soft* pair (`bg-accent-soft
  text-accent-soft-foreground`); the primary button hover fill is
  `primary-hover` (= Figma `foreground-accent-soft`).
- **Text links** (Button `link`) are `text-link`: `primary` in Light (17.6:1 on
  white), `surface-foreground` in Dark (14.4:1 on `surface`), underlined in
  both; hover is `accent-foreground`.
- **Field backgrounds** are `bg-surface` (Figma `surface-background`, white
  in Light), which is what border (≥3:1) and placeholder (≥4.5:1) contrast
  are measured against. Helper text uses `secondary-muted-foreground`;
  `muted-foreground` is for placeholders and disabled states.
- Button outline borders (`border`) and disabled-state text are exempt from
  WCAG contrast (a labelled button is identified by its label; disabled
  controls are exempt). Form-field borders are not: checkbox and radio borders use `input` (`plum-muted-500`, about 3.3:1 on white); every other input field (input, textarea, select, date and time pickers, search) uses `input-muted` (`plum-muted-300`, about 1.9:1 on white, below the 3:1 WCAG asks for control borders). The lighter border is the Figma design; keep the field's focus ring (`input-accent`) visible to compensate.

### Dark overlays

Figma darkens fills for hover/selected states with a raw black fill at 3%, 5%
or 10% (no Figma variables exist for these yet), so they are code-derived
tokens mixed from `black-950` — never a literal:
`--sys-color-overlay-dark-3|5|10` (3% = destructive-soft hover, 5% =
subtle/selected/editable-tag over `secondary`, 10% = destructive hover) and the
opaque results `--sys-color-destructive-hover` / `--sys-color-destructive-soft-hover`.
`--sys-color-overlay-destructive-20` is one of two coloured overlays: the coral of
`destructive-soft-foreground` at 20%, for the hover of a component that has the
`destructive-soft` fill (a clickable red tag or badge) and for nothing else; use
it as `bg-linear-to-r from-overlay-destructive-20 to-overlay-destructive-20`
over `bg-destructive-soft`. It follows Dark because it is derived from the text
token (and redefined in the Dark scope).
`--sys-color-overlay-oat-5` is the other: `oat-500` at 5%, a very light oat
tint for the project sidebar, used as `bg-linear-to-r from-overlay-oat-5
to-overlay-oat-5` over `bg-surface`. Over white it stays lighter than the
`oat-50` page background (so the sidebar reads apart from the page) and than
the `secondary` (oat-100) selected fill.
**Ask design to create matching Figma variables** so these can join the drift
check.

### Table backgrounds

### Media

`--sys-color-media-*` holds every colour of the `VideoPlayer` controls. They sit on the media scrim over any video frame, so each value is chosen to pass contrast on the scrim in **both** modes (worst case: a pure white frame under the scrim). The controls sit on a dark scrim over the video in both themes; in dark mode it is near-black instead of purple, which is darker, so every contrast below is at least as high. Components never colour the controls with a general token (`surface`, `primary`, `accent-*`), and never with a palette value directly. Names follow shadcn's `X` / `X-foreground` pattern, like the `sidebar-*` family: `media` is the surface (the scrim) and `media-foreground` what sits on it; `media-primary`, `media-accent` and `media-muted` mirror `primary`, `accent` and `muted` (shadcn's Progress is a fill on a muted track).

| Token | Light | Dark | Used for | Contrast |
| --- | --- | --- | --- | --- |
| `media` | `plum-950` | `plum-gray-950` | the control bar's gradient (`/90` at the bottom, `/85` at the seek bar) | n/a |
| `media-control` | `plum-gray-950` | same | the large centre play button (`/80`, hover `/90`) | white icon on it over a white frame: 10.7 (needs 3) |
| `media-foreground` | `white` | same | icons, the current time, the slider handles | time 12.8 |
| `media-muted-foreground` | `white` at 60% | same | secondary text: the total time | 5.6 (needs 4.5) |
| `media-accent` | `orchid-100` | same | button fills (Play `/12`, hover `/20`, pressed `/28`; others hover `/12`, pressed `/20`) and slider tracks (`/20`) | icons on `/28`: 5.9 |
| `media-primary` | `orchid-300` | same | the played part of the seek bar and the volume level | vs track 3.7 (needs 3) |
| `media-indicator` | `orchid-600` | same | the slim progress line while the bar is hidden (straight on the video) | vs its track 3.6 |
| `media-muted` | `plum-muted-200` | same | that line's track | n/a |
| `media-border` | `white` at 24% | same | the edge of the large centre play button, so it shows on a dark frame | n/a (the white icon identifies it) |


`--sys-color-table-*` holds every background of `Table` and `DataTable`, so a
row state is never picked ad hoc. Each is opaque, because a pinned (sticky)
cell takes its row's background (`bg-inherit`) and must cover what scrolls
under it.

| Token | Light | Used for |
| --- | --- | --- |
| `table-header` | `secondary` (oat-100) | column header row and row headers (`TableHead scope="row"`) with `headerTone="oat"` |
| `table-row` | `surface-background` (white) | a row |
| `table-row-alternate` | `background` (oat-50) | an even row in a `striped` table |
| `table-row-hover` | `accent-soft` (orchid-100) | the row under the pointer, selected or not |
| `table-row-selected` | `orchid-50` | a selected row: every row, striped or not, and its row header (oat or not) |
| `table-row-selected-edge` | `input-accent` | the 2px left edge of a selected row |

Selected must never be confused with hover, so they use different families:
selected is orchid-50 on a white row and `accent-soft` (orchid-100) on an
oat-50 stripe, and hover is orchid-200, darker than both. A
selected row also carries the accent edge and the ticked checkbox; its row
header takes its row's fill with `accent-soft-foreground` mixed in (5%, on
a stripe too), a step past the row, as the oat header is. Hover wins over selected while the pointer is on
the row. In Dark, selected is orchid-500 at 10% in the surface and hover is `accent-soft`
(orchid-500 at 20%).

### Dark mode and Tailwind

`packages/ui/src/styles/globals.css` uses `@theme inline`. Without `inline`,
`--color-primary: var(--sys-color-primary)` is resolved once at `:root`, so a
`[data-theme='dark']` ancestor never reaches the utilities (dark mode silently
rendered Light colours). Also: any derived `--sys-*` token that aliases another
changing token must be redefined inside the `[data-theme='dark']` block.

### Open design gaps

- No on-solid-fill text token for success/warning (not needed by any current
  Figma component).
- The primary Tag uses the primitive `plum/500` for text: 2.63:1 in Dark. It
  needs a semantic token in Figma; build it with that token.
- The 3/5/10% overlays have no Figma variables (see above).
- The `table-*` tokens have no Figma variables yet; the Figma Respondents
  table uses orchid-50 for selected rows, where code uses orchid-50, and accent-soft on a stripe. Ask design to add
  them so they join the drift check.

**Still placeholder:** `sys-motion-*` (duration/easing) — Figma has no motion
variables yet; see [DECISIONS.md](./DECISIONS.md#motion-tokens-stay-placeholders-until-figma-defines-them).

## Re-syncing with Figma

1. Export the file's variables with a read-only `use_figma` call (aliases
   resolved) and replace `packages/tokens/figma-snapshot.json`.
2. Run `pnpm tokens:check` — it diffs `tokens.css` against the snapshot
   (primitives, semantic Light/Dark, radius, spacing, opacity, z-index, font
   sizes/weights) and exits 1 on any mismatch. The Figma-name → code-name map
   for semantic tokens lives in `scripts/check-figma-drift.mjs`.
3. Fix `tokens.css` until the check passes, add a changeset, and update this
   doc if a naming gap changes.
