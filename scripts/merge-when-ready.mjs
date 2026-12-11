#!/usr/bin/env node
// Merges ready pull requests into main, one at a time, so nobody has to click Merge (.github/workflows/merge-when-ready.yml).
// The rules are on the Contributing page ("Merging"):
//
//   - Approved: a maintainer's own PR is approved by being opened (they asked for the change). Anyone else's needs an
//     approving review from someone other than its author, and a maintainer's approval if it touches a CODEOWNERS path.
//     A pending "Changes requested" review blocks any PR.
//   - Green: every check and status on the PR's latest commit passed. High risk stays pending until a maintainer adds
//     `risk-approved` (risk.yml), so it waits here too.
//   - Up to date: a PR behind main is updated first and merged only after its checks pass again on the updated code,
//     so main is never broken by two PRs that each passed alone.
//   - One at a time, oldest first. Each run merges at most one PR or updates at most one branch; the merge's push to
//     main starts the next run.
//   - Never: drafts, the "Version Packages" PR (a release stays the maintainer's click), or a PR labelled `do-not-merge`.
//
// Merges and branch updates need MERGE_TOKEN (the RELEASE_TOKEN secret): with GITHUB_TOKEN, the merge's push and the
// updated branch would start no workflows, so no Release, no CI on the update and no merge email. Without it the
// script only reports what it would do. Pure Node, no dependencies.
//
//   GH_TOKEN=… GITHUB_REPOSITORY=owner/repo node scripts/merge-when-ready.mjs      # report only
//   … MERGE_TOKEN=… node scripts/merge-when-ready.mjs                              # act
import { appendFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

// The maintainer's accounts (personal and work). Keep in step with CODEOWNERS.
export const MAINTAINERS = ['TamyresLucas', 'tamyreslucas-discuss'];
export const OPT_OUT_LABEL = 'do-not-merge';
export const RELEASE_BRANCH = 'changeset-release/main';
const MARKER = '<!-- merge-when-ready -->';

// --- Pure decisions (tested in scripts/merge-when-ready.test.mjs) ------------------------------------------------

/** CODEOWNERS rules as { pattern, owners }; the last matching rule wins, as on GitHub. */
export function parseCodeowners(text) {
  return text
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'))
    .map((l) => {
      const parts = l.split(/(?<!\\)\s+/);
      return { pattern: parts[0].replace(/\\ /g, ' '), owners: parts.slice(1).map((o) => o.replace(/^@/, '')) };
    });
}

export function ownersOf(path, rules) {
  let owners = [];
  for (const { pattern, owners: o } of rules) {
    const p = pattern.replace(/^\//, '');
    const hit = p.endsWith('/') ? path.startsWith(p) : path === p || path.startsWith(`${p}/`);
    if (hit) owners = o;
  }
  return owners;
}

/** The latest decisive review state per reviewer (comments don't count), without the PR's author. */
export function latestReviews(reviews, author) {
  const latest = new Map();
  for (const r of reviews) {
    if (!r.author || r.author === author || !['APPROVED', 'CHANGES_REQUESTED', 'DISMISSED'].includes(r.state)) continue;
    latest.set(r.author, r.state);
  }
  return latest;
}

/** Whether the PR may merge once green and up to date; `reason` says why not. */
export function approval(pr, rules) {
  const latest = latestReviews(pr.reviews, pr.author);
  const blockers = [...latest].filter(([, s]) => s === 'CHANGES_REQUESTED').map(([who]) => who);
  if (blockers.length) return { ok: false, reason: `changes requested by ${blockers.join(', ')}` };
  // High risk waits for the maintainer's `risk-approved` label (risk.yml), for anyone's PR: skip it rather than let its
  // pending status hold up the queue.
  if (pr.labels.includes('risk:high') && !pr.labels.includes('risk-approved'))
    return { ok: false, reason: 'high risk: waiting for the maintainer to add risk-approved' };
  if (MAINTAINERS.includes(pr.author)) return { ok: true, reason: "maintainer's own PR" };
  const approvers = [...latest].filter(([, s]) => s === 'APPROVED').map(([who]) => who);
  if (!approvers.length) return { ok: false, reason: 'waiting for an approving review from someone other than the author' };
  const owned = pr.files.filter((f) => ownersOf(f, rules).some((o) => MAINTAINERS.includes(o)));
  if (owned.length && !approvers.some((a) => MAINTAINERS.includes(a)))
    return { ok: false, reason: `touches maintainer-owned files (${owned.slice(0, 3).join(', ')}): waiting for the maintainer's approval` };
  return { ok: true, reason: `approved by ${approvers.join(', ')}` };
}

export const STUCK_AFTER_MINUTES = 60;

/**
 * SUCCESS → green, FAILURE/ERROR → failing, anything else (pending, expected, none yet) → pending, or stuck once the
 * latest commit is over STUCK_AFTER_MINUTES old, so one check that never reports can't hold up the queue.
 */
export function checks(rollupState, minutesSinceCommit = 0) {
  if (rollupState === 'SUCCESS') return 'green';
  if (rollupState === 'FAILURE' || rollupState === 'ERROR') return 'failing';
  return minutesSinceCommit > STUCK_AFTER_MINUTES ? 'stuck' : 'pending';
}

/**
 * Picks this run's one action from the open PRs, oldest first.
 * Each PR: { number, author, isDraft, headRefName, labels, mergeable, checks, behindBy, approval }.
 * Returns { action: 'merge' | 'update' | 'wait' | 'none', pr?, reason, skipped: [{ number, reason }] }.
 */
export function decide(prs) {
  const skipped = [];
  const queue = [];
  for (const pr of [...prs].sort((a, b) => a.number - b.number)) {
    const why =
      pr.isDraft ? 'draft'
      : pr.headRefName === RELEASE_BRANCH ? 'the release PR is merged by hand'
      : pr.labels.includes(OPT_OUT_LABEL) ? `labelled ${OPT_OUT_LABEL}`
      : !pr.approval.ok ? pr.approval.reason
      : pr.mergeable === 'CONFLICTING' ? 'conflicts with main: its author must resolve them'
      : pr.checks === 'failing' ? 'a check failed'
      : pr.checks === 'stuck' ? `a check has been pending for over ${STUCK_AFTER_MINUTES} minutes`
      : null;
    if (why) skipped.push({ number: pr.number, reason: why });
    else queue.push(pr);
  }
  const ready = queue.find((pr) => pr.checks === 'green' && pr.behindBy === 0 && pr.mergeable === 'MERGEABLE');
  if (ready) return { action: 'merge', pr: ready, reason: 'approved, green and up to date', skipped };
  // An up-to-date PR whose checks are still running is the one in flight: let it finish before touching another.
  const inFlight = queue.find((pr) => pr.checks === 'pending' && pr.behindBy === 0);
  if (inFlight) return { action: 'wait', pr: inFlight, reason: 'checks running on the up-to-date branch', skipped };
  const behind = queue.find((pr) => pr.checks === 'green' && pr.behindBy > 0);
  if (behind) return { action: 'update', pr: behind, reason: `${behind.behindBy} commit(s) behind main`, skipped };
  if (queue.length) return { action: 'wait', pr: queue[0], reason: 'checks running', skipped };
  return { action: 'none', reason: 'nothing ready', skipped };
}

// --- GitHub I/O --------------------------------------------------------------------------------------------------

async function main() {
  const repo = process.env.GITHUB_REPOSITORY;
  const readToken = process.env.GH_TOKEN ?? process.env.GITHUB_TOKEN;
  const writeToken = process.env.MERGE_TOKEN || '';
  if (!repo || !readToken) throw new Error('Set GITHUB_REPOSITORY and GH_TOKEN.');
  const [owner, name] = repo.split('/');

  const api = async (path, { method = 'GET', body, token = readToken } = {}) => {
    const res = await fetch(`https://api.github.com${path}`, {
      method,
      headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' },
      body: body && JSON.stringify(body),
    });
    const data = res.status === 204 ? null : await res.json().catch(() => null);
    if (!res.ok) throw new Error(`${method} ${path}: ${res.status} ${data?.message ?? ''}`);
    return data;
  };
  const graphql = (query, variables) =>
    api('/graphql', { method: 'POST', body: { query, variables } }).then((r) => {
      if (r.errors) throw new Error(JSON.stringify(r.errors));
      return r.data;
    });

  const { repository } = await graphql(
    `query($owner: String!, $name: String!) {
      repository(owner: $owner, name: $name) {
        defaultBranchRef { name }
        pullRequests(states: OPEN, first: 50, orderBy: { field: CREATED_AT, direction: ASC }) {
          nodes {
            number title isDraft headRefName headRefOid baseRefName mergeable
            author { login }
            labels(first: 30) { nodes { name } }
            reviews(last: 100) { nodes { state author { login } } }
            files(first: 100) { nodes { path } }
            commits(last: 1) { nodes { commit { committedDate statusCheckRollup { state } } } }
          }
        }
      }
    }`,
    { owner, name },
  );
  const base = repository.defaultBranchRef.name;
  let codeowners = '';
  try {
    const f = await api(`/repos/${repo}/contents/.github/CODEOWNERS?ref=${base}`);
    codeowners = Buffer.from(f.content, 'base64').toString('utf8');
  } catch {
    // No CODEOWNERS: no file needs the maintainer's approval.
  }
  const rules = parseCodeowners(codeowners);

  const prs = [];
  for (const n of repository.pullRequests.nodes.filter((p) => p.baseRefName === base)) {
    const pr = {
      number: n.number,
      title: n.title,
      author: n.author?.login ?? '',
      isDraft: n.isDraft,
      headRefName: n.headRefName,
      headRefOid: n.headRefOid,
      labels: n.labels.nodes.map((l) => l.name),
      mergeable: n.mergeable,
      checks: checks(
        n.commits.nodes[0]?.commit.statusCheckRollup?.state,
        (Date.now() - Date.parse(n.commits.nodes[0]?.commit.committedDate ?? Date.now())) / 60000,
      ),
      reviews: n.reviews.nodes.map((r) => ({ state: r.state, author: r.author?.login })),
      files: n.files.nodes.map((f) => f.path),
    };
    pr.approval = approval(pr, rules);
    pr.behindBy = (await api(`/repos/${repo}/compare/${base}...${pr.headRefOid}`)).behind_by;
    prs.push(pr);
  }

  const decision = decide(prs);
  const acting = Boolean(writeToken);
  let outcome = acting ? '' : ' (report only: add the RELEASE_TOKEN secret to merge and update branches)';

  if (acting && decision.action === 'merge') {
    const { pr } = decision;
    await api(`/repos/${repo}/pulls/${pr.number}/merge`, {
      method: 'PUT',
      token: writeToken,
      body: { sha: pr.headRefOid, merge_method: 'merge' },
    });
    outcome = ' → merged';
  } else if (acting && decision.action === 'update') {
    const { pr } = decision;
    await api(`/repos/${repo}/pulls/${pr.number}/update-branch`, {
      method: 'PUT',
      token: writeToken,
      body: { expected_head_sha: pr.headRefOid },
    });
    outcome = ' → updated from main; merges after its checks pass again';
  }

  // One comment per PR, edited in place, only while its author must act (a conflict); removed once resolved.
  if (acting) {
    for (const pr of prs.filter((p) => !p.isDraft && p.headRefName !== RELEASE_BRANCH)) {
      const comments = await api(`/repos/${repo}/issues/${pr.number}/comments?per_page=100`);
      const mine = comments.find((c) => c.body.includes(MARKER));
      const conflicted = pr.approval.ok && pr.mergeable === 'CONFLICTING' && !pr.labels.includes(OPT_OUT_LABEL);
      const body = `${MARKER}\n@${pr.author} this PR is approved but conflicts with \`${base}\`. Merge \`${base}\` into the branch and resolve the conflicts; it merges on its own once its checks pass.`;
      if (conflicted && !mine) await api(`/repos/${repo}/issues/${pr.number}/comments`, { method: 'POST', token: writeToken, body: { body } });
      if (!conflicted && mine) await api(`/repos/${repo}/issues/comments/${mine.id}`, { method: 'DELETE', token: writeToken });
    }
  }

  const lines = [
    `## Merge when ready`,
    '',
    `**${decision.action}**${decision.pr ? ` #${decision.pr.number} (${decision.pr.title})` : ''}: ${decision.reason}${outcome}`,
    '',
    '| PR | Author | Approval | Checks | Behind main | Not merging because |',
    '| --- | --- | --- | --- | --- | --- |',
    ...prs.map((p) => {
      const skip = decision.skipped.find((s) => s.number === p.number);
      return `| #${p.number} | ${p.author} | ${p.approval.reason} | ${p.checks} | ${p.behindBy} | ${skip?.reason ?? ''} |`;
    }),
  ];
  console.log(lines.join('\n'));
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${lines.join('\n')}\n`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((e) => {
    console.error(e.message);
    process.exit(1);
  });
}
