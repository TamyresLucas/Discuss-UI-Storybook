# Stable sign-off

How a component moves from `Review` to `Stable`. Three designers review in
Slack by **lazy consensus**: one 👍 and no 👎 by Thursday signs a component
off, so nobody has to react to everything, and a meeting happens only when
someone objects. The weekly rounds
are run by the `ds-stable-review` skill (plugin `discuss-ds-workflow`), with
this repo's values in `.claude/ds-stable-review.json`.

## Who and where

- **Channel:** #discuss-ui.
- **Reviewers:** the three designers listed in `.claude/ds-stable-review.json`.
  Only 👍 (sign off) and 👎 (needs changes) count. Other emoji, and reactions
  from anyone else, are ignored.
- **Review meeting:** "Discuss UI - Design review", Thursdays 1:00–1:30 pm
  (Toronto), with Google Meet transcription on.

## The weekly round

1. **Monday:** up to 5 items are posted (new components and changes to existing states), one message each, with a link to
   the component's Storybook page. Components carried over from earlier weeks go
   first, then new ones, oldest first.
2. **Monday to Thursday:** each reviewer reacts 👍 (sign off) or 👎 (needs
   changes, with a reply in the thread saying what).
3. **Wednesday:** one reminder in the channel listing the items nobody has
   reacted to yet.
4. **Thursday morning:** the round closes. Items with one 👍 or more and no 👎
   are signed off; items with a 👎 make the meeting agenda, posted in the
   channel with what was said; if there is none, the meeting is skipped ("nothing
   to review this week"). Items nobody reacted to carry over.
5. **After the meeting:** the decisions are read from the transcript and posted
   in each component's thread, with its owner, for correction if misread.
6. **Signed off:** a new component gets one PR that changes its story tag to
   `status:stable` and its row in [COMPONENT_STATUS.md](./COMPONENT_STATUS.md);
   a change gets a comment on the PR that made it. Both record who signed off
   and when (reactions can be removed later; GitHub is the record).

| Reactions by Thursday | What happens |
|---|---|
| One 👍 or more, no 👎 | Signed off (`Stable` for a new component) |
| Any 👎 | Discussed at Thursday's review |
| None | Carries over to next week (first in the next round) |

## Changes and resubmission

- After a 👎, the owner agreed at the meeting makes the change (a design-system
  PR) and replies **resubmit** in the component's thread. A new sign-off message
  is posted in that thread; only reactions on it count.
- **What needs sign-off:** a new component, and a change to how an existing
  state of a component looks or behaves (default, hover, focus, pressed,
  disabled, error, selected, loading: colour, size, spacing, type, border, or
  what clicking, the keyboard or focus does), a token value that changes, and a
  variant or prop that is removed or renamed. **No sign-off:** a new variant or
  prop that leaves the existing ones alone, stories, docs and tests, refactors
  with no visible change, a fix that restores the documented look, a new token.
- **Every PR that changes component or token code says which:** label
  `design-signoff` or `no-signoff` (`ds-change` adds it; the "Sign-off label"
  check fails until one is there). The Monday round picks up merged
  `design-signoff` PRs.
- **Nothing waits on sign-off:** a changed component stays `Stable`, and a 👎
  leads to a follow-up fix, not a demotion. Releases are never held for a round.

## Maintainer changes

While the system is being built and documented, the maintainer named in
`.claude/ds-stable-review.json` (`maintainer`) has a lighter path: a PR by the
maintainer that needs sign-off (a new component or a state change) is posted
in the round as **FYI**. It needs no 👍: it is signed off on Thursday unless
someone gives it a 👎, which takes it to the meeting like any other item. FYI
items don't count toward the five a week. Everyone else's items follow the
normal rule. This is a deliberate exception for the build-out phase, to be
reviewed at the first quarterly review (`maintainerUntil`).

## Keeping it light

Five items a week at most, about 15 minutes of reacting; the meeting only when
there is a 👎; the bookkeeping (posting, reminder, agenda, notes from the
transcript, PRs and records) is automated. Review the process every quarter:
items signed off, 👎 rate, carry-overs, and time spent.

## Starting point

All components built before 2026-12-07 were signed off together as `Stable` on
that date. The first weekly round is on Monday 2026-12-14.
