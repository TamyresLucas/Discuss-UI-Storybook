# @discuss-ds/tokens

## 0.5.0

### Minor Changes

- [#205](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/205) [`9018a4b`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/9018a4b4b2dafd28e1ed2092d39db7ce452f784b) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - New token `--sys-color-overlay-oat-5`: oat-500 at 5% over transparent, a very light oat tint to lay over a surface (used by the project sidebar). In Tailwind it is `overlay-oat-5`, e.g. `bg-linear-to-r from-overlay-oat-5 to-overlay-oat-5` over `bg-surface`.

## 0.4.0

### Minor Changes

- [#137](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/137) [`1c4573c`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/1c4573cab4cb9a4c6dc8a37993e92fa84f6a2634) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - New overlay token `overlay-destructive-20` (`--sys-color-overlay-destructive-20`, Tailwind `from-overlay-destructive-20`): the coral of the destructive text at 20% opacity. Use it only for the hover of a component that has the `destructive-soft` background (for example a clickable red badge). Nothing existing changes.

## 0.3.0

### Minor Changes

- [#126](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/126) [`6127b20`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/6127b2066d9f15fb311bbb90d0e65c2f26cfb977) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - New color token `--sys-color-warning-background-highlight` (Tailwind: `bg-warning-background-highlight`): the highlight behind words that carry a warning. It is dandelion 100 in light mode and dandelion 800 in dark mode. A `warning` mark in `InlineEdit` (and the other text fields that mark words) uses it instead of a fixed dandelion shade, so the highlight follows the theme.

## 0.2.0

### Minor Changes

- [#78](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/78) [`0357b54`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/0357b54c812a044c0b7ad6f6aafa53ff4fdf7922) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - New `input-muted` colour token (`--sys-color-input-muted`, Tailwind `border-input-muted`): `plum-muted-300` in light mode and `plum-muted-500` in dark mode. It is now the border of every input field: input, textarea, select, date and time pickers, search, inline edit, the option editor row and the outline button's hover and disabled border. The `input` token (Figma `foreground-input`) stays `plum-muted-500` in light mode and is now `plum-muted-600` in dark mode, and is only used by checkbox and radio controls. Input field borders are visibly lighter than before; the `input` token keeps its name and its light value, so checkbox and radio are unchanged in light mode.

## 0.1.0

### Minor Changes

- [#1](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/1) [`9906195`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/9906195d481c556940aca6eaedee719a0a6fb0ea) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Align component colour pairings with Figma for WCAG AA: add the neutral `label` token (text on dark fills), primary/destructive hover tokens and documented dark-overlay tokens; fields use `surface-background`; Button/Form/Select re-paired; Tailwind theme now `inline` so dark mode reaches utilities.

- [#4](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/4) [`32eefca`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/32eefcad344f0880813c88febc7ef1ea693b6de9) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Publish `@discuss-ds/tokens` and `@discuss-ds/ui` to npm as compiled packages (`dist` + `styles.css`) so other projects can install them.

- [#1](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/1) [`20b1530`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/20b1530d016280d5b20ff3a81d6b1f473749389d) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Re-sync tokens with Figma: add dark mode, shadow scale (xs–2xl), radius xs/xxs, opacity steps, surface/accent-muted/input-accent tokens; card/popover, info, muted-foreground and soft variants updated to Figma values.

- [#1](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/1) [`48c5f8f`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/48c5f8f20fb4028097ba5dcdd1c0c2a48bec4a61) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Add `sys-text-*` composite type-style tokens mirroring the Figma text styles, exposed as `text-heading-h1` … `text-ui-input-value` utilities.
