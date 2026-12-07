<!-- One component (or one change) per PR. Open it as a draft as soon as you start: that is how others see you're on it. -->

**What**


**Behaviour changes for consumers** (none, or what callers must do)


**Checklist**
- [ ] Passes the [contribution criteria](../blob/main/.context/CONTRIBUTION_CRITERIA.md) (free of product content, shared need, unique), or is a fix
- [ ] Tokens only, no hardcoded colours or sizes
- [ ] Story updated (Default, a Variants/States grid, a `play` test for each interaction) and its `status:` tag matches the tracker
- [ ] Unit test for each behaviour
- [ ] Changeset (`pnpm changeset`; patch for a fix, minor for an addition)
- [ ] Label: `design-signoff` (new component, or an existing state looks/behaves differently) or `no-signoff` (added variant or prop, refactor, fix)
- [ ] No other open PR touches the same component (the "Overlap" comment says)
