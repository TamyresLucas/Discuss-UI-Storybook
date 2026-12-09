// Renders every Storybook story of @discuss-ds/ui on React 18, the React that
// Claude Design supplies, and reports what fails only on React 18.
//
//   node react18-check.mjs            React 18, compared with a React 19 run
//   node react18-check.mjs --only 18  React 18 alone
//
// Stories are bundled with esbuild (every dependency included, `react` and
// `react-dom` pointed at one version), like the Claude Design bundle, then
// rendered in jsdom. A story that fails on React 19 too is a harness limit,
// not a React 18 problem, so only React 18-only failures count.
import { build } from 'esbuild';
import { mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../..');
const uiSrc = join(root, 'packages/ui/src/components');
const out = join(here, 'out');
mkdirSync(out, { recursive: true });

const reactDirs = {
  18: { react: join(here, 'node_modules/react'), 'react-dom': join(here, 'node_modules/react-dom') },
  19: { react: join(root, 'packages/ui/node_modules/react'), 'react-dom': join(root, 'packages/ui/node_modules/react-dom') },
};

function storyFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return storyFiles(p);
    return name.endsWith('.stories.tsx') ? [p] : [];
  });
}

async function bundle(version) {
  const files = storyFiles(uiSrc);
  const entry = join(out, `stories-entry.mjs`);
  writeFileSync(
    entry,
    files.map((f, i) => `import * as s${i} from ${JSON.stringify(f)};`).join('\n') +
      `\nexport const stories = [${files.map((f, i) => `[${JSON.stringify(relative(uiSrc, f))}, s${i}]`).join(',')}];\n` +
      `export { createElement, Fragment, version } from 'react';\nexport { createRoot } from 'react-dom/client';\n` +
      `export { act, forwardRef, createRef } from 'react';\nexport * as UI from ${JSON.stringify(join(root, 'packages/ui/src/index.ts'))};\n`,
  );
  const file = join(out, `stories-react${version}.cjs`);
  await build({
    entryPoints: [entry],
    bundle: true,
    format: 'cjs',
    platform: 'browser',
    outfile: file,
    jsx: 'automatic',
    alias: { ...reactDirs[version], 'storybook/test': join(here, 'storybook-test-stub.mjs') },
    loader: { '.css': 'empty', '.svg': 'dataurl', '.png': 'dataurl' },
    define: { 'process.env.NODE_ENV': '"development"' },
    logLevel: 'error',
  });
  return file;
}

