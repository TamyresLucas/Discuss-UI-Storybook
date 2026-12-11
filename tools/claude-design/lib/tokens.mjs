// packages/tokens/src/tokens.css → the Design System type's tokens.json (lists,
// light and dark themes), its compiled tokens.css, and the api/tokens.md card.
// Token names are the CSS variable names without `--`, so `--sys-color-card`
// stays `var(--sys-color-card)` everywhere, as in the components' stylesheet.

const COLOR_FN = /^(rgba?|hsla?|oklch|oklab|lab|lch|color)\(\s*[-0-9.%\s,/a-z]*\)$/i;
const HEX = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
const ALIAS = /^var\(--([A-Za-z0-9_-]+)\)$/;

function parseBlock(css, selector) {
  const start = css.indexOf(selector + ' {');
  if (start < 0) return [];
  let depth = 0;
  let i = css.indexOf('{', start);
  const begin = i + 1;
  for (; i < css.length; i++) {
    if (css[i] === '{') depth++;
    else if (css[i] === '}' && --depth === 0) break;
  }
  const body = css.slice(begin, i);
  const decls = [];
  let comment = '';
  const re = /\/\*([\s\S]*?)\*\/|--([A-Za-z0-9_-]+)\s*:\s*([^;]+);/g;
  let m;
  while ((m = re.exec(body))) {
    if (m[1] !== undefined) comment = m[1].replace(/\s*\n\s*/g, ' ').trim();
    else decls.push({ name: m[2], value: m[3].trim(), comment });
  }
  return decls;
}

const usageFrom = (comment) =>
  comment
    .replace(/^sys\.[a-z-]+ —\s*/i, '')
    .replace(/\s+/g, ' ')
    .slice(0, 400);

