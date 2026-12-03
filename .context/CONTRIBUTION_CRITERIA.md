# Contribution criteria: does it go in the design system?

Use this before adding a new component, or a new variant or prop, to
`packages/ui`, whether the idea comes from a designer, a product repo (such as
Activity Builder) or an automated scan. A "no" is a valid outcome: it keeps the
library small and generic. A component that goes in always gets its story
([STORYBOOK_RULES.md](./STORYBOOK_RULES.md)), test and changeset.

## 1. Which of three levels is it?

Every candidate is one of three (Brad Frost's vocabulary):

| Level | What it is | Example | Where it lives |
|---|---|---|---|
| **Design-system component** | Free of product content and context, built for reuse anywhere | Button, Tag, Table, QuoteChip | `packages/ui`, with a Storybook page |
| **Recipe** | A fixed composition of design-system components that one product uses repeatedly | An activity summary card, a study settings panel | The product repo |
| **Snowflake** | A one-off for a single use case, unlikely to be reused | A one-screen onboarding illustration | The product repo, local to its screen |

A recipe can move up into the design system later, but only once it has been
made generic. Product-specific pieces make the library harder to use for
everyone.

## 2. The checklist

A candidate goes in only if it passes all of these. The first three are the
proposal check (is it worth building?); the last three are checked on the PR
(is it built well enough to publish?).

**Proposal**
1. **Free of product content.** It still makes sense with other text and data.
   If it needs one product's types, state, copy or AI calls, it is a recipe.
2. **Shared need.** There is evidence it is needed in more than one place: two
   or more uses in a product, or the same pattern in another product. A common
   rule of thumb is to wait for the third occurrence.
3. **Unique.** It does not duplicate an existing component. If it is close to
   one, change that component (a variant or an optional prop) instead of adding
   a new one, or show that the new one clearly replaces it.

**On the PR**
4. **Reviewable design.** Figma is optional: components are often designed
   directly in code. The Storybook page is the design to review; if a Figma
   design exists, cite it in the component's comment and the PR. A missing
   Figma file never blocks a PR, a merge or a release.
5. **Consistent and general.** It reuses tokens and existing components
   ([COMPONENT_CONTRACTS.md](./COMPONENT_CONTRACTS.md),
   [DESIGN_TOKENS.md](./DESIGN_TOKENS.md)), and its API is cut down to what is
   useful across products, not one product's edge cases.
6. **Usable.** It meets [ACCESSIBILITY_GUIDELINES.md](./ACCESSIBILITY_GUIDELINES.md)
   (keyboard, screen reader, contrast) and has a `play` story for any
   interaction.

Also weigh **ownership**: once it is in, this repo maintains it for every
consumer.

## 3. Signals for a quick first sort

To sort many candidates (for example a scan of a product repo), these code
signals predict the level before anyone reads the component closely.

**Probably a recipe or snowflake (would add clutter)**
- Imports product code: app state, app types, API or AI calls, routing.
- Product words in its name or props (Activity, Study, Quality, Brief).
- Fixed product copy inside it.
- A whole screen or panel built from many design-system parts.
- Used once, in one product.

**Probably a design-system component**
- Props are only text, content slots, flags and callbacks; no product imports.
- Generic markup built by hand: a styled raw `<button>`, a row, a chip, a list
  of steps.
- Used in two or more places, or the same pattern exists in another product.
- Fills a gap the system already plans: a `Planned` row in
  [COMPONENT_STATUS.md](./COMPONENT_STATUS.md) (Breadcrumb, Sheet, Popover, ...).
- A product file marked as a local stand-in until a design-system component is
  released.
- Mostly restyles an existing design-system component through `className`:
  this points to a **change** to that component, not a new one.

Candidates that match neither list get a closer look by a person (or an AI
review) before the proposal check.

## 4. Outcomes

Every candidate ends in one of three outcomes, and each is recorded so it is not
raised again:

- **Promoted:** built here with story, test and changeset, then adopted by the
  product, which deletes its local copy.
- **Stays local:** a recipe or snowflake. Note in the product repo why it stays
  local (a line in the component's doc comment is enough).
- **Rejected:** the pattern should not be used (it duplicates or conflicts with
  an existing component). The product moves to the existing component.

## 5. Changing an existing component

The same checks apply to a change: it must be useful beyond one product and
must not break existing consumers. Additive changes (a new optional prop or
variant) are `minor`; visual fixes are `patch`; removing, renaming or changing a
default is breaking and needs the owner's approval. The story is updated in the
same PR.

## Sources

- Brad Frost, [Design system components, recipes, and snowflakes](https://bradfrost.com/blog/post/design-system-components-recipes-and-snowflakes/)
- GOV.UK Design System, [Contribution criteria](https://design-system.service.gov.uk/community/contribution-criteria) and [Propose a component or pattern](https://design-system.service.gov.uk/community/propose-a-component-or-pattern/)
- EightShapes (Nathan Curtis), [Design System Contribution Criteria](https://medium.com/eightshapes-llc/i-made-this-does-it-go-in-the-system-3b67b9894531)
- Snowflake outcomes (Mike Rivera, via Frost): [summary](https://knowledge-beryl.vercel.app/20220704125509-design-systems-snowflakes)
