// Builds the Discuss design system as a Claude Design system: the files a
// "Design System" artifact keeps under project/, written to
// dist-claude-design/project/. Publishing them is a separate step (the
// ds-publish-claude-design skill), since only a Claude session can publish.
//
//   pnpm --filter @discuss-ds/claude-design build
//
// Everything comes from this repo: the components' source (packages/ui/src),
// the tokens (packages/tokens/src/tokens.css), the stories (live previews) and
// the package's built types (packages/ui/dist/index.d.ts, run `pnpm build` first).
import { build } from 'esbuild';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { buildTokens } from './lib/tokens.mjs';
import { readComponentDocs } from './lib/types.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../..');
const ui = join(root, 'packages/ui');
const uiSrc = join(ui, 'src');
const outRoot = join(here, 'dist-claude-design');
const out = join(outRoot, 'project');
const NS = 'DiscussDs';
const TITLE = 'Discuss Design System';
const FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Inter:wght@100..900&family=Bricolage+Grotesque:opsz,wght@12..96,200..800&family=JetBrains+Mono:wght@400;500&display=swap';

const uiPkg = JSON.parse(readFileSync(join(ui, 'package.json'), 'utf8'));
const tokensPkg = JSON.parse(readFileSync(join(root, 'packages/tokens/package.json'), 'utf8'));
const commit = execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: root }).toString().trim();
const now = new Date().toISOString();
const report = { version: uiPkg.version, tokens: tokensPkg.version, commit, builtAt: now, warnings: [] };

rmSync(outRoot, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const write = (path, text) => {
  const p = join(out, path);
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, text);
};

// ---------------------------------------------------------------- React as page globals
// The canvas and the previews supply React 18 as window.React / window.ReactDOM.
const JSX_SHIM = `
const R = window.React;
export const Fragment = R.Fragment;
export function jsx(type, props, key) { return R.createElement(type, key === undefined ? props : { ...props, key }); }
export const jsxs = jsx;
export const jsxDEV = jsx;
`;
const reactGlobals = {
  name: 'react-globals',
  setup(b) {
    b.onResolve({ filter: /^react(-dom)?(\/.*)?$/ }, (a) => ({ path: a.path, namespace: 'react-globals' }));
    b.onLoad({ filter: /.*/, namespace: 'react-globals' }, (a) => {
      if (a.path === 'react/jsx-runtime' || a.path === 'react/jsx-dev-runtime') return { contents: JSX_SHIM, loader: 'js' };
      if (a.path.startsWith('react-dom')) return { contents: 'module.exports = window.ReactDOM;', loader: 'js' };
      return { contents: 'module.exports = window.React;', loader: 'js' };
    });
  },
};
const guardScript = (code, file) => {
  if (/<\/script|<!--/i.test(code)) {
    code = code.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
    report.warnings.push(`${file}: escaped a literal </script or <!-- in the output`);
  }
  return code;
};

// ---------------------------------------------------------------- 1. bundle.js
const uiExports = await import(pathToUrl(join(ui, 'dist/index.js'))).catch(() => null);
if (!uiExports) throw new Error('packages/ui/dist is missing: run `pnpm --filter @discuss-ds/ui build` first.');
const exportNames = Object.keys(uiExports).sort();
const isComponentName = (n) => /^[A-Z][A-Za-z0-9]*$/.test(n);
const componentNames = exportNames.filter((n) => {
  if (!isComponentName(n)) return false;
  const v = uiExports[n];
  return typeof v === 'function' || (v && typeof v === 'object' && v.$$typeof);
});

const bundleRes = await build({
  stdin: { contents: `export * from ${JSON.stringify(join(uiSrc, 'index.ts'))};`, resolveDir: uiSrc, loader: 'ts' },
  bundle: true,
  format: 'iife',
  globalName: NS,
  platform: 'browser',
  target: 'es2019',
  minify: true,
  jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"' },
  loader: { '.css': 'empty', '.svg': 'dataurl', '.png': 'dataurl' },
  plugins: [reactGlobals],
  write: false,
  legalComments: 'none',
});
let bundleJs = bundleRes.outputFiles[0].text;
const header = `/* @ds-bundle: ${JSON.stringify({ format: 4, namespace: NS, components: componentNames.map((name) => ({ name })) })} */\n`;
bundleJs = header + guardScript(bundleJs.replace(/^var DiscussDs=/, `window.${NS}=`), 'components/bundle.js');
write('components/bundle.js', bundleJs);
const bundleMB = Buffer.byteLength(bundleJs) / 1e6;
report.bundleMB = Number(bundleMB.toFixed(2));
if (bundleMB > 6) throw new Error(`bundle.js is ${bundleMB.toFixed(2)} MB; the limit is 6 MB.`);

