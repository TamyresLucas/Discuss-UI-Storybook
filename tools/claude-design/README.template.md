# Discuss Design System

The design system of Discuss's research products: the tokens and the React components of `@discuss-ds/ui` {{VERSION}} (tokens {{TOKENS_VERSION}}), built from the design-system repository at `{{COMMIT}}` on {{DATE}}. The components here are the real ones, not look-alikes: a design that mounts them looks and behaves like the product.

This system is kept in sync from code and is read-only here. Only people with access to the design-system repository change it, through a reviewed pull request (`/ds-change` in Claude Code); each release republishes it here. Your designs keep their own copy, so editing a design never changes the system.

## Visual foundations

- **Data-dense over spacious.** The products are research workspaces: long AI answers, transcripts, tables, cards and tags. Show structured information; keep touch targets and text at the accessible minimum, never below it.
- **Colour.** Plum is the brand (`--sys-color-plum-950`, also `--sys-color-foreground`). Orchid is the interactive accent: focus ring, selection, accent fills. Oat is the warm neutral of page backgrounds. Coral means destructive, dandelion warning, success green success; use them only for those meanings.
- **Text colour.** Body text on a surface is `--sys-color-surface-foreground` (the `text-card-foreground` / `text-surface-foreground` utilities). `--sys-color-foreground` (`text-foreground`) is the brand purple, for headings and emphasis, not body text. Muted text is `--sys-color-secondary-muted-foreground`.
- **Type.** Inter for all UI and body text; Bricolage Grotesque for headings (`text-heading-*`); JetBrains Mono only for code. Use the `text-*` type styles (`text-heading-h1` … `text-body-*`, `text-ui-label`, `text-ui-caption`), never raw sizes.
- **Spacing and shape.** A 4px grid (`--sys-space-*`). Radius 8px by default (`--sys-radius`), 12px for cards (`--sys-radius-lg`), full for pills.
- **Focus** is always visible: the orchid ring from `--sys-focus-ring-*`. Never remove it.
- **Dark mode** is `data-theme="dark"` on an ancestor; every colour token follows it.

## Iconography

Phosphor icons (`@phosphor-icons/react`), regular weight, 16px in controls and 20px in navigation, in the text colour of their context. Components take an icon as a React element (for example `icon={<Trash />}`). On a Design canvas, where Phosphor isn't mounted, draw icons as inline stroke SVG at those sizes; never emoji.

## Buttons

- **Cancel is always `ghost`.** Any button that dismisses without acting (Cancel, Not now, Keep editing) uses `variant="ghost"`, never `outline`. The action it declines sits after it: `default` (primary), or `destructive` for a deletion.
- One primary (`default`) button per view or dialog.

## Content

Plain, specific words in sentence case: "Build study", not "BUILD STUDY" or "Let's build your amazing study!". Buttons say what happens. Errors say what happened and what to do next.

---

## Consuming this system

- **Namespace:** `window.{{NS}}`, from `components/bundle.js`. Every component and part is exported flat: `{{NS}}.Button`, `{{NS}}.DialogContent`, `{{NS}}.TooltipProvider`. {{COUNT}} components.
- **React:** 18 (`window.React`, `window.ReactDOM`), supplied by the page. The bundle carries no React of its own.
- **Load order on a Design canvas:** `tokens.css`, then `components/bundle.css`, then `components/bundle.js`.
- **Fonts:** Google Fonts. On a canvas, add to `<helmet>`: `<link rel="stylesheet" href="{{FONTS_URL}}">`. `components/bundle.css` also imports them.

| Family | Use | Fetch |
|---|---|---|
| Inter | UI and body (`--sys-font-family-sans`) | Google Fonts, the link above |
| Bricolage Grotesque | Headings (`--sys-font-family-display`) | Google Fonts, the link above |
| JetBrains Mono | Code (`--sys-font-family-mono`) | Google Fonts, the link above |

- **Providers:** no root provider is needed; styles come from the stylesheets. Wrap tooltips in `{{NS}}.TooltipProvider` and toasts in `{{NS}}.ToastProvider` (the providers: {{PROVIDERS}}).
- **Overlays** (`Dialog`, `Sheet`, `Popover`, `DropdownMenu`, `Tooltip`) are Radix parts: mount the root with its open prop, then its content part, for example `{{NS}}.Dialog` with `open="{{ yes }}"` holding `{{NS}}.DialogContent`, `{{NS}}.DialogHeader`, `{{NS}}.DialogTitle`, `{{NS}}.DialogBody` and `{{NS}}.DialogFooter`.
- **Rules:** use the components wherever one exists; build only the layout around them. In plain markup use the token variables (`var(--sys-color-card)`, `var(--sys-space-4)`, `var(--sys-radius-lg)`) and the `text-*` classes, never raw colours or sizes.

## Index

[Tokens](api/tokens.md): every token per theme, and the type styles.

{{INDEX}}
