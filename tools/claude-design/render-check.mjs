// Renders every built preview the way a Design System page does: React 18 as
// page globals, then tokens.css, bundle.css, bundle.js and the preview, each in
// its own jsdom window. A preview that throws or renders nothing fails.
//
//   node render-check.mjs   (after build.mjs) → dist-claude-design/render-check.json
//
// Also writes out/gallery.html: every preview in a frame, for a look in a browser.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const dist = join(here, 'dist-claude-design');
const project = join(dist, 'project');
const { JSDOM, VirtualConsole } = await import('jsdom');

const read = (p) => readFileSync(p, 'utf8');
const libs = [join(here, 'node_modules/react/umd/react.production.min.js'), join(here, 'node_modules/react-dom/umd/react-dom.production.min.js')].map(read);
const bundleJs = read(join(project, 'components/bundle.js'));
const tokensCss = read(join(project, 'tokens.css'));
const bundleCss = read(join(project, 'components/bundle.css'));

const CORE = ['Button', 'Input', 'Card', 'Dialog'];
const names = readdirSync(join(project, 'components')).filter((n) => existsSync(join(project, 'components', n, 'preview.html')));
const results = [];

for (const name of names) {
  const preview = read(join(project, 'components', name, 'preview.html'));
  const errors = [];
  const vc = new VirtualConsole();
  vc.on('jsdomError', (e) => errors.push(String(e.message || e).slice(0, 300)));
  vc.on('error', (...a) => {
    const msg = a.map(String).join(' ');
    if (!/Warning:|act\(/.test(msg)) errors.push(msg.slice(0, 300));
  });
  const html = `<!doctype html><html data-theme="light"><head><style>${tokensCss}</style><style>${bundleCss.replace(/@import url\([^)]*\);?/g, '')}</style></head><body>${preview}</body></html>`;
  const dom = new JSDOM('<!doctype html><html><body></body></html>', { runScripts: 'outside-only', pretendToBeVisual: true, url: 'http://localhost/', virtualConsole: vc });
  const w = dom.window;
  w.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  w.matchMedia = () => ({ matches: false, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} });
  w.Element.prototype.scrollIntoView = () => {};
  w.Element.prototype.hasPointerCapture = () => false;
  try {
    for (const lib of libs) w.eval(lib);
    w.eval(bundleJs);
    w.document.documentElement.innerHTML = html.replace(/^<!doctype html><html[^>]*>/, '').replace(/<\/html>$/, '');
    for (const s of [...w.document.querySelectorAll('script')]) w.eval(s.textContent);
    await new Promise((r) => setTimeout(r, 60));
  } catch (e) {
    errors.push(String(e?.message ?? e).slice(0, 300));
  }
  const root = w.document.getElementById('root');
  const text = (root?.textContent ?? w.document.body.textContent).trim();
  const ok = !errors.length && (root ? root.children.length > 0 : true);
  results.push({ name, ok, chars: text.length, errors: errors.slice(0, 3) });
  w.close();
}

const failed = results.filter((r) => !r.ok);
const coreFailed = failed.filter((r) => CORE.includes(r.name)).map((r) => r.name);
const summary = { total: results.length, failed: failed.length, coreFailed, results };
writeFileSync(join(dist, 'render-check.json'), JSON.stringify(summary, null, 2) + '\n');

// A gallery for a look in a real browser: one page per preview, framed in out/gallery.html.
const fs = await import('node:fs');
fs.mkdirSync(join(here, 'out/previews'), { recursive: true });
const head = (theme) =>
  `<!doctype html><html data-theme="${theme}"><head><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400..700&family=Bricolage+Grotesque:wght@400..700&display=swap">` +
  `<link rel="stylesheet" href="../../dist-claude-design/project/tokens.css"><link rel="stylesheet" href="../../dist-claude-design/project/components/bundle.css">` +
  `<script src="../../node_modules/react/umd/react.production.min.js"></script><script src="../../node_modules/react-dom/umd/react-dom.production.min.js"></script>` +
  `<script src="../../dist-claude-design/project/components/bundle.js"></script></head><body style="margin:0">`;
for (const n of names) {
  const body = read(join(project, 'components', n, 'preview.html'));
  fs.writeFileSync(join(here, 'out/previews', `${n}.html`), `${head('light')}${body}</body></html>`);
  fs.writeFileSync(join(here, 'out/previews', `${n}.dark.html`), `${head('dark')}${body}</body></html>`);
}
writeFileSync(
  join(here, 'out/gallery.html'),
  `<!doctype html><meta charset=utf-8><title>Claude Design previews</title><style>body{font:14px system-ui;margin:24px}section{margin:0 0 32px}iframe{width:960px;height:420px;border:1px solid #ccc;border-radius:8px;display:block}</style>` +
    names.map((n) => `<section id="${n}"><h2>${n}</h2><iframe title="${n}" src="previews/${n}.html"></iframe></section>`).join('\n'),
);

console.log(`Render check: ${results.length} previews, ${failed.length} failed${coreFailed.length ? ` (core: ${coreFailed.join(', ')})` : ''}.`);
for (const f of failed) console.log(`  - ${f.name}: ${f.errors[0] ?? 'rendered nothing'}`);
process.exit(coreFailed.length ? 2 : failed.length ? 1 : 0);