// ---------------------------------------------------------------- 2. bundle.css (Tailwind over the components and stories)
const cssIn = join(here, 'out/bundle-input.css');
mkdirSync(dirname(cssIn), { recursive: true });
writeFileSync(
  cssIn,
  `@import url('${FONTS_URL}');\n@import ${JSON.stringify(join(uiSrc, 'styles/globals.css'))};\n@source ${JSON.stringify(join(uiSrc, 'components'))};\n` +
    `body { font-family: var(--sys-font-family-sans); color: var(--sys-color-foreground); background: var(--sys-color-surface-background); }\n`,
);
const cssOut = join(here, 'out/bundle.css');
execFileSync(join(here, 'node_modules/.bin/tailwindcss'), ['-i', cssIn, '-o', cssOut, '--minify'], { cwd: ui, stdio: 'pipe' });
let bundleCss = readFileSync(cssOut, 'utf8');
if (/<\/style/i.test(bundleCss)) bundleCss = bundleCss.replace(/<\/style/gi, '<\\/style');
write('components/bundle.css', bundleCss);
report.cssKB = Math.round(Buffer.byteLength(bundleCss) / 1024);

// ---------------------------------------------------------------- 3. tokens.json + tokens.css
const tokenCss = readFileSync(join(root, 'packages/tokens/src/tokens.css'), 'utf8');
const { tokensJson, tokensCss, tokensCard, skipped } = buildTokens(tokenCss, { title: TITLE, version: tokensPkg.version, commit, now });
write('tokens.json', JSON.stringify(tokensJson, null, 2) + '\n');
write('tokens.css', tokensCss);
report.tokensSkipped = skipped;

// ---------------------------------------------------------------- 4. types and props
const dts = readFileSync(join(ui, 'dist/index.d.ts'), 'utf8');
write('components/index.d.ts', dts);
const docs = readComponentDocs(join(ui, 'dist/index.d.ts'), componentNames, join(uiSrc, 'components'));

