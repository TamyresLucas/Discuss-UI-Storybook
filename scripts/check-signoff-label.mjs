#!/usr/bin/env node
// Design sign-off label: a PR that changes component code or tokens says whether it needs the weekly Stable sign-off
// (.context/STABLE_SIGNOFF.md, "What needs sign-off"): label `design-signoff` or `no-signoff`.
// Usage (CI): node scripts/check-signoff-label.mjs --since origin/main   (reads the labels from $GITHUB_EVENT_PATH)
// Locally: node scripts/check-signoff-label.mjs --since origin/main --labels design-signoff
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';

const args = process.argv.slice(2);
const opt = (k) => (args.includes(k) ? args[args.indexOf(k) + 1] : undefined);
const since = opt('--since') ?? 'origin/main';
let labels = (opt('--labels') ?? '').split(',').filter(Boolean);
if (!labels.length && process.env.GITHUB_EVENT_PATH) {
  const ev = JSON.parse(fs.readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8'));
  labels = (ev.pull_request?.labels ?? []).map((l) => l.name);
}

const changed = execFileSync('git', ['diff', '--name-only', `${since}...HEAD`], { encoding: 'utf8' }).split('\n').filter(Boolean);
const design = changed.filter(
  (f) =>
    (f.startsWith('packages/ui/src/components/') && /\.tsx?$/.test(f) && !/\.(stories|test)\.tsx?$/.test(f) && !f.endsWith('/index.ts')) ||
    (f.startsWith('packages/tokens/src/') && !f.endsWith('.d.ts')),
);

if (!design.length) {
  console.log('Design sign-off label: no component or token code changed, no label needed.');
  process.exit(0);
}
const has = ['design-signoff', 'no-signoff'].filter((l) => labels.includes(l));
if (has.length === 1) {
  console.log(`Design sign-off label: ${has[0]} (${design.length} component or token file(s) changed).`);
  process.exit(0);
}
console.error(
  has.length === 2
    ? 'Design sign-off label: the PR has both `design-signoff` and `no-signoff`; keep one.'
    : `Design sign-off label: this PR changes component or token code:\n${design.map((f) => `  ${f}`).join('\n')}\n` +
        'Add `design-signoff` if it adds a component or changes how an existing state looks or behaves (or a token value, or removes/renames a variant or prop), ' +
        'or `no-signoff` if it only adds a variant or prop, refactors, or restores the documented look. See .context/STABLE_SIGNOFF.md.',
);
process.exit(1);