async function setupDom() {
  const { JSDOM } = await import('jsdom');
  const dom = new JSDOM('<!doctype html><html><body></body></html>', { pretendToBeVisual: true, url: 'http://localhost/' });
  const w = dom.window;
  // jsdom's DOM classes win over Node's own (Event, EventTarget, CustomEvent…),
  // or a jsdom node refuses a Node-made event.
  const nodeOwn = new Set(['process', 'console', 'setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'queueMicrotask', 'performance', 'crypto', 'fetch']);
  for (const key of Object.getOwnPropertyNames(w)) {
    if (key in globalThis && (nodeOwn.has(key) || !/^[A-Z]/.test(key))) continue;
    try {
      globalThis[key] = w[key];
    } catch {}
  }
  globalThis.window = w;
  globalThis.document = w.document;
  Object.defineProperty(globalThis, 'navigator', { value: w.navigator, configurable: true });
  w.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  globalThis.ResizeObserver = w.ResizeObserver;
  w.matchMedia ??= () => ({ matches: false, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} });
  globalThis.matchMedia = w.matchMedia;
  const E = w.Element.prototype;
  E.hasPointerCapture ??= () => false;
  E.setPointerCapture ??= () => {};
  E.releasePointerCapture ??= () => {};
  E.scrollIntoView ??= () => {};
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
}

function compose(R, meta, story) {
  const args = { ...(meta.args ?? {}), ...(story.args ?? {}) };
  const ctx = { args, globals: { theme: 'light' }, parameters: {}, viewMode: 'story', id: 'x', name: 'x' };
  const renderFn = story.render ?? meta.render;
  let C = () => (renderFn ? R.createElement(R.Fragment, null, renderFn(args, ctx)) : meta.component ? R.createElement(meta.component, args) : null);
  for (const dec of [...(story.decorators ?? []), ...(meta.decorators ?? [])]) {
    const Inner = C;
    C = () => R.createElement(R.Fragment, null, dec(Inner, ctx));
  }
  return C;
}

async function run(version) {
  const file = await bundle(version);
  const require = createRequire(import.meta.url);
  const R = require(file);
  const results = [];
  for (const [path, mod] of R.stories) {
    const meta = mod.default ?? {};
    for (const [name, story] of Object.entries(mod)) {
      if (name === 'default' || name.startsWith('__') || typeof story !== 'object' || story === null) continue;
      const id = `${meta.title ?? path} › ${name}`;
      const errors = [];
      const orig = console.error;
      const origWarn = console.warn;
      console.error = (...a) => errors.push(a.map(String).join(' ').slice(0, 400));
      console.warn = () => {};
      const host = document.createElement('div');
      document.body.appendChild(host);
      let root;
      let thrown;
      try {
        root = R.createRoot(host);
        await R.act(async () => {
          root.render(R.createElement(compose(R, meta, story)));
        });
      } catch (e) {
        thrown = String(e?.message ?? e).slice(0, 400);
      }
      const html = host.innerHTML + (document.body.children.length > 1 ? '[portal]' : '');
      try {
        await R.act(async () => root?.unmount());
      } catch {}
      document.body.innerHTML = '';
      console.error = orig;
      console.warn = origWarn;
      results.push({ story: id, file: path, thrown, empty: !thrown && html.trim() === '', errors });
    }
  }
  // Refs: every exported component, rendered with no props and a ref.
  const refs = {};
  for (const [name, C] of Object.entries(R.UI)) {
    const isComp = /^[A-Z]/.test(name) && (typeof C === 'function' || (C && typeof C === 'object' && C.$$typeof));
    if (!isComp) continue;
    const ref = R.createRef();
    const host = document.createElement('div');
    document.body.appendChild(host);
    const orig = console.error;
    const errs = [];
    console.error = (...a) => errs.push(a.map(String).join(' ').slice(0, 200));
    let root;
    try {
      root = R.createRoot(host);
      await R.act(async () => root.render(R.createElement(C, { ref, children: 'x' })));
    } catch {}
    refs[name] = { set: ref.current != null, refWarning: errs.some((e) => /cannot be given refs|`ref` is not a prop/.test(e)) };
    try {
      await R.act(async () => root?.unmount());
    } catch {}
    document.body.innerHTML = '';
    console.error = orig;
  }
  writeFileSync(join(out, `results-react${version}.json`), JSON.stringify({ react: R.version, results, refs }, null, 2));
  return { version: R.version, results, refs };
}

const only = process.argv.includes('--only') ? Number(process.argv[process.argv.indexOf('--only') + 1]) : null;
await setupDom();
const r18 = only === 19 ? null : await run(18);
const r19 = only === 18 ? null : await run(19);

const failed = (r) => r.thrown || r.empty;
const key = (s) => s.replace(/\d+/g, '#').slice(0, 160);
if (r18) {
  const base = new Map((r19?.results ?? []).map((r) => [r.story, r]));
  const only18 = r18.results.filter((r) => failed(r) && !(base.get(r.story) && failed(base.get(r.story))));
  const harness = r18.results.filter((r) => failed(r) && base.get(r.story) && failed(base.get(r.story)));
  const warn18 = r18.results
    .map((r) => {
      const b = new Set((base.get(r.story)?.errors ?? []).map(key));
      return { story: r.story, only18: r.errors.filter((e) => !b.has(key(e))) };
    })
    .filter((r) => r.only18.length);
  const refsLost = Object.entries(r19?.refs ?? {})
    .filter(([n, v]) => v.set && r18.refs[n] && !r18.refs[n].set)
    .map(([n]) => n);
  const refWarnings = Object.entries(r18.refs).filter(([, v]) => v.refWarning).map(([n]) => n);
  const summary = {
    refsLostOn18: refsLost,
    refWarningsOn18: refWarnings,
    componentsChecked: Object.keys(r18.refs).length,
    react18: r18.version,
    react19: r19?.version,
    stories: r18.results.length,
    failOnlyOn18: only18.map((r) => ({ story: r.story, error: r.thrown ?? 'rendered nothing' })),
    failOnBoth: harness.map((r) => r.story),
    warningsOnlyOn18: warn18,
  };
  writeFileSync(join(out, 'react18-report.json'), JSON.stringify(summary, null, 2));
  console.log(
    `React ${summary.react18}: ${summary.stories} stories; ${only18.length} fail only on React 18; ` +
      `${harness.length} fail on both (harness limit); ${warn18.length} with React 18-only warnings.`,
  );
  console.log(`Report: ${relative(process.cwd(), join(out, 'react18-report.json'))}`);
  console.log(`Refs: ${summary.componentsChecked} components; ${refsLost.length} lose their ref on React 18 (${refsLost.join(', ') || 'none'}); ${refWarnings.length} warn about refs.`);
  process.exitCode = only18.length || refsLost.length ? 1 : 0;
}
// jsdom and Radix leave timers behind; the check is done.
process.exit(process.exitCode ?? 0);
