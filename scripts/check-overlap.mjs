#!/usr/bin/env node
// Warns, never fails: lists the other open PRs (drafts too) that touch the same components or shared files as this one,
// so two people don't build the same thing at once. Posts or updates one comment on the PR.
// CI: GH_TOKEN, PR_NUMBER and GITHUB_REPOSITORY set. Locally: node scripts/check-overlap.mjs <pr> [--dry-run]
import { execFileSync } from 'node:child_process';

const pr = Number(process.env.PR_NUMBER || process.argv[2]);
const dry = process.argv.includes('--dry-run');
const repo = process.env.GITHUB_REPOSITORY || execFileSync('gh', ['repo', 'view', '--json', 'nameWithOwner', '--jq', '.nameWithOwner'], { encoding: 'utf8' }).trim();
const gh = (a) => execFileSync('gh', a, { encoding: 'utf8' });
const MARK = '<!-- overlap-check -->';
const IGNORE = [/^\.changeset\//, /^\.context\/COMPONENT_STATUS\.md$/, /\/index\.ts$/, /CHANGELOG\.md$/, /^pnpm-lock\.yaml$/];

// A component is its folder + base name, whatever the file (Card.tsx, Card.stories.tsx, Card.test.tsx).
const key = (f) => {
  if (IGNORE.some((r) => r.test(f))) return null;
  const m = f.match(/^packages\/ui\/src\/components\/(.+?)\/([^/]+?)(\.stories|\.test)?\.tsx?$/);
  return m ? `${m[1]}/${m[2]}` : f;
};
const keys = (files) => new Set(files.map((f) => key(f.path)).filter(Boolean));

const mine = keys(JSON.parse(gh(['pr', 'view', String(pr), '-R', repo, '--json', 'files'])).files);
const others = JSON.parse(gh(['pr', 'list', '-R', repo, '--state', 'open', '--limit', '100', '--json', 'number,title,author,isDraft,files']))
  .filter((p) => p.number !== pr && p.author.login !== 'app/github-actions');
const hits = others
  .map((p) => ({ ...p, shared: [...keys(p.files)].filter((k) => mine.has(k)) }))
  .filter((p) => p.shared.length);

const body = hits.length
  ? `${MARK}\n**Overlap:** other open PRs touch the same components or files. Agree who goes first (the other rebases after it merges), or combine them.\n\n` +
    hits.map((p) => `- #${p.number} ${p.isDraft ? '(draft) ' : ''}${p.title} by @${p.author.login}: ${p.shared.map((s) => `\`${s}\``).join(', ')}`).join('\n')
  : `${MARK}\n**Overlap:** no other open PR touches these components.`;
console.log(body);
if (dry) process.exit(0);

const existing = JSON.parse(gh(['api', `repos/${repo}/issues/${pr}/comments`, '--paginate']))
  .find((c) => c.body.startsWith(MARK));
if (existing) {
  if (existing.body !== body) gh(['api', '-X', 'PATCH', `repos/${repo}/issues/comments/${existing.id}`, '-f', `body=${body}`]);
} else if (hits.length) {
  gh(['pr', 'comment', String(pr), '-R', repo, '--body', body]);
}
