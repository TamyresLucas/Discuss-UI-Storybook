#!/usr/bin/env node
// Story coverage: every component exported by @discuss-ds/ui has a Storybook page.
// A component is covered when a story file names it as its meta `component` or lists it in `subcomponents`
// (both give it a props table on the autodocs page). Rendering it inside another story is not enough.
//
// Fails (exit 1) when an exported component is not covered. With --since <ref> (CI passes origin/main), also warns
// about component files changed in this PR whose covering story files were not touched, so stories stay current.
//
// Usage: node scripts/check-story-coverage.mjs [--since origin/main]
// Exceptions (not visual components, or documented on a parent page) go in NOT_STORIES below, with a reason.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const COMPONENTS = 'packages/ui/src/components';

// Exports that are not components with their own props, or that are documented on the parent's page in another way.
const NOT_STORIES = {
  TabNavigationContext: 'React context, not a component',
  formatDateTime: 'helper',
};

const args = process.argv.slice(2);
const since = args.includes('--since') ? args[args.indexOf('--since') + 1] : undefined;

const files = fs.readdirSync(COMPONENTS, { recursive: true }).map(String).map((f) => path.join(COMPONENTS, f));
// Only files the package actually exports: those re-exported by a section's index.ts (`export * from './X'`).
const exported = new Set();
for (const index of files.filter((f) => path.basename(f) === 'index.ts')) {
  for (const m of fs.readFileSync(index, 'utf8').matchAll(/export\s+\*\s+from\s+'\.\/([^']+)'/g))
    for (const ext of ['.tsx', '.ts']) exported.add(path.join(path.dirname(index), m[1] + ext));
}
const sources = files.filter((f) => exported.has(f) && fs.existsSync(f));
const stories = files.filter((f) => f.endsWith('.stories.tsx')).map((f) => ({ file: f, text: fs.readFileSync(f, 'utf8') }));

// Which components each story file documents.
const coveredBy = new Map();
for (const { file, text } of stories) {
  const names = [];
  const meta = text.match(/component:\s*([A-Z]\w*)/);
  if (meta) names.push(meta[1]);
  const subs = text.match(/subcomponents:\s*\{([^}]*)\}/);
  if (subs) names.push(...subs[1].split(',').map((s) => s.trim().split(/\s*:\s*/).pop()).filter((n) => /^[A-Z]/.test(n)));
  for (const n of names) coveredBy.set(n, [...(coveredBy.get(n) ?? []), file]);
}

// Exported components per source file: PascalCase values (not ALL_CAPS constants, not *Props / *Variants / types).
const exportsOf = (text) => {
  const names = new Set();
  for (const m of text.matchAll(/export\s+(?:const|function|class)\s+([A-Z]\w*)/g)) names.add(m[1]);
  for (const m of text.matchAll(/export\s*\{([^}]+)\}(?!\s*from)/g))
    for (const n of m[1].split(',')) {
      const name = n.trim().replace(/^type\s+/, '').split(/\s+as\s+/).pop();
      if (/^[A-Z]/.test(name) && !n.trim().startsWith('type ')) names.add(name);
    }
  return [...names].filter((n) => /[a-z]/.test(n) && !/(Props|Variants?)$/.test(n) && !(n in NOT_STORIES));
};

const missing = [];
const componentFiles = new Map(); // source file -> its components
for (const f of sources) {
  const names = exportsOf(fs.readFileSync(f, 'utf8'));
  if (names.length) componentFiles.set(f, names);
  for (const n of names) if (!coveredBy.has(n)) missing.push({ name: n, file: f });
}

const annotate = (level, file, message) => {
  if (process.env.GITHUB_ACTIONS) console.log(`::${level} file=${file}::${message}`);
  else console.log(`${level === 'error' ? 'ERROR' : 'warning'}: ${file}: ${message}`);
};

for (const { name, file } of missing)
  annotate('error', file, `${name} has no Storybook page: make it the meta \`component\` of a story, or list it in a story's \`subcomponents\` (or add it to NOT_STORIES in scripts/check-story-coverage.mjs with a reason).`);

if (since) {
  const changed = execFileSync('git', ['diff', '--name-only', `${since}...HEAD`], { encoding: 'utf8' }).split('\n').filter(Boolean).map(path.normalize);
  for (const f of changed) {
    const names = componentFiles.get(f);
    if (!names) continue;
    const storyFiles = [...new Set(names.flatMap((n) => coveredBy.get(n) ?? []))];
    if (storyFiles.length && !storyFiles.some((s) => changed.includes(s)))
      annotate('warning', f, `Changed without touching its stories (${storyFiles.map((s) => path.basename(s)).join(', ')}). If props, variants or behaviour changed, update the story in this PR.`);
  }
}

const total = [...componentFiles.values()].flat().length;
console.log(`Story coverage: ${total - missing.length}/${total} exported components have a Storybook page.`);
process.exit(missing.length ? 1 : 0);
