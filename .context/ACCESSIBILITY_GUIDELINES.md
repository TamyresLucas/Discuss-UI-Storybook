# Accessibility Guidelines

Non-negotiable. A component that fails these rules is not "done," regardless of
how it looks — accessibility is not a follow-up pass.

## Target: WCAG 2.2 AA, everywhere

Every component ships meeting WCAG 2.2 Level AA at minimum. A handful of
components (anything carrying body copy at length — e.g. `AI Response
Container`, `Research Plan Panel` text areas) should additionally hit AAA
contrast (7:1) where it doesn't conflict with the token palette, since research
participants and long-form reading are a core use case of this product — but
AA is the hard gate, AAA is the reach goal.

Storybook's `@storybook/addon-a11y` runs axe on every story, and the `a11y`
parameter in `apps/storybook/.storybook/preview.tsx` is `test: 'error'`: a
violation fails the Storybook tests (`pnpm --filter @discuss-ds/storybook test`),
which CI runs on every PR (the `storybook-tests` job). The only exceptions are
the stories under **Known issues** below, which set `parameters: { a11y: { test:
'todo' } }` with a comment naming the rule. A new story never joins that list:
fix the violation instead. CI runs the light theme only; check dark too before
promoting a component (the DesignOps `ds-a11y-review` skill scans both).

### Known issues

Violations that were already there when the check started failing CI
(2026-12-03). Fixing one means removing the story's `a11y: { test: 'todo' }`
line and its row here, in the same PR.

| Story | Rule | Likely fix |
|---|---|---|
| `components-data-display-data-table--column-faceting` | empty-table-header | component: a header cell with no text (selection or action column) needs visually hidden text |
| `components-data-display-data-table--column-filtering` | empty-table-header | component: a header cell with no text (selection or action column) needs visually hidden text |
| `components-data-display-data-table--column-pinning` | scrollable-region-focusable | component: the scroll container needs `tabIndex={0}` and a label |
| `components-data-display-data-table--grouped-headers` | empty-table-header | component: a header cell with no text (selection or action column) needs visually hidden text |
| `components-data-display-data-table--infinite-scrolling` | scrollable-region-focusable | component: the scroll container needs `tabIndex={0}` and a label |
| `components-data-display-table--default` | aria-valid-attr-value | story or component: a tab trigger's `aria-controls` points at a panel the story doesn't render |
| `components-data-display-table--header-row-states` | scrollable-region-focusable | component: the scroll container needs `tabIndex={0}` and a label |
| `components-forms-calendar--default` | color-contrast | token pair: muted caption/description text on white is about 2.2–2.3:1 (needs 4.5:1) |
| `components-forms-checkbox--disabled-with-description` | color-contrast | token pair: muted caption/description text on white is about 2.2–2.3:1 (needs 4.5:1) |
| `components-forms-date-time-picker--date-and-time` | aria-valid-attr-value, color-contrast | story or component: a tab trigger's `aria-controls` points at a panel the story doesn't render; token pair: muted caption/description text on white is about 2.2–2.3:1 (needs 4.5:1) |
| `components-forms-date-time-picker--date-only` | color-contrast | token pair: muted caption/description text on white is about 2.2–2.3:1 (needs 4.5:1) |
| `components-forms-inline-edit--warning-mark` | nested-interactive | component: the warning mark is a control inside the edit button |
| `components-forms-radio-group--with-descriptions` | color-contrast | token pair: muted caption/description text on white is about 2.2–2.3:1 (needs 4.5:1) |
| `components-navigation-tab-navigation--item-states` | aria-valid-attr-value | story or component: a tab trigger's `aria-controls` points at a panel the story doesn't render |
| `components-navigation-tab-navigation--mode-toggle` | aria-valid-attr-value | story or component: a tab trigger's `aria-controls` points at a panel the story doesn't render |
| `components-navigation-tab-navigation--table-filter` | aria-valid-attr-value | story or component: a tab trigger's `aria-controls` points at a panel the story doesn't render |
| `components-navigation-tab-navigation--underline` | aria-valid-attr-value | story or component: a tab trigger's `aria-controls` points at a panel the story doesn't render |
| `components-overlays-feedback-dropdown-menu--with-label` | aria-hidden-focus | check: a focusable element inside an `aria-hidden` region while the menu is open |
| `patterns-question-types-question-editor-card--open-end` | label-title-only | component: a field labelled only by `title`; give it a visible or `aria-label` label |

## Primitive-first — this is an accessibility rule, not just a DX one

The single biggest source of accessibility bugs in component libraries is
hand-rolled interactive widgets. Any component with:

- focus trapping or restoration (dialogs, sheets, popovers),
- roving tabindex / arrow-key navigation (menus, tabs, radio groups, comboboxes),
- portal rendering with correct `aria-*` wiring back to the trigger,

