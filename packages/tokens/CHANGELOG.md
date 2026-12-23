# @discuss-ds/tokens

## 0.9.1

### Patch Changes

- [#288](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/288) [`67b35c8`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/67b35c861e4c87794c6c652ee9877d51528a10a4) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - VideoPlayer: the seek bar's played part is a stronger light orchid (`media-progress` is now orchid-300 in light mode, was orchid-100), so it reads as orchid next to the white handle (1.7:1 between them, was 1.2:1). The plum scrim is 85% at the seek bar (was 80%), keeping the fill at 3.5:1 or more against the track over any frame. The control bar's buttons use a light orchid overlay (`accent-soft` at 12%, 20% on hover for Play) instead of white; icons keep 6.5:1 or more on them.

## 0.9.0

### Minor Changes

- [#286](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/286) [`4e8ea5e`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/4e8ea5e99ba7c305b73bceef6f87c136fc80d763) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - VideoPlayer: the seek bar's played part is light orchid (new token `media-progress`: orchid-100, orchid-950 in dark mode, where the scrim is light) instead of white, and the scrim behind the control bar is a gradient of `primary` (deep plum; light plum in dark mode) instead of neutral grey, 80% up to the seek bar. The large centre play button uses `primary` too. Measured: the fill keeps 4.5:1 or more against the track on a pure white frame (5.6:1 in dark mode), above the 3:1 needed for UI parts; white time text and icons reach 12:1 (8.4:1 on the grey).
  
  Tokens: adds `--sys-color-media-progress` (Tailwind `bg-media-progress`).

## 0.8.0

### Minor Changes

- [#268](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/268) [`bc49e99`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/bc49e9956d93d19aa01dcdc5d2ed1d99f84c641b) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Dialog: shadcn's layout. The card drops its border and shadow for one hairline ring, so its edge no longer reads as doubled. Padding moves onto the card with a 16px gap between sections, the header loses its divider, and the footer keeps a full-width top border, with or without a body.
  
  The overlay is now a grey scrim that blurs the page behind it, from two new tokens: `--sys-color-scrim` (black-950 at 20%, utility `bg-scrim`) and `--sys-blur-xs` (4px, utility `backdrop-blur-xs`). Tailwind's built-in blur scale is reset so only token-backed blurs generate.

## 0.7.0

### Minor Changes

- [#263](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/263) [`1f2e377`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/1f2e3779579a776b6d01c670f57ec871b374dda5) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Table: a selected row has one colour, `table-row-selected`, everywhere: on a striped table's even rows and on row headers (oat or not) too. Removed the tokens that gave them their own shades: `--sys-color-table-row-selected-alternate`, `--sys-color-table-row-header-selected` and `--sys-color-table-row-header-selected-alternate` (and their `bg-table-row-…` utilities). Use `table-row-selected` instead.
  
  Row hover (`table-row-hover`) is back to the lighter `accent-soft` (orchid-100; orchid-800 in dark), as before the striped selected shade needed it darker.

## 0.6.0

### Minor Changes

- [#249](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/249) [`66f9b9b`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/66f9b9bb9a1c192eb6f90dd313eaac229da5654d) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Add `ColumnsPanel`, a side panel that shows, hides and reorders a table's columns: a checkbox per column, drag or arrow-key reordering, locked columns and an optional badge per row. It holds no state, so it can drive a controlled `DataTable`'s `columnVisibility` and `columnOrder`.
  
  Add the `sys.color.muted-soft` token (`bg-muted-soft`): a very light muted plum fill for a disabled or locked row (plum-muted-50; in dark mode, half of `muted` over the surface).

- [#246](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/246) [`b47ec8d`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/b47ec8dd370e3f895b353e94e7460fc9d6e2b2da) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - New radius token `3xl` (32px, `rounded-3xl`), one step above `2xl`, for large media tiles such as a camera preview. Additive: no existing radius changes.

- [#250](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/250) [`577e0ce`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/577e0cef207182dd0ad8ad8f4249c94f0cd6e147) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Give selected table rows a background and document table header tones.
  
  - Tokens: add the `sys.color.table-*` group: header, row, alternate row, hover, selected, selected on a stripe, the selected row header (the selected fill with 5% `accent-soft-foreground` over it) and the selected edge, in light and dark.
  - `Table`: a new `headerTone="oat"` prop tints the column header row and row headers with the oat `table-header` background. `TableHead` takes `scope="row"` for a row header in the body, with a divider on its right; `divider` draws the same line on the column header above them.
  - `TableRow`: a selected row now fills with `table-row-selected` (orchid-50), or `table-row-selected-alternate` (accent-soft; its row header the same with 5% `accent-soft-foreground` over it) on a stripe. Hover (`table-row-hover`) is orchid-200, darker than both. Hover still wins over a selected row.
  - `Tag`: inside a `Table` (now marked `data-slot="table"`), a tag's border takes its text colour at 60%; elsewhere it keeps its light border.
  - `DataTable`: pinned body cells take their row's background, so selection, hover and stripes show through them; pinned and sticky headers follow `headerTone`.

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
