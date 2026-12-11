#!/usr/bin/env node
// Requires a changeset only when a PR changes code that ships in a published package (@discuss-ds/ui, @discuss-ds/tokens):
// their source, styles, build config or package.json. Stories, tests, Storybook docs pages and test config don't ship,
// so a PR that only changes those (or docs, CI, scripts) needs no changeset, and no empty one either: empty changesets
// left on main make the release step skip publishing ("All changesets are empty; not creating PR").
// Usage: node scripts/check-changeset.mjs [--since origin/main] [--list]   (--list: print the decision for stdin paths)
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';

const args = process.argv.slice(2);
const since = args.includes('--since') ? args[args.indexOf('--since') + 1] : 'origin/main';

const PACKAGES = ['packages/ui/', 'packages/tokens/'];
const NOT_SHIPPED = [
  /\.(stories|test|spec)\.[cm]?[jt]sx?$/, // stories and tests
  /\.mdx?$/, // Storybook docs pages, READMEs
  /\/src\/docs\//,
  /\/__tests__\//,
  /\/CHANGELOG\.md$/, // written by changesets itself
  /\/vitest\.(config|setup)\.[cm]?[jt]s$/,
  /\/figma-snapshot\.json$/, // drift check input, not in `files`
];

export const ships = (file) => PACKAGES.some((p) => file.startsWith(p)) && !NOT_SHIPPED.some((re) => re.test(file));

if (args.includes('--list')) {
  for (const file of fs.readFileSync(0, 'utf8').split('\n').filter(Boolean)) console.log(`${ships(file) ? 'ships ' : 'no    '} ${file}`);
  process.exit(0);
}

const files = execFileSync('git', ['diff', '--name-only', `${since}...HEAD`], { encoding: 'utf8' }).split('\n').filter(Boolean);
const shipped = files.filter(ships);
if (!shipped.length) {
  console.log('No changeset needed: nothing that ships in a published package changed (stories, tests, docs, CI and scripts don\'t).');
  process.exit(0);
}
console.log(`A changeset is needed: published code changed:\n${shipped.map((f) => `  ${f}`).join('\n')}`);
const status = spawnSync('pnpm', ['exec', 'changeset', 'status', `--since=${since}`], { stdio: 'inherit' });
process.exit(status.status ?? 1);