// ---------------------------------------------------------------- 5. stories → live previews
function storyFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return storyFiles(p);
    return name.endsWith('.stories.tsx') ? [p] : [];
  });
}
const componentsDir = join(uiSrc, 'components');
const exported = new Set(exportNames);
// Component modules imported by a story come from window.DiscussDs; anything else a story uses is bundled with it.
const dsGlobal = {
  name: 'ds-global',
  setup(b) {
    b.onResolve({ filter: /^\.\.?\// }, (a) => {
      if (!a.importer || a.importer.endsWith('.stories.tsx') === false) return undefined;
      const abs = resolve(a.resolveDir, a.path);
      const candidates = [abs + '.tsx', abs + '.ts', join(abs, 'index.ts')];
      const file = candidates.find((c) => existsSync(c));
      if (!file || !file.startsWith(componentsDir) || file.endsWith('.stories.tsx')) return undefined;
      return { path: file, namespace: 'ds-global' };
    });
    b.onLoad({ filter: /.*/, namespace: 'ds-global' }, (a) => {
      const src = readFileSync(a.path, 'utf8');
      const names = [...src.matchAll(/export\s+(?:const|function|class|let)\s+([A-Za-z0-9_]+)/g)].map((m) => m[1]);
      const missing = names.filter((n) => !exported.has(n));
      const lines = names.filter((n) => exported.has(n)).map((n) => `export const ${n} = window.${NS}.${n};`);
      if (missing.length) {
        // Not in the public API: bundle the module itself for the preview.
        return { contents: `export * from ${JSON.stringify(a.path)};`, resolveDir: dirname(a.path), loader: 'ts' };
      }
      return { contents: lines.join('\n') + '\n', loader: 'js' };
    });
  },
};
const storybookTest = join(here, 'storybook-test-stub.mjs');
const RUNNER = `
const R = window.React;
const RD = window.ReactDOM;
const meta = S.default || {};
const entries = Object.entries(S).filter(([k, v]) => k !== 'default' && !k.startsWith('__') && v && typeof v === 'object');
function compose(story) {
  const args = Object.assign({}, meta.args, story.args);
  const ctx = { args, globals: { theme: 'light' }, parameters: {}, viewMode: 'story' };
  const fn = story.render || meta.render;
  let C = () => fn ? R.createElement(R.Fragment, null, fn(args, ctx)) : (meta.component ? R.createElement(meta.component, args) : null);
  for (const d of [].concat(story.decorators || [], meta.decorators || [])) { const Inner = C; C = () => R.createElement(R.Fragment, null, d(Inner, ctx)); }
  return C;
}
const pretty = (k) => k.replace(/([a-z])([A-Z])/g, '$1 $2');
function App() {
  return R.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 24, padding: 16 } },
    entries.map(([k, story]) => R.createElement('section', { key: k, style: { display: 'flex', flexDirection: 'column', gap: 8 } },
      R.createElement('p', { className: 'text-ui-caption text-secondary-muted-foreground', style: { margin: 0 } }, story.name || pretty(k)),
      R.createElement(compose(story)))));
}
const host = document.getElementById('root');
(RD.createRoot ? RD.createRoot(host).render(R.createElement(App)) : RD.render(R.createElement(App), host));
`;
const previews = {};
const guidance = {};
const storyGroups = {};
for (const file of storyFiles(componentsDir)) {
  const stem = file.split('/').pop().replace('.stories.tsx', '');
  const section = relative(componentsDir, file).split('/')[0];
  const res = await build({
    stdin: {
      contents: `import * as S from ${JSON.stringify(file)};\n${RUNNER}`,
      resolveDir: dirname(file),
      loader: 'ts',
    },
    bundle: true,
    format: 'iife',
    platform: 'browser',
    target: 'es2019',
    minify: true,
    jsx: 'automatic',
    define: { 'process.env.NODE_ENV': '"production"' },
    alias: { 'storybook/test': storybookTest },
    loader: { '.css': 'empty', '.svg': 'dataurl', '.png': 'dataurl', '.jpg': 'dataurl' },
    plugins: [reactGlobals, dsGlobal],
    write: false,
    logLevel: 'silent',
  }).catch((e) => {
    report.warnings.push(`preview ${stem}: ${String(e.message).split('\n')[0]}`);
    return null;
  });
  if (!res) continue;
  // The preview sits with the component the stories show: the file's name, else its meta's `component`.
  const metaComp = /component:\s*([A-Z][A-Za-z0-9]*)/.exec(readFileSync(file, 'utf8'))?.[1];
  const name = componentNames.includes(stem)
    ? stem
    : metaComp && componentNames.includes(metaComp) && !previews[metaComp]
      ? metaComp
      : stem.replace(/[^A-Za-z0-9]/g, '');
  const js = guardScript(res.outputFiles[0].text, `components/${name}/preview.html`);
  const storyCount = (readFileSync(file, 'utf8').match(/^export const [A-Z]/gm) || []).length;
  const height = Math.min(4000, 80 + storyCount * 140);
  const html = `<!-- @dsCard group="${section}" height=${height} subtitle="${storyCount} ${storyCount === 1 ? 'story' : 'stories'} from Storybook" -->\n<div id="root"></div>\n<script>\n${js}\n</script>\n`;
  if (Buffer.byteLength(html) > 256 * 1024) {
    report.warnings.push(`preview ${name}: ${Math.round(Buffer.byteLength(html) / 1024)} KB is over the 256 KB cap; left out`);
    continue;
  }
  write(`components/${name}/preview.html`, html);
  previews[name] = { section, stories: storyCount, file: relative(root, file) };
  // The story's docs description is the component's usage guidance (rules such as "Cancel is always ghost").
  const desc = /description:\s*\{\s*component:\s*(['"`])((?:\\.|(?!\1)[\s\S])*)\1/.exec(readFileSync(file, 'utf8'));
  if (desc) guidance[name] = desc[2].replace(/\\(['"`\\])/g, '$1').replace(/\\n/g, '\n').trim();
  storyGroups[name] = section;
}
report.previews = Object.keys(previews).length;

// ---------------------------------------------------------------- 6. component READMEs and api cards
const sectionOf = (name) => storyGroups[name] ?? docs[name]?.section ?? 'Components';
for (const name of componentNames) {
  const d = docs[name] ?? {};
  const summary = (d.summary || `The ${name} component of the Discuss design system.`).replace(/\s+/g, ' ').trim();
  const propsTable = d.props?.length
    ? ['| Prop | Type | Notes |', '|---|---|---|', ...d.props.map((p) => `| \`${p.name}\`${p.optional ? '' : ' (required)'} | \`${p.type.replace(/\|/g, '\\|').slice(0, 160)}\` | ${(p.doc || '').replace(/\|/g, '\\|').replace(/\n/g, ' ')} |`)].join('\n')
    : 'Takes the props of the element it renders.';
  const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
  const example = `<x-import component-from-global-scope="${NS}.${name}"${d.props?.some((p) => p.name === 'variant') ? ' variant="…"' : ''}>…</x-import>`;
  const guide = guidance[name] ? `## Guidelines\n\n${guidance[name]}\n\n` : '';
  const readme = `# ${name}\n\n${summary}\n\n${guide}${previews[name] ? `Live preview: every Storybook story of \`${previews[name].file}\`.\n\n` : ''}## Props\n\n${propsTable}\n`;
  write(`components/${name}/README.md`, readme);
  const card =
    `# ${name}\n\n${summary}\n\n## Use it\n\nReact: \`<window.${NS}.${name} … />\`\n\nOn a Design canvas:\n\n\`\`\`html\n${example}\n\`\`\`\n\n${guide}` +
    `Props are written kebab-case on \`x-import\` (${d.props?.slice(0, 2).map((p) => `\`${p.name}\` → \`${kebab(p.name)}\``).join(', ') || 'camelCase → kebab-case'}).\n\n## Props\n\n${propsTable}\n`;
  write(`api/components/${name}.md`, card);
}

// ---------------------------------------------------------------- 7. tokens card, README, cover, manifest, index
write('api/tokens.md', tokensCard);

const groups = {};
for (const n of componentNames) (groups[sectionOf(n)] ??= []).push(n);
const providers = componentNames.filter((n) => /Provider$/.test(n));
const readme = readFileSync(join(here, 'README.template.md'), 'utf8')
  .replaceAll('{{NS}}', NS)
  .replaceAll('{{VERSION}}', uiPkg.version)
  .replaceAll('{{TOKENS_VERSION}}', tokensPkg.version)
  .replaceAll('{{COMMIT}}', commit)
  .replaceAll('{{DATE}}', now.slice(0, 10))
  .replaceAll('{{FONTS_URL}}', FONTS_URL)
  .replaceAll('{{PROVIDERS}}', providers.map((p) => `\`${p}\``).join(', ') || 'none')
  .replaceAll('{{COUNT}}', String(componentNames.length))
  .replaceAll(
    '{{INDEX}}',
    Object.entries(groups)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([g, names]) => `**${g}**: ${names.map((n) => `[${n}](api/components/${n}.md)`).join(', ')}`)
      .join('\n\n'),
  );
write('README.md', readme);
write('components/Cover/preview.html', readFileSync(join(here, 'cover.html'), 'utf8').replaceAll('{{VERSION}}', uiPkg.version).replaceAll('{{COUNT}}', String(componentNames.length)));

const libraries = [
  { name: 'react', version: '18.3.1', global: 'React' },
  { name: 'react-dom', version: '18.3.1', global: 'ReactDOM' },
];
const lastChange = { by: 'Claude', at: now, via: `Claude Code · ${uiPkg.name}@${uiPkg.version} (${commit})`, note: `Built from ${uiPkg.name} ${uiPkg.version}` };
write(
  'manifest.json',
  JSON.stringify(
    {
      manifestVersion: 3,
      name: TITLE,
      namespace: NS,
      libraries,
      components: componentNames.map((name) => ({ name, group: sectionOf(name), summary: (docs[name]?.summary || '').split(/(?<=\.)\s/)[0] || undefined })),
      lastChange,
      assetGroups: [],
    },
    null,
    2,
  ) + '\n',
);
write(
  'design-system.json',
  JSON.stringify(
    {
      v: 3,
      layout: 'files',
      createdOnFiles: { v: 1, at: now },
      title: TITLE,
      namespace: NS,
      libraries: libraries.map(({ name }) => ({ name, version: '18' })),
      editing: 'code',
      sections: {},
      groups: [],
      assetGroups: {},
      blobs: {},
      docs: { readme: 'project/README.md', sections: [] },
      lastChange,
    },
    null,
    2,
  ) + '\n',
);

report.components = componentNames.length;
report.files = countFiles(out);
writeFileSync(join(outRoot, 'report.json'), JSON.stringify(report, null, 2) + '\n');
console.log(
  `Built ${TITLE} from ${uiPkg.name} ${uiPkg.version} (${commit}): ${report.components} components, ${report.previews} live previews, ` +
    `bundle ${report.bundleMB} MB, css ${report.cssKB} KB, ${report.files} files. Warnings: ${report.warnings.length}.`,
);
for (const w of report.warnings) console.log(`  - ${w}`);

function countFiles(dir) {
  return readdirSync(dir).reduce((n, f) => n + (statSync(join(dir, f)).isDirectory() ? countFiles(join(dir, f)) : 1), 0);
}
function pathToUrl(p) {
  return new URL(`file://${p}`).href;
}
void createRequire;
