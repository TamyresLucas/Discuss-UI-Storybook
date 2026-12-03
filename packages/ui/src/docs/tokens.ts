// Story-only helper for the Foundations pages: reads the token names straight from
// @discuss-ds/tokens' CSS, so the docs list exactly what the tokens file defines and
// never copy a value. Values are always rendered as `var(--sys-…)`.
import tokensCss from '@discuss-ds/tokens/css?raw';

export interface TokenGroup {
  /** Section of the tokens file, e.g. `color`, `radius`, `space` (from a `sys.<section> — …` heading comment). */
  section: string;
  /** Group label, e.g. `Plum`, `Semantic tokens` (text after the dash, up to the first period or bracket). */
  label: string;
  /** Rest of the heading comment: what the group is for. */
  description: string;
  /** Custom property names, e.g. `--sys-color-plum-50`. */
  tokens: string[];
}

const rootBlock = (() => {
  const start = tokensCss.indexOf(':root {');
  const end = tokensCss.indexOf('\n}', start);
  return tokensCss.slice(start, end);
})();

const heading = /\/\*\s*sys\.([a-z.-]+)\s*—\s*([\s\S]*?)\*\//;

/** Every `sys.*` group of the `:root` block, in file order. */
export const tokenGroups: TokenGroup[] = (() => {
  const groups: TokenGroup[] = [];
  // Split before each comment so a group's declarations follow its heading.
  // Only comments that open a line start a chunk (comment text itself may contain `/*`).
  for (const chunk of rootBlock.split(/(?=^\s*\/\*)/m)) {
    const match = chunk.match(heading);
    if (match) {
      const text = match[2]!.replace(/\s+/g, ' ').trim();
      const label = text.split(/[.(]/)[0]!.trim();
      groups.push({ section: match[1]!, label, description: text.slice(label.length).replace(/^[.\s]+/, '').replace(/\s*Light mode\.?$/, '').trim(), tokens: [] });
    }
    const current = groups.at(-1);
    if (!current) continue;
    for (const decl of chunk.matchAll(/(--sys-[a-z0-9-]+)\s*:/g)) current.tokens.push(decl[1]!);
  }
  return groups;
})();

/** Groups of one section (`color`, `radius`, `space`, `shadow`, `motion`, `text`, `font`…). */
export const groupsOf = (section: string) => tokenGroups.filter((g) => g.section === section);

/** All token names of one section, optionally filtered by name prefix. */
export const tokensOf = (section: string, prefix = '') =>
  groupsOf(section).flatMap((g) => g.tokens).filter((t) => t.startsWith(prefix));

/** Token names the dark theme redefines (`[data-theme='dark']` block). */
export const darkTokens: Set<string> = (() => {
  const start = tokensCss.indexOf("[data-theme='dark'] {");
  const block = start < 0 ? '' : tokensCss.slice(start, tokensCss.indexOf('\n}', start));
  return new Set([...block.matchAll(/(--sys-[a-z0-9-]+)\s*:/g)].map((m) => m[1]!));
})();

/** Composite text styles (`--sys-text-<name>-font-size` → `<name>`), in file order. */
export const textStyles: string[] = [
  ...new Set(tokensOf('text').map((t) => t.match(/^--sys-text-(.+)-(?:font-family|font-weight|font-size|line-height|letter-spacing)$/)?.[1]).filter(Boolean) as string[]),
];

/** `--sys-color-plum-50` → `plum-50` (the name without its section prefix). */
export const shortName = (token: string, prefix: string) => token.replace(prefix, '');