export function buildTokens(css, { title, version, commit, now }) {
  const light = parseBlock(css, ':root');
  const dark = parseBlock(css, "[data-theme='dark']");
  const lightMap = new Map(light.map((d) => [d.name, d.value]));
  const darkMap = new Map(dark.map((d) => [d.name, d.value]));
  const skipped = [];

  const resolveLen = (v, map = lightMap, depth = 0) =>
    depth > 16 ? v : v.replace(/var\(--([A-Za-z0-9_-]+)\)/g, (_, n) => resolveLen(map.get(n) ?? lightMap.get(n) ?? '', map, depth + 1));

  const colorValue = (v) => {
    const a = ALIAS.exec(v);
    if (a) return lightMap.has(a[1]) && a[1].startsWith('sys-color-') ? `{${a[1]}}` : null;
    if (HEX.test(v)) return v.toLowerCase();
    if (COLOR_FN.test(v)) return v;
    return null;
  };

  const color = [];
  const spacing = [];
  const radius = [];
  const shadow = [];
  const opacity = [];
  const zIndex = [];
  const families = {};
  const styles = new Map();

  for (const d of light) {
    const n = d.name;
    const usage = usageFrom(d.comment);
    if (n.startsWith('sys-color-')) {
      const l = colorValue(d.value);
      const dk = darkMap.has(n) ? colorValue(darkMap.get(n)) : null;
      if (!l) {
        skipped.push(`${n}: ${d.value} (not a plain colour or alias)`);
        continue;
      }
      color.push({ name: n, value: dk && dk !== l ? { light: l, dark: dk } : l, usage });
    } else if (n.startsWith('sys-space-')) spacing.push({ name: n, value: resolveLen(d.value), usage });
    else if (n.startsWith('sys-radius')) radius.push({ name: n, value: resolveLen(d.value), usage });
    else if (n.startsWith('sys-shadow-')) {
      const v = resolveLen(d.value);
      const dv = darkMap.has(n) ? resolveLen(darkMap.get(n), darkMap) : null;
      shadow.push({ name: n, value: dv && dv !== v ? { light: v, dark: dv } : v, usage });
    } else if (n.startsWith('sys-opacity-')) opacity.push({ name: n, value: resolveLen(d.value), usage });
    else if (n.startsWith('sys-z-')) zIndex.push({ name: n, value: resolveLen(d.value), usage });
    else if (n.startsWith('sys-font-family-')) families[n.replace('sys-font-family-', '')] = d.value.replace(/"/g, "'");
    else if (n.startsWith('sys-text-')) {
      const m = /^sys-text-(.+)-(font-family|font-weight|font-size|line-height|letter-spacing)$/.exec(n);
      if (!m) {
        skipped.push(`${n}: not a type style property`);
        continue;
      }
      const s = styles.get(m[1]) ?? { name: m[1] };
      const v = d.value;
      if (m[2] === 'font-family') {
        const f = /var\(--sys-font-family-([a-z]+)\)/.exec(v);
        s.family = f ? f[1] : 'sans';
      } else if (m[2] === 'font-weight') s.fontWeight = Number(resolveLen(v)) || resolveLen(v);
      else if (m[2] === 'font-size') s.fontSize = resolveLen(v);
      else if (m[2] === 'line-height') s.lineHeight = resolveLen(v);
      else if (m[2] === 'letter-spacing') s.letterSpacing = resolveLen(v);
      styles.set(m[1], s);
    } else skipped.push(`${n}: ${n.startsWith('sys-motion') ? 'no motion family in Claude Design' : 'represented by the type styles or the focus ring in bundle.css'}`);
  }

  // Type styles grouped by their first segment (heading, body, ui, …).
  const groupMap = new Map();
  for (const s of styles.values()) {
    const g = s.name.split('-')[0];
    const label = g[0].toUpperCase() + g.slice(1);
    if (!groupMap.has(label)) groupMap.set(label, { name: label, family: s.family ?? 'sans', styles: [] });
    groupMap.get(label).styles.push({ ...s, usage: `The \`text-${s.name}\` utility.` });
  }

  const tokensJson = {
    name: title,
    version: 1,
    meta: { source: 'github', repo: 'TamyresLucas/Discuss-UI-Storybook', ref: `main@${commit}`, package: 'packages/tokens', tokensVersion: version, synced: now.slice(0, 10) },
    color: { themes: [{ id: 'light', name: 'Light' }, { id: 'dark', name: 'Dark' }], tokens: color },
    type: {
      fonts: [],
      families,
      groups: [...groupMap.values()],
    },
    spacing: { tokens: spacing },
    radius: { tokens: radius },
    shadow: { tokens: shadow },
    opacity: { tokens: opacity },
    zIndex: { tokens: zIndex },
  };

  // Compiled tokens.css, in the shape the type compiles it.
  const decl = (name, v) => `  --${name}: ${typeof v === 'string' && v.startsWith('{') ? `var(--${v.slice(1, -1)})` : v};`;
  const themed = (list, theme) =>
    list
      .map((t) => {
        const v = typeof t.value === 'string' ? (theme === 'light' ? t.value : null) : t.value[theme];
        return v == null ? null : decl(t.name, v);
      })
      .filter(Boolean)
      .join('\n');
  const kebab = (k) => k.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase());
  const styleCss = [...styles.values()]
    .map(
      (s) =>
        `.${s.name} { font-family: var(--font-${s.family ?? 'sans'}); ${['fontSize', 'lineHeight', 'fontWeight', 'letterSpacing']
          .filter((k) => s[k] !== undefined)
          .map((k) => `${kebab(k)}: ${s[k]};`)
          .join(' ')} }`,
    )
    .join('\n');
  const tokensCss =
    `/* ${title} — generated from tokens.json */\n` +
    `:root, [data-theme="light"] {\n${themed(color, 'light')}\n${themed(shadow, 'light')}\n}\n` +
    `[data-theme="dark"] {\n${themed(color, 'dark')}\n${themed(shadow, 'dark')}\n}\n` +
    `:root {\n${[...spacing, ...radius, ...opacity, ...zIndex].map((t) => decl(t.name, t.value)).join('\n')}\n` +
    `${Object.entries(families)
      .map(([k, v]) => `  --font-${k}: ${v};\n  --sys-font-family-${k}: ${v};`)
      .join('\n')}\n}\n${styleCss}\n`;

  const row = (t) => `| \`--${t.name}\` | ${typeof t.value === 'string' ? `\`${t.value}\`` : `light \`${t.value.light}\` · dark \`${t.value.dark}\``} | ${t.usage || ''} |`;
  const table = (title, list) => `## ${title}\n\n| Token | Value | Usage |\n|---|---|---|\n${list.map(row).join('\n')}\n`;
  const tokensCard =
    `# Tokens\n\nEvery token is a CSS variable (\`var(--name)\`); colours and shadows change with \`data-theme="dark"\`. In markup on a canvas, use these variables for colour, spacing and radius, and the \`text-*\` classes for type.\n\n` +
    `## Type styles\n\n| Class | Family | Size / line height | Weight |\n|---|---|---|---|\n${[...styles.values()]
      .map((s) => `| \`text-${s.name}\` | ${s.family ?? 'sans'} | ${s.fontSize ?? ''} / ${s.lineHeight ?? ''} | ${s.fontWeight ?? ''} |`)
      .join('\n')}\n\n` +
    [table('Colour', color), table('Spacing', spacing), table('Radius', radius), table('Shadow', shadow), table('Opacity', opacity), table('Z index', zIndex)].join('\n');

  return { tokensJson, tokensCss, tokensCard, skipped };
}
