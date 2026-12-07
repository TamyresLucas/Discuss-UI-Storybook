# Storybook Rules

## Format: CSF3, always

```tsx
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';

const meta = {
  title: 'Buttons & Actions/Button (Primary)',
  component: Button,
  parameters: { layout: 'centered' },
  tags: ['autodocs', 'source-shadcn'],
  argTypes: {
    variant: { control: 'select' },
  },
  args: { onClick: fn() },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { label: 'New activity' } };
export const Loading: Story = { args: { label: 'New activity', isLoading: true } };
```

No `storiesOf` legacy API, no CSF2 (`export default { title }; export const X = () => <Foo/>`)
— object-based `meta` + `satisfies Meta<typeof Component>` + `StoryObj` typing
throughout, so args are type-checked against the component's real props.

## File location and `title`

Stories live next to their component in
`packages/ui/src/components/<Folder>/` (see
[COMPONENT_CONTRACTS.md](./COMPONENT_CONTRACTS.md) for the full folder
shape). **The `title`, not the folder, sets the sidebar**: folders keep their
historical names (`Buttons & Actions/`, `Forms & Data Entry/`, …) while titles
follow the tree below, so a regroup never moves files or imports.

The sidebar has four top-level groups, in this order (enforced by `storySort`
in `apps/storybook/.storybook/preview.tsx`):

```
Introduction/   Welcome · Contributing · Component Status
Foundations/    Color · Typography · Spacing · Radius & Elevation · Motion · Icons
Components/     the core system, by purpose:
                Actions · Forms · Data Display · Tags & Badges · Identity ·
                Overlays & Feedback · Navigation
Patterns/       Discuss-specific compositions built from the core:
                AI Chat · Question Types · Research
```

A component goes in `Components/` when it is generic (it would make sense in
another product) and in `Patterns/` when it is named for Discuss's domain
(questions, research, the AI assistant). Introduction and Foundations are MDX
pages in `packages/ui/src/docs/`; Foundations read the token names from
`tokens.css`, so they never restate values.

**Naming.** `title` is `'<Group>/<Section>/<Component>'`, and the last part is
the exported component's name in words: `Dialog`, `Select`, `Number Input`,
`Data Table`, `Editable Tag`. No aliases or Figma frame names in the title
(`Dialog (Modal)`, `Toast (Sonner)`): put "Also called …" and the Figma frame
in the description. Never use a literal `/` in the last part.

**One page per component.** A component that is one import gets one page,
even when Figma splits it into several frames: `Button` covers primary,
secondary, icon-only and reaction buttons as stories. Its parts (`TableRow`,
`TabItem`, `SidebarNavItem`) go in `subcomponents` and get stories on the
parent's page, not pages of their own.

Inside a section, `storySort` puts `Overview` first and the rest
alphabetically, so adding a component needs no `preview.tsx` change; a new
section does. A section appears only once it holds an implemented component;
planned-only areas (Files & Documents, Layout & Structure) have no section yet.

Each section folder carries one `Overview.mdx` (title
`'<Group>/<Section>/Overview'`) — a one-paragraph description of what belongs
there, not a full doc page.

## Tags — the source/status vocabulary

Every story's `meta.tags` carries exactly one status tag and one source tag:

- **Status:** `status:in-progress`, `status:review`, `status:stable`,
  `status:deprecated`. (There is no `status:todo` story: a planned component
  has no story yet — see below.) Keep this in sync with
  [COMPONENT_STATUS.md](./COMPONENT_STATUS.md) — the tag and the tracker
  should never disagree about a component's stage.
- **Source:** `source-shadcn` (adapted from a shadcn/ui primitive) or
  `source-custom` (built for this product, no shadcn equivalent). Pick
  whichever matches [COMPONENT_STATUS.md](./COMPONENT_STATUS.md)'s Source
  column for that component.

Tags are filterable from the sidebar's funnel icon — this is deliberate, so
"show me everything still `status:review` (waiting for sign-off)" or "show me only `source-shadcn`
components" is a one-click filter, not a search through this doc.

## Default `argTypes` and controls

- Every `variant`/`size` prop gets an explicit `argTypes` entry with
  `control: 'select'` (or `'radio'` for ≤3 options) and the literal option list
  spelled out — never leave Storybook to infer it from the TS union, since
  inferred controls silently go stale if the type's options change without a
  corresponding argType update being noticed.
- Boolean props default to `control: 'boolean'` (Storybook's default —  don't
  override unless there's a reason).
- Color-like or date-like props follow the `matchers` already configured in
  `apps/storybook/.storybook/preview.tsx` (`/(background|color)$/i`,
  `/Date$/i`) — name new props consistently with those suffixes to pick up the
  matching control automatically instead of hand-configuring it.
- Callback props (`onClick`, `onOpenChange`, …) are wired with `fn()` from
  `storybook/test` in `args`, so invocations show up in the Actions panel.

## Coverage check (CI)

`pnpm stories:check` (`scripts/check-story-coverage.mjs`, run in CI) fails when
a component the package exports has no Storybook page: every exported component
must be a story's meta `component` or be listed in a story's `subcomponents`
(both give it a props table on the autodocs page; rendering it inside another
story is not enough). Exports that aren't components with props (a React
context, a helper) go in the script's `NOT_STORIES` list with a reason. On a
PR it also warns when a component file changed but none of its story files did.

## Autodocs

`tags: ['autodocs']` on every component's `meta`. Autodocs pulls the component's TSDoc comments
(see the `/** Is this the principal call to action? */`-style comments in the
Example `Button.tsx` for the expected density) — write real prop comments,
not restating the prop name.

## Interaction tests (`play` functions)

Any component with meaningful interactive behavior (opens/closes, toggles,
validates, navigates via keyboard) gets at least one story with a `play`
function driving it via `@storybook/test`'s `userEvent`/`within`, asserting the
resulting DOM state — this is what `@storybook/addon-vitest` runs as part of
`apps/storybook`'s component tests. A component with zero interactive
behavior (a static `Badge`, a `Divider`) doesn't need one.

CI runs these on every PR (the `storybook-tests` job in
`.github/workflows/ci.yml`), together with the accessibility check on every
story; locally, `pnpm --filter @discuss-ds/storybook test` (first time:
`pnpm --filter @discuss-ds/storybook exec playwright install chromium`).

## Variants and states: one grid, not one story each

Don't add a story per value of one arg (`Ghost`, `Outline`, `Subtle`, …):
Controls already covers that. A file has a `Default` story (the Controls
playground) plus, when the component has several visual variants or states,
one `Variants` / `States` story that shows them side by side with
`components/shared/VariantGrid.tsx` (story-only, not exported). Give a case
its own story only when a grid can't show it: it has a `play` function, needs
its own decorator or layout, or is a distinct composition (a list, a
controlled demo).

## Planned components have no story

A component that is only `Planned` in [COMPONENT_STATUS.md](./COMPONENT_STATUS.md)
has no story — the tracker is the build queue, and Storybook shows only what
exists. (The earlier "coming soon" `Placeholder` stories were removed.) When a
component is built:

1. Add `<Component>.tsx`, `.test.tsx`, `.stories.tsx` and `index.ts` together
   (component-first documentation).
2. Give the story the status tag and source tag, and `tags: ['autodocs']`.
3. Title it per the naming rule above (no `preview.tsx` change unless it opens a new section).
4. Update its row in [COMPONENT_STATUS.md](./COMPONENT_STATUS.md).

The tag, the story and the tracker move together.
