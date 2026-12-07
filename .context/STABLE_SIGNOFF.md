# Stable sign-off

How a component moves from `Review` to `Stable`. Three designers sign off in
Slack, without a meeting unless something needs discussing. The weekly rounds
are run by the `ds-stable-review` skill (plugin `discuss-ds-workflow`), with
this repo's values in `.claude/ds-stable-review.json`.

## Who and where

- **Channel:** #discuss-ui.
- **Sign-off needs 👍 from all three reviewers** listed in
  `.claude/ds-stable-review.json`. Only 👍 counts as sign-off; 👎 means
  changes are needed. Other emoji, and reactions from anyone else, are ignored.
- **Review meeting:** "Discuss UI - Design review", Thursdays 1:00–1:30 pm
  (Toronto), with Google Meet transcription on.

## The weekly round

1. **Monday:** up to 10 components are posted, one message each, with a link to
   the component's Storybook page. Components carried over from earlier weeks go
   first, then new ones, oldest first.
2. **Monday to Thursday:** each reviewer reacts 👍 (sign off) or 👎 (needs
   changes, with a reply in the thread saying what).
3. **Wednesday:** a reminder in the thread of each component still missing a
   reaction, naming who hasn't reacted.
4. **Thursday morning:** the meeting agenda is posted in the channel: every
   component with a 👎, with what was said; or "nothing to review this week".
5. **After the meeting:** the decisions are read from the transcript and posted
   in each component's thread, with its owner, for correction if misread.
6. **Every weekday:** a component with 👍 from all three and no 👎 is promoted:
   one PR changes its story tag to `status:stable` and its row in
   [COMPONENT_STATUS.md](./COMPONENT_STATUS.md), and records who signed off and
   when (reactions can be removed later; the PR is the record).

| Reactions by Thursday | What happens |
|---|---|
| 👍 from all three, no 👎 | Promoted to `Stable` |
| Any 👎 | Discussed at Thursday's review |
| One or two 👍, no 👎 | Carries over to next week; the 👍 given are kept |
| None | Carries over to next week |

## Changes and resubmission

- After a 👎, the owner agreed at the meeting makes the change (a design-system
  PR) and replies **resubmit** in the component's thread. A new sign-off message
  is posted in that thread; only reactions on it count.
- **A Stable component that changes:** a new variant, prop or story keeps it
  `Stable` with no sign-off. A change to how an existing state looks or behaves
  (default, hover, focus, disabled, error, selected …) goes into the next round
  as a change to sign off; the component stays `Stable` meanwhile, and a 👎
  leads to a follow-up fix, not a demotion.

## Starting point

All components built before 2026-12-07 were signed off together as `Stable` on
that date. The first weekly round is on Monday 2026-12-14.
