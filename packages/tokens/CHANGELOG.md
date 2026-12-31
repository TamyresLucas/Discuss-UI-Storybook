# @discuss-ds/tokens

## 0.10.2

### Patch Changes

- [#308](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/308) [`6d70da4`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/6d70da467528ac0395c8a1f66a81ab332a939d81) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Button `link`: the primary colour at rest in light mode (was the text's own near-black), so a link reads as one beside the text around it. Dark mode and hover don't change. New token `--sys-color-link` (`text-link`).

- [#306](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/306) [`78b9207`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/78b9207c5f1bef984b60b75dbfb5e75bc353f68b) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - VideoPlayer: the large play button is near-black in light mode too, and denser (80%, was 60%), so its white icon keeps over 10:1 on any video frame and it no longer looks washed-out purple on a light one. It has the thin light edge in both modes. New token `--sys-color-media-control`; `--sys-color-media-border` is no longer transparent in light mode.
  
  VideoPlayer: one tap on the large play button plays the video on touch screens. With `controls="hover"` it did nothing, and with `"auto"` it only brought up the controls, because the press hid the button before the tap counted.

## 0.10.1

### Patch Changes

- [#304](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/304) [`8c5689a`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/8c5689accaaf9e6c096590103005bcc36294bc54) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Switch: the off track uses `input` instead of `muted`, so it is easy to see in light and dark mode (3.4:1 and 3.5:1 against a card; it was 1.5:1 and 1.2:1). The size and the on state are unchanged.
  
  VideoPlayer: the area behind a video, seen while there is none or beside one of another shape, is the page background (`background`) instead of the light purple `accent-soft`.
  
  VideoPlayer in dark mode: the fade behind the controls and the large play button are near-black instead of purple (`--sys-color-media` is `plum-gray-950` in dark), and the play button has a thin edge from a new token, `--sys-color-media-border` (transparent in light mode, which is unchanged).

## 0.10.0

### Minor Changes

- [#292](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/292) [`d318d3b`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/d318d3b1cdd5f181204b4950822a63e59275fc38) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Dark mode retuned to dark-UI standards. New primitive scale `plum-gray-50…950`: near-black greys with a slight plum tint, used for every dark surface, border and text instead of saturated purple. Raised layers get lighter (background < card < popover), text is off-white, the primary button is orchid-400 with plum text (hover orchid-300), the destructive button coral-400 (hover coral-300), ring and checked controls are orchid-400, status colours use their lighter steps, soft fills (tags, badges, alerts, table rows) are the hue mixed into the surface, hover overlays lighten, the modal scrim is darker and shadows are deeper. Media (video) controls now look the same in both themes. Every text pairing keeps 4.5:1 and every control 3:1. Light mode is unchanged.
  
  Tooltip: the description and action of a detailed tooltip use the label colour (`text-label/80`, `/70`) instead of raw plum steps, so they're readable in dark mode (they were invisible there).
  
  Storybook: the theme toolbar also sets `data-theme` on `<html>`, so dialogs, popovers and menus follow it.

- [#294](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/294) [`89fe4d1`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/89fe4d1d7a96967e010ad17baaef164e60d89d2d) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Dark mode: the roles that are plum-muted in light mode (`muted`, `muted-foreground`, `border`, `input`, `input-muted`) now take a light plum-muted tint instead of neutral grey, from a new primitive scale `plum-muted-dark-300…800` (OKLCH chroma 0.04–0.055). Contrast is unchanged (muted text 8.2:1 on cards, checkbox borders 3.5:1). `muted` sits a touch above `popover`, so muted fills (switch tracks, code blocks) now show inside menus and selects. Surfaces, body text and secondary fills stay neutral, as in light mode. Light mode is unchanged.

- [#292](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/292) [`d82608d`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/d82608df7d04db3c5c57cfcdbe02f7a756d791b5) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - VideoPlayer: every colour of the controls now comes from a media token with its own light and dark value, each checked for contrast on the scrim in both modes. New tokens, named in shadcn's `X` / `X-foreground` pattern like the `sidebar-*` family: `media` (the scrim), `media-foreground`, `media-muted` and `media-muted-foreground`, `media-accent` (button fills and tracks), `media-primary` (the played part) and `media-indicator` (the slim progress line); Tailwind `bg-media`, `text-media-foreground` and so on. Renames `media-progress` (added in the last release, not adopted yet) to `media-primary`. Visible change: the total time is softer in light mode (60%, 5.6:1); in dark mode it stays at 80% (5.7:1), the lowest that passes there. Everything else looks the same.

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