is built by wrapping the matching `radix-ui` primitive (`Dialog`, `Popover`,
`DropdownMenu`, `Tooltip`, `AlertDialog`, `Tabs`, `Accordion`, `RadioGroup`,
`ContextMenu`, …), never reimplemented with a plain `<div>` and custom
`onKeyDown`/state. Radix ships the correct WAI-ARIA APG pattern and has already
solved the edge cases (focus return on close, `Escape` handling, screen-reader
announcement timing) that a first-pass custom implementation reliably gets
wrong. See [TECH_STACK_DS.md](./TECH_STACK_DS.md) and
[COMPONENT_CONTRACTS.md](./COMPONENT_CONTRACTS.md).

## Mandatory ARIA patterns by component shape

- **Buttons / icon-only buttons** (`Icon Button`, `More Menu (…)`, `Chevron
  (Expand Icon)` when interactive): every icon-only control has an accessible
  name via `aria-label` (never relies on a visual tooltip alone to convey
  purpose) and a `Tooltip` for sighted users who still benefit from the label.
- **Toggles / switches**: `role="switch"` + `aria-checked`, not a checkbox
  styled to look like a switch without the matching role.
- **Tabs**: `role="tablist"/"tab"/"tabpanel"`, `aria-selected`, and roving
  `tabindex` — arrow keys move between tabs, `Tab` key leaves the tablist.
- **Dialogs / Alert Dialogs / Sheets**: `role="dialog"`/`"alertdialog"`,
  `aria-modal="true"`, labelled via `aria-labelledby` pointing at the visible
  title, focus moves into the dialog on open and returns to the trigger on
  close, `Escape` closes (unless it's a destructive confirmation requiring
  explicit choice — then say so via a non-dismissable a11y-friendly pattern,
  don't just silently disable `Escape` with no explanation in the UI).
- **Menus / Dropdown Menu / Context Menu / Command Palette**: `role="menu"`/
  `"menuitem"`, arrow-key navigation, typeahead, `Escape` closes and returns
  focus to the trigger.
- **Tooltips**: appear on both hover *and* keyboard focus, dismiss on `Escape`,
  never contain interactive content (a tooltip with a button inside is a
  Popover, not a Tooltip).
- **Toast / Sonner**: `role="status"` or `"alert"` depending on urgency,
  `aria-live` region, auto-dismiss timing is pausable on hover/focus.
- **Form fields** (`Text Input`, `Textarea`, `Select`, `Checkbox`, `Radio
  Group`, `Slider`): every field has a programmatically associated `Label`
  (`htmlFor`/`id`, or Radix's built-in association) — a placeholder is never
  the only label. Validation errors are announced via `aria-describedby` +
  `aria-invalid`, not color alone.
- **Loading states** (`Skeleton`, `Skeleton Line`): `aria-hidden="true"` on the
  skeleton itself (it's decorative), with the real content region carrying
  `aria-busy="true"` until it resolves.

## Keyboard navigation — the baseline for anything interactive

- Every interactive element is reachable and operable via keyboard alone —
  `Tab`/`Shift+Tab` to move focus, `Enter`/`Space` to activate, arrow keys
  within composite widgets (menus, tabs, radio groups), `Escape` to dismiss
  layered UI.
- Tab order follows visual/DOM order. Don't reorder focus with `tabindex`
  values other than `0` and `-1`.
- No keyboard trap: focus can always move away from any component, including
  by closing it with `Escape`.

## Focus rings — never suppressed

`:focus-visible` gets a visible ring on every interactive element, sourced
from `--sys-focus-ring-color`/`--sys-focus-ring-width`/`--sys-focus-ring-offset`
(defined globally in `packages/ui/src/styles/globals.css`). A component must
never ship `outline: none` (or Tailwind's `outline-none`) without providing an
equivalent, equally visible custom focus style in its place — and "equivalent"
means checked against real keyboard navigation in Storybook, not assumed.

## Before a component is Stable

Before a component is marked "Stable" in [COMPONENT_STATUS.md](./COMPONENT_STATUS.md) (with the design sign-off in [STABLE_SIGNOFF.md](./STABLE_SIGNOFF.md)), steps 1, 2 and 4 are required; step 3 is recommended:

1. The addon-a11y panel shows zero violations for every story/variant.
2. It's been tab-navigated with a keyboard only (no mouse) end to end.
3. It's been checked with at least one screen reader (VoiceOver on macOS is
   the baseline for this team) to confirm the accessible name, role, and state
   changes announce sensibly — automated tooling catches missing attributes,
   not confusing announcements.
4. Any component that manages focus (dialogs, menus, popovers) has been
   verified to both trap focus correctly while open and restore it to the
   trigger on close.

Components that skip step 1, 2 or 4 stay at "Review," not "Stable." Step 3
(screen reader) is no longer a gate for "Stable" (decision 2026-12-07, see
[DECISIONS.md](./DECISIONS.md)): run it when a component's names, roles or
announced states change, since automated tools cannot verify announcement
quality.
