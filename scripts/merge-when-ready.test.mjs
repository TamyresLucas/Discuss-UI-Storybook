// node --test scripts/  — the decisions of scripts/merge-when-ready.mjs, without GitHub.
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { approval, checks, decide, ownersOf, parseCodeowners } from './merge-when-ready.mjs';

const rules = parseCodeowners(`
# comment
/.github/                                               @TamyresLucas
/packages/ui/src/components/Buttons\\ &\\ Actions/Button.tsx  @TamyresLucas
/.context/                                              @TamyresLucas
/.context/COMPONENT_STATUS.md
`);

const pr = (over = {}) => ({
  number: 1, author: 'TamyresLucas', isDraft: false, headRefName: 'x', labels: [], mergeable: 'MERGEABLE',
  checks: 'green', behindBy: 0, reviews: [], files: [], approval: { ok: true, reason: '' }, ...over,
});

test('CODEOWNERS: escaped spaces, folders, and the last matching rule wins', () => {
  assert.deepEqual(ownersOf('packages/ui/src/components/Buttons & Actions/Button.tsx', rules), ['TamyresLucas']);
  assert.deepEqual(ownersOf('.github/workflows/ci.yml', rules), ['TamyresLucas']);
  assert.deepEqual(ownersOf('.context/COMPONENT_STATUS.md', rules), []);
  assert.deepEqual(ownersOf('packages/ui/src/components/Data Display/Table.tsx', rules), []);
});

test("the maintainer's own PR needs no review; anyone else's needs someone else's approval", () => {
  assert.equal(approval(pr(), rules).ok, true);
  assert.equal(approval(pr({ author: 'zbrogz' }), rules).ok, false);
  assert.equal(approval(pr({ author: 'zbrogz', reviews: [{ author: 'zbrogz', state: 'APPROVED' }] }), rules).ok, false);
  assert.equal(approval(pr({ author: 'zbrogz', reviews: [{ author: 'muriloboteon', state: 'APPROVED' }] }), rules).ok, true);
});

test("maintainer-owned files need the maintainer's approval", () => {
  const files = ['.github/workflows/ci.yml'];
  const byTeammate = pr({ author: 'zbrogz', files, reviews: [{ author: 'muriloboteon', state: 'APPROVED' }] });
  assert.equal(approval(byTeammate, rules).ok, false);
  const byMaintainer = pr({ author: 'zbrogz', files, reviews: [{ author: 'TamyresLucas', state: 'APPROVED' }] });
  assert.equal(approval(byMaintainer, rules).ok, true);
});

test('a pending "changes requested" blocks any PR until that reviewer approves', () => {
  assert.equal(approval(pr({ reviews: [{ author: 'zbrogz', state: 'CHANGES_REQUESTED' }] }), rules).ok, false);
  const later = [{ author: 'zbrogz', state: 'CHANGES_REQUESTED' }, { author: 'zbrogz', state: 'COMMENTED' }, { author: 'zbrogz', state: 'APPROVED' }];
  assert.equal(approval(pr({ reviews: later }), rules).ok, true);
});

test('high risk waits for risk-approved, even on the maintainer\'s PR', () => {
  assert.equal(approval(pr({ labels: ['risk:high'] }), rules).ok, false);
  assert.equal(approval(pr({ labels: ['risk:high', 'risk-approved'] }), rules).ok, true);
});

test('checks: green, failing, pending, and stuck after an hour', () => {
  assert.equal(checks('SUCCESS'), 'green');
  assert.equal(checks('FAILURE'), 'failing');
  assert.equal(checks('PENDING', 5), 'pending');
  assert.equal(checks(undefined, 5), 'pending');
  assert.equal(checks('PENDING', 61), 'stuck');
});

test('merges the oldest ready PR, one per run', () => {
  const d = decide([pr({ number: 3 }), pr({ number: 2 })]);
  assert.equal(d.action, 'merge');
  assert.equal(d.pr.number, 2);
});

test('never merges drafts, the release PR, do-not-merge, conflicts, failures or unapproved PRs', () => {
  const d = decide([
    pr({ number: 1, isDraft: true }),
    pr({ number: 2, headRefName: 'changeset-release/main' }),
    pr({ number: 3, labels: ['do-not-merge'] }),
    pr({ number: 4, mergeable: 'CONFLICTING' }),
    pr({ number: 5, checks: 'failing' }),
    pr({ number: 6, approval: { ok: false, reason: 'waiting' } }),
    pr({ number: 7, checks: 'stuck' }),
  ]);
  assert.equal(d.action, 'none');
  assert.deepEqual(d.skipped.map((s) => s.number), [1, 2, 3, 4, 5, 6, 7]);
});

test('a green PR behind main is updated, not merged', () => {
  const d = decide([pr({ number: 2, behindBy: 3 })]);
  assert.equal(d.action, 'update');
  assert.equal(d.pr.number, 2);
});

test('while an up-to-date PR runs its checks, nothing else is updated', () => {
  const d = decide([pr({ number: 2, behindBy: 1 }), pr({ number: 3, checks: 'pending' })]);
  assert.equal(d.action, 'wait');
  assert.equal(d.pr.number, 3);
});

test('a ready PR merges even while an older one is still behind', () => {
  const d = decide([pr({ number: 2, behindBy: 1 }), pr({ number: 3 })]);
  assert.equal(d.action, 'merge');
  assert.equal(d.pr.number, 3);
});

test('mergeability not yet known: wait', () => {
  assert.equal(decide([pr({ mergeable: 'UNKNOWN' })]).action, 'wait');
});
