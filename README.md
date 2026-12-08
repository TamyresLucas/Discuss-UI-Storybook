# Discuss Design System

A pnpm/Turborepo monorepo for Discuss's component library.

```
packages/tokens      @discuss-ds/tokens  — design tokens (CSS custom properties)
packages/ui          @discuss-ds/ui      — components + Storybook stories
apps/storybook       @discuss-ds/storybook — the docs/dev surface
apps/playground      @discuss-ds/playground — throwaway app for manual smoke tests
```

See [CLAUDE.md](CLAUDE.md) and [.context/](.context/) for the full contribution
rules (tokens, component contracts, accessibility bar, Storybook conventions,
component build queue) before adding or changing a component. See
[design.md](design.md) for the design language/rationale, and
[.context/PROJECT_CONTEXT.md](.context/PROJECT_CONTEXT.md) for who this
system is built for.

## NPM packages

### Published by this repo

| Package | Version | What it is |
|---|---|---|
| [`@discuss-ds/ui`](https://www.npmjs.com/package/@discuss-ds/ui) | [![npm](https://img.shields.io/npm/v/@discuss-ds/ui)](https://www.npmjs.com/package/@discuss-ds/ui) | React component library; styles at `@discuss-ds/ui/styles.css` |
| [`@discuss-ds/tokens`](https://www.npmjs.com/package/@discuss-ds/tokens) | [![npm](https://img.shields.io/npm/v/@discuss-ds/tokens)](https://www.npmjs.com/package/@discuss-ds/tokens) | Design tokens as CSS custom properties; CSS at `@discuss-ds/tokens/css` |

```bash
pnpm add @discuss-ds/ui   # pulls in @discuss-ds/tokens; needs react and react-dom 19
```

### What `@discuss-ds/ui` depends on

Installed with the package:

| Package | Used for |
|---|---|
| [`radix-ui`](https://www.npmjs.com/package/radix-ui) | Accessible primitives behind dialogs, menus, popovers, tabs, tooltips… |
| [`@phosphor-icons/react`](https://www.npmjs.com/package/@phosphor-icons/react) | Icons |
| [`class-variance-authority`](https://www.npmjs.com/package/class-variance-authority) | Component variants |
| [`clsx`](https://www.npmjs.com/package/clsx) + [`tailwind-merge`](https://www.npmjs.com/package/tailwind-merge) | Class name composition (`cn()`) |
| [`@tanstack/react-table`](https://www.npmjs.com/package/@tanstack/react-table) | Data table |
| [`@tanstack/react-virtual`](https://www.npmjs.com/package/@tanstack/react-virtual) | Virtualised long lists |
| [`react-day-picker`](https://www.npmjs.com/package/react-day-picker) | Calendar and date picker |
| [`react-hook-form`](https://www.npmjs.com/package/react-hook-form) | Form components |
| [`react-markdown`](https://www.npmjs.com/package/react-markdown) | Rendering markdown content |

Peer dependencies (the app provides them): [`react`](https://www.npmjs.com/package/react) and [`react-dom`](https://www.npmjs.com/package/react-dom) `^19`. Styling uses [Tailwind CSS](https://www.npmjs.com/package/tailwindcss) v4.

### Tooling (development only, not shipped)

| Area | Packages |
|---|---|
| Monorepo and releases | `pnpm`, `turbo`, `@changesets/cli`, `tsup`, `typescript` |
| Docs | `storybook`, `@storybook/react-vite`, `@storybook/addon-docs`, `@storybook/addon-a11y`, `@storybook/addon-mcp`, `@chromatic-com/storybook` |
| Build and styling | `vite`, `@vitejs/plugin-react`, `tailwindcss`, `@tailwindcss/vite` |
| Tests | `vitest`, `@storybook/addon-vitest`, `@vitest/browser-playwright`, `playwright`, `@testing-library/react`, `jest-axe`, `jsdom` |
| Lint | `oxlint` |

Exact versions are in each `package.json`.

## Getting started

```bash
pnpm install
pnpm storybook   # http://localhost:6006
```

## Other commands

```bash
pnpm playground        # dev server for apps/playground, http://localhost:5173
pnpm build              # turbo: build every package/app
pnpm lint                # turbo: oxlint every package/app
pnpm build-storybook    # static Storybook build (apps/storybook/storybook-static)
pnpm changeset          # record a change to tokens/ui for the changelog
pnpm version-packages   # apply pending changesets: bump versions + write CHANGELOGs
```
