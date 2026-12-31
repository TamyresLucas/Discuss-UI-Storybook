# @discuss-ds/ui

## 0.65.3

### Patch Changes

- [#308](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/308) [`6d70da4`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/6d70da467528ac0395c8a1f66a81ab332a939d81) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Button `link`: the primary colour at rest in light mode (was the text's own near-black), so a link reads as one beside the text around it. Dark mode and hover don't change. New token `--sys-color-link` (`text-link`).

- [#306](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/306) [`78b9207`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/78b9207c5f1bef984b60b75dbfb5e75bc353f68b) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - VideoPlayer: the large play button is near-black in light mode too, and denser (80%, was 60%), so its white icon keeps over 10:1 on any video frame and it no longer looks washed-out purple on a light one. It has the thin light edge in both modes. New token `--sys-color-media-control`; `--sys-color-media-border` is no longer transparent in light mode.
  
  VideoPlayer: one tap on the large play button plays the video on touch screens. With `controls="hover"` it did nothing, and with `"auto"` it only brought up the controls, because the press hid the button before the tap counted.
- Updated dependencies [[`6d70da4`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/6d70da467528ac0395c8a1f66a81ab332a939d81), [`78b9207`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/78b9207c5f1bef984b60b75dbfb5e75bc353f68b)]:
  - @discuss-ds/tokens@0.10.2

## 0.65.2

### Patch Changes

- [#304](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/304) [`8c5689a`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/8c5689accaaf9e6c096590103005bcc36294bc54) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Switch: the off track uses `input` instead of `muted`, so it is easy to see in light and dark mode (3.4:1 and 3.5:1 against a card; it was 1.5:1 and 1.2:1). The size and the on state are unchanged.
  
  VideoPlayer: the area behind a video, seen while there is none or beside one of another shape, is the page background (`background`) instead of the light purple `accent-soft`.
  
  VideoPlayer in dark mode: the fade behind the controls and the large play button are near-black instead of purple (`--sys-color-media` is `plum-gray-950` in dark), and the play button has a thin edge from a new token, `--sys-color-media-border` (transparent in light mode, which is unchanged).
- Updated dependencies [[`8c5689a`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/8c5689accaaf9e6c096590103005bcc36294bc54)]:
  - @discuss-ds/tokens@0.10.1

## 0.65.1

### Patch Changes

- [#302](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/302) [`e0c8856`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/e0c885661dbbfea4710900eefd0ad4e2e7ee1ea2) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `SheetTitle`: a one-line title now lines up with the sheet's corner close button (it sat 4px higher). The title is at least 32px tall, so a sheet's header is 8px taller.

## 0.65.0

### Minor Changes

- [#300](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/300) [`5d6832f`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/5d6832fb0c6b7590d357402c14e4f0573c7e5f1c) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Question cards fit narrow columns. `QuestionHeader` and `QuestionEditorCard` wrap their tags and actions when they don't fit on one line. `StimulusCard` under 400px wide puts its thumbnail on top, whole, with the text below. `QuestionOptionEditor` has a new optional `wrap` that shows a long label on several lines until it is edited. Wider cards, and options without `wrap`, are unchanged.

### Patch Changes

- [#299](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/299) [`281c2ce`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/281c2ce763b993307105d7e2e305c1df41014909) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - DataTable `variant="card"`: the built-in search and toolbar buttons are now the small size (32px, was 40px). Pass `size="sm"` to the controls you add with `toolbar` and `toolbarActions` so they match. Tables without `variant="card"` are unchanged.

## 0.64.0

### Minor Changes

- [#296](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/296) [`4c4e898`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/4c4e898b0f915f2e0568391e6c97671d9ba158fd) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Avatar: new optional `size`. `sm` is a 24px rounded square, to sit beside a person's name in a table cell or a list; the default stays 40px.

- [#298](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/298) [`c6e2369`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/c6e2369cfe6002775211a217d8efe4aed5d3630d) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Badge: new optional `copyValue`. It adds a ghost button inside the badge that copies the value to the clipboard and shows a check once it worked, for an ID or a code. Badges without it are unchanged.

## 0.63.5

### Patch Changes

- [#292](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/292) [`d318d3b`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/d318d3b1cdd5f181204b4950822a63e59275fc38) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Dark mode retuned to dark-UI standards. New primitive scale `plum-gray-50…950`: near-black greys with a slight plum tint, used for every dark surface, border and text instead of saturated purple. Raised layers get lighter (background < card < popover), text is off-white, the primary button is orchid-400 with plum text (hover orchid-300), the destructive button coral-400 (hover coral-300), ring and checked controls are orchid-400, status colours use their lighter steps, soft fills (tags, badges, alerts, table rows) are the hue mixed into the surface, hover overlays lighten, the modal scrim is darker and shadows are deeper. Media (video) controls now look the same in both themes. Every text pairing keeps 4.5:1 and every control 3:1. Light mode is unchanged.
  
  Tooltip: the description and action of a detailed tooltip use the label colour (`text-label/80`, `/70`) instead of raw plum steps, so they're readable in dark mode (they were invisible there).
  
  Storybook: the theme toolbar also sets `data-theme` on `<html>`, so dialogs, popovers and menus follow it.

- [#292](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/292) [`d82608d`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/d82608df7d04db3c5c57cfcdbe02f7a756d791b5) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - VideoPlayer: every colour of the controls now comes from a media token with its own light and dark value, each checked for contrast on the scrim in both modes. New tokens, named in shadcn's `X` / `X-foreground` pattern like the `sidebar-*` family: `media` (the scrim), `media-foreground`, `media-muted` and `media-muted-foreground`, `media-accent` (button fills and tracks), `media-primary` (the played part) and `media-indicator` (the slim progress line); Tailwind `bg-media`, `text-media-foreground` and so on. Renames `media-progress` (added in the last release, not adopted yet) to `media-primary`. Visible change: the total time is softer in light mode (60%, 5.6:1); in dark mode it stays at 80% (5.7:1), the lowest that passes there. Everything else looks the same.

- [#292](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/292) [`89b7c51`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/89b7c5196bb7519ee509a852f9258d3bb1bf35b0) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - VideoPlayer: in the time label, the current time is full white (`text-surface`) and the total time a step softer (80%), so the current position stands out. Both meet the 4.5:1 text contrast on the control scrim in light and dark mode (the total at 80% keeps 8.7:1 in light mode and 5.7:1 in dark mode).
- Updated dependencies [[`d318d3b`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/d318d3b1cdd5f181204b4950822a63e59275fc38), [`89fe4d1`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/89fe4d1d7a96967e010ad17baaef164e60d89d2d), [`d82608d`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/d82608df7d04db3c5c57cfcdbe02f7a756d791b5)]:
  - @discuss-ds/tokens@0.10.0

## 0.63.4

### Patch Changes

- [#288](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/288) [`67b35c8`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/67b35c861e4c87794c6c652ee9877d51528a10a4) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - VideoPlayer: the seek bar's played part is a stronger light orchid (`media-progress` is now orchid-300 in light mode, was orchid-100), so it reads as orchid next to the white handle (1.7:1 between them, was 1.2:1). The plum scrim is 85% at the seek bar (was 80%), keeping the fill at 3.5:1 or more against the track over any frame. The control bar's buttons use a light orchid overlay (`accent-soft` at 12%, 20% on hover for Play) instead of white; icons keep 6.5:1 or more on them.

- [#291](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/291) [`c82ee87`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/c82ee87cb7765a328fd7f54be0f420e907ba2b6e) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - VideoPlayer: the control bar's buttons get a pressed state, one step stronger light orchid overlay than hover (`accent-soft` at 20%, 28% for the round Play button); white icons keep 5.5:1 or more on it. The seek and volume tracks (the unplayed part) use a light orchid overlay (`accent-soft` at 20%) instead of white, matching the buttons; the played part keeps 3.7:1 or more against the track over any frame.

- [#290](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/290) [`971cad4`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/971cad442cf7c4264a56c949d0b3412edbe8d8b5) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - VideoPlayer: the volume bar's level uses the same light orchid as the timeline (`media-progress`) instead of white.
- Updated dependencies [[`67b35c8`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/67b35c861e4c87794c6c652ee9877d51528a10a4)]:
  - @discuss-ds/tokens@0.9.1

## 0.63.3

### Patch Changes

- [#286](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/286) [`4e8ea5e`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/4e8ea5e99ba7c305b73bceef6f87c136fc80d763) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - VideoPlayer: the seek bar's played part is light orchid (new token `media-progress`: orchid-100, orchid-950 in dark mode, where the scrim is light) instead of white, and the scrim behind the control bar is a gradient of `primary` (deep plum; light plum in dark mode) instead of neutral grey, 80% up to the seek bar. The large centre play button uses `primary` too. Measured: the fill keeps 4.5:1 or more against the track on a pure white frame (5.6:1 in dark mode), above the 3:1 needed for UI parts; white time text and icons reach 12:1 (8.4:1 on the grey).
  
  Tokens: adds `--sys-color-media-progress` (Tailwind `bg-media-progress`).
- Updated dependencies [[`4e8ea5e`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/4e8ea5e99ba7c305b73bceef6f87c136fc80d763)]:
  - @discuss-ds/tokens@0.9.0

## 0.63.2

### Patch Changes

- [#284](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/284) [`f54e145`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/f54e1452c3bbf7e51fc65121f71bd40fac6d32bd) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - VideoPlayer: play no longer shows twice. The large centre play button shows only while the video isn't playing and the control bar is hidden; whenever the bar is on screen, its own Play button is the only one. With `controls="always"` there is no centre button. With `controls="hover"` it hides while the pointer is over the player or focus is inside it. With `controls="auto"` the bar now also hides 2.5 s after the last activity while the video is paused, not started or ended (bringing the centre button back), and the pointer, a tap or keyboard focus brings the bar back as before.
  
  VideoPlayer: the seek bar now passes the 3:1 contrast check for UI parts over any video. Its fill is the surface colour (white) instead of the accent, and the scrim behind the control bar is at least 75% dark up to the seek bar (it was 40% there). Measured: 3.6:1 or more against the track on a pure white frame, where the accent fill measured 1.9 to 2.8:1. The slim progress line shown while the bar is hidden keeps the accent fill, which already passes (3.6:1 against its track).

## 0.63.1

### Patch Changes

- [#282](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/282) [`00435dd`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/00435ddbed7a0fdb8605b6d3459993919c6ae3e2) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `VideoPlayer` with `controls="auto"`: while the control bar is hidden, a slim progress line (4px, the slider's accent fill on the muted track, no scrim) runs along the bottom edge of the video and follows the playback time. It fades out when the bar shows (no fade under `prefers-reduced-motion`), and is hidden from screen readers and clicks; the bar's slider stays the accessible control.

## 0.63.0

### Minor Changes

- [#279](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/279) [`20e84c5`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/20e84c534b6f550ddfc90e24cab5982eb7542f98) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `VideoPlayer`: the control bar is now laid over the video on a gradient scrim instead of a solid dark block, so the whole picture shows when the bar is hidden.
  
  - New `controls="auto"` (`always` stays the default; `hover` is unchanged): the bar shows before the video starts, while it is paused or has ended, on pointer movement, on a tap and while keyboard focus is inside the player, and fades out 2.5 s after the last activity while the video plays (no fade under `prefers-reduced-motion`). A click on the video plays or pauses it; on touch the first tap brings the bar back and a second one plays or pauses. Space and K play or pause. `VIDEO_CONTROLS_IDLE_MS` exports the delay.
  - New `seek?: 'free' | 'back'` (default `free`). With `back` the viewer can go back but never past the furthest point watched: the slider and the arrow keys stop there, and a seek in the browser's own player (e.g. iPhone full screen) is sent back to it.
  - A large centred play button (56px) shows over the video whenever it isn't playing (before it starts, paused, ended, or when autoplay was blocked). It is hidden from screen readers and the tab order; the bar's Play button stays the accessible one.
  - The `<video>` has `playsInline`, so phones play it in the page instead of jumping to full screen; the full-screen button still opens it.
  - New optional `labels` (`play`, `pause`, `seek`, `mute`, `unmute`, `volume`, `fullScreen`; type `VideoPlayerLabels`) to name the controls, e.g. translated. `VolumeControl` takes `labels` for `mute`, `unmute` and `volume`. The English defaults are unchanged.
  - The "more" (…) button now renders only when `onMore` is given (before, it showed with no action).

## 0.62.0

### Minor Changes

- [#277](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/277) [`b94d32a`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/b94d32af5889f3722abe90f158a60465f317958b) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - CheckboxField: a label that wraps keeps the box beside its first line instead of centring it between the lines. New optional `labelClassName` sets the label's typography (e.g. `text-body-base`); without a description the box is centred on the first line at that size. Single-line labels and fields with a description look the same as before.

## 0.61.3

### Patch Changes

- [#275](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/275) [`6da0b3a`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/6da0b3a75e641fb7cf4fcc1f076bbfb0451f1b74) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Touch screens: icon-only `Button`s (`size="icon"`, 40px, and `size="icon-sm"`, 32px) now take taps across a 44×44px area centred on them, the minimum touch target, through an invisible `::after` on `pointer: coarse`. They look the same, and nothing changes with a mouse. Icon-only buttons are now `position: relative` on every pointer (a `className` with `absolute`, `fixed` or `sticky` still replaces it), and their `::after` is taken on touch screens.
  
  `Input size="sm"` uses 16px text on touch screens (14px with a mouse, as before), so iOS Safari no longer zooms the page in when it gets focus. `Input` at the default size and `Textarea` were already 16px.

## 0.61.2

### Patch Changes

- [#273](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/273) [`232112b`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/232112b3ebd3857fc959e73184af5d39fd216b9c) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Tag: back to its variant's own light border inside a Table too. Since 0.57.0 a tag in a table row took a darker border in its text colour (at 60%); it now looks the same in a table as anywhere else.

## 0.61.1

### Patch Changes

- [#271](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/271) [`37bd0be`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/37bd0bed590f116880416031b9a90506f220b19b) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - TabItem: clicking a tab no longer shows the keyboard focus ring. Radix focuses the tab on mousedown, and on a page's first click the browser counted that as keyboard focus. A clicked tab now shows only its selected state; Tab and the arrow keys still show the ring. Your own `onPointerDown`, `onKeyDown` and `onBlur` handlers still run.

## 0.61.0

### Minor Changes

- [#268](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/268) [`bc49e99`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/bc49e9956d93d19aa01dcdc5d2ed1d99f84c641b) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Dialog: shadcn's layout. The card drops its border and shadow for one hairline ring, so its edge no longer reads as doubled. Padding moves onto the card with a 16px gap between sections, the header loses its divider, and the footer keeps a full-width top border, with or without a body.
  
  The overlay is now a grey scrim that blurs the page behind it, from two new tokens: `--sys-color-scrim` (black-950 at 20%, utility `bg-scrim`) and `--sys-blur-xs` (4px, utility `backdrop-blur-xs`). Tailwind's built-in blur scale is reset so only token-backed blurs generate.

### Patch Changes

- [#270](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/270) [`5df6e0d`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/5df6e0d99fe19f2470eb9c2d5ff0e1e1a2b082e2) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Dialog: 24px between the fields in DialogBody, up from 16px.
- Updated dependencies [[`bc49e99`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/bc49e9956d93d19aa01dcdc5d2ed1d99f84c641b)]:
  - @discuss-ds/tokens@0.8.0

## 0.60.0

### Minor Changes

- [#263](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/263) [`1f2e377`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/1f2e3779579a776b6d01c670f57ec871b374dda5) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Table: a selected row has one colour, `table-row-selected`, everywhere: on a striped table's even rows and on row headers (oat or not) too. Removed the tokens that gave them their own shades: `--sys-color-table-row-selected-alternate`, `--sys-color-table-row-header-selected` and `--sys-color-table-row-header-selected-alternate` (and their `bg-table-row-…` utilities). Use `table-row-selected` instead.
  
  Row hover (`table-row-hover`) is back to the lighter `accent-soft` (orchid-100; orchid-800 in dark), as before the striped selected shade needed it darker.

### Patch Changes

- Updated dependencies [[`1f2e377`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/1f2e3779579a776b6d01c670f57ec871b374dda5)]:
  - @discuss-ds/tokens@0.7.0

## 0.59.0

### Minor Changes

- [`c76abb1`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/c76abb11a1268cdd02e67bf56194a8df75e38274) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - NavRail: the selected square's fill is now one indicator drawn by the rail, which slides from the old item to the new one when the selection changes (200ms, `duration-base` / `easing-standard`; none with reduced motion). A `NavRailItem` used outside a `NavRail` still fills its own square. The collapsed docked `ProjectSidebar` (a NavRail) slides the same way.

- [#260](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/260) [`b362481`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/b362481b8846cb732fd715a9b5feb7c8859e0828) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - ProjectSidebar: floating and collapsed, it opens as the full card over the page while the mouse is over it (mouse only, not touch), without pushing the page, and closes when the mouse leaves. It grows from the rail's size to the full card and shrinks back (width and height, 200ms with the motion tokens; instant with reduced motion); Expand at the top keeps it open. New `expandOnHover` prop (default `true`) turns this off. Collapsed and floating, the selected fill slides from the old item to the new one when the selection changes (200ms, motion tokens; none with reduced motion).

### Patch Changes

- [#266](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/266) [`b795c13`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/b795c133d9e32724cbda2549a48ab4da2b9fdcb3) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Toast: an error (`variant="destructive"`) shows its title in the default text colour instead of red. The icon, border and fill still mark it as an error.

- [#265](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/265) [`6fbbc1c`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/6fbbc1c0f745e5702532b20c96daf0aa3d193269) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - ToastInline: the `title` prop added earlier in this release is taken back out before it was published (the app that asked for it puts a bold lead-in inside the message instead). ToastInline is unchanged from 0.58.0.

## 0.58.0

### Minor Changes

- [#258](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/258) [`017695c`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/017695cc36857e265cd3cab2d22d207ad5ed8e63) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - New `Sheet` (also called side drawer): a full-height panel that slides in from the left or right edge (`side="left" | "right"`, default right), with `SheetHeader`, `SheetTitle`, `SheetDescription`, `SheetBody` (scrolls), `SheetFooter`, `SheetTrigger` and `SheetClose`. On Radix Dialog: focus trapped, Escape or a click outside closes it, a corner close button (`closeLabel`, `hideClose`). No dark scrim: the page stays visible and a drop shadow separates the panel; slides in with the motion tokens, still under reduced motion.
  
  Fix: `Select` and the `DateTimePicker` calendar open their list above dialogs, drawers and sheets (layer 40, was 20, under their layer 30), so they can be used inside one.

## 0.57.1

### Patch Changes

- [#256](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/256) [`171b6d9`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/171b6d9baf8494b22c05a22864066bf78748fedb) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Dialog: a dialog with no `DialogBody` (a header and a footer only, like a confirmation) no longer shows the border under the header or above the footer, so the description reads as the body. Dialogs with a body keep both borders. `DialogHeader`, `DialogBody` and `DialogFooter` now carry `data-slot` attributes.

## 0.57.0

### Minor Changes

- [#252](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/252) [`19b5cfc`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/19b5cfccd2fe4c6c7cef740f55bf4427470a7329) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Checkbox: checked and indeterminate boxes use the `accent` fill (orchid-500) across the app. Inside a Table they keep the darker `accent-foreground` (orchid-600), so a ticked row stands out against the light plum selected-row fill. Disabled checkboxes no longer fade to 50%: they use muted plum (`input-muted` border, and fill when ticked), and CheckboxField's label turns `muted-foreground` instead of fading.

- [#249](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/249) [`66f9b9b`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/66f9b9bb9a1c192eb6f90dd313eaac229da5654d) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Add `ColumnsPanel`, a side panel that shows, hides and reorders a table's columns: a checkbox per column, drag or arrow-key reordering, locked columns and an optional badge per row. It holds no state, so it can drive a controlled `DataTable`'s `columnVisibility` and `columnOrder`.
  
  Add the `sys.color.muted-soft` token (`bg-muted-soft`): a very light muted plum fill for a disabled or locked row (plum-muted-50; in dark mode, half of `muted` over the surface).

- [#251](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/251) [`8e664fb`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/8e664fb4213b0bb2d95dd8f44c3fedef8ade68a5) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - DataTable: `variant="card"` puts the toolbar, the table and the bottom bar in one bordered card (Figma: Respondents). The toolbar and bottom bar get padding and a divider, and the table drops its own border, so the header row runs to the card's edges with square corners. New `footerContent` prop for the left of the bottom bar, e.g. a row count. With row selection, each row's checkbox is now its row header (`TableHead scope="row"`), with a divider on its right that runs up through the select-all cell. Table: new `bordered` prop (default `true`) to turn off the table's own rounded border. The checkbox, expander and pin columns are square (44px, 32px when compact) with the control centred; in a sized table the last column takes any extra width. New `toolbarActions` prop for buttons on the right of the toolbar (e.g. Filters, Views); the Columns menu button now uses the columns icon. Controls inside rows and the filter row now use the small size (`size="sm"` on Input and SelectTrigger) instead of class overrides.

- [#246](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/246) [`c6215f5`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/c6215f592e4e6792ae495e19ea4c3b49ccd771ca) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - New `Drawer` (bottom sheet), shadcn's Drawer on vaul: `Drawer`, `DrawerTrigger`, `DrawerClose`, `DrawerContent`, `DrawerHeader`, `DrawerTitle`, `DrawerDescription`, `DrawerBody`, `DrawerFooter`. It slides up from the bottom of the screen on the same scrim as `Dialog`, traps focus, closes with Escape, a tap on the scrim or a swipe down, is never taller than the screen less 96px (the body scrolls), and its footer clears a phone's home indicator. Adds the `vaul` dependency.

- [#253](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/253) [`4502ac7`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/4502ac7da6595383931fa4e02b8a8b58e89dd2f6) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Input: new `size="sm"`, 32px tall with 14px text and a 6px radius, the height of a small button. Use it inside table rows and other dense UI. `md` (40px) stays the default.

- [#248](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/248) [`776b789`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/776b789c28b84b2c7c5f4c5e0086e6b514aca28a) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `ProjectSidebar` gets `variant="floating"`: a white card set into the page (a border all round, `radius-lg` corners, 4px padding and gaps, as tall as its items) with 36px rows. Collapsed, it is a card of 36px icon squares with no captions, each showing its label in a tooltip.
  
  An `expandable` `SidebarNavItem` now opens and closes its group when clicked (Radix Collapsible; `expanded` / `defaultExpanded` / `onExpandedChange`), showing its pages, the new `SidebarNavSubItem`, in a bordered list under the row. In a collapsed sidebar a group shows as selected (`aria-current="true"`) while one of its pages is; uncontrolled, it starts open while it holds the selected page, so expanding the sidebar shows that page still selected.
  
  `ProjectSidebar` gets `onCollapsedChange`: with it, the sidebar shows its own collapse control at the top, with a separator under it — a "Collapse" row when expanded, an "Expand" item in the rail's shape when collapsed.

- [#246](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/246) [`b47ec8d`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/b47ec8dd370e3f895b353e94e7460fc9d6e2b2da) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - New radius token `3xl` (32px, `rounded-3xl`), one step above `2xl`, for large media tiles such as a camera preview. Additive: no existing radius changes.

- [#254](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/254) [`50c0d73`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/50c0d736134a8abf6763d7700af5a5254f63ca41) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - SearchBar: new `size="sm"`, 32px tall with 14px text and a 6px radius, the height of a small button. Use it inside table rows and other dense UI. `md` (40px) stays the default.

- [#251](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/251) [`6c2bb1e`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/6c2bb1ecedf4cfa56260f04361c5cf7e190b1d34) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Select: `SelectTrigger` takes a new `size="sm"`, 32px tall with 14px text and a 6px radius, the height of a small button. Use it inside table rows and other dense UI. `md` (40px) stays the default.

- [#250](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/250) [`577e0ce`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/577e0cef207182dd0ad8ad8f4249c94f0cd6e147) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Give selected table rows a background and document table header tones.
  
  - Tokens: add the `sys.color.table-*` group: header, row, alternate row, hover, selected, selected on a stripe, the selected row header (the selected fill with 5% `accent-soft-foreground` over it) and the selected edge, in light and dark.
  - `Table`: a new `headerTone="oat"` prop tints the column header row and row headers with the oat `table-header` background. `TableHead` takes `scope="row"` for a row header in the body, with a divider on its right; `divider` draws the same line on the column header above them.
  - `TableRow`: a selected row now fills with `table-row-selected` (orchid-50), or `table-row-selected-alternate` (accent-soft; its row header the same with 5% `accent-soft-foreground` over it) on a stripe. Hover (`table-row-hover`) is orchid-200, darker than both. Hover still wins over a selected row.
  - `Tag`: inside a `Table` (now marked `data-slot="table"`), a tag's border takes its text colour at 60%; elsewhere it keeps its light border.
  - `DataTable`: pinned body cells take their row's background, so selection, hover and stripes show through them; pinned and sticky headers follow `headerTone`.

### Patch Changes

- Updated dependencies [[`66f9b9b`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/66f9b9bb9a1c192eb6f90dd313eaac229da5654d), [`b47ec8d`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/b47ec8dd370e3f895b353e94e7460fc9d6e2b2da), [`577e0ce`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/577e0cef207182dd0ad8ad8f4249c94f0cd6e147)]:
  - @discuss-ds/tokens@0.6.0

## 0.56.1

### Patch Changes

- [#244](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/244) [`f41a73b`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/f41a73b7daf24b5a01c71e61bf4737a52695a997) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - RatingScale: the selected point now looks like a selected QuestionOption — the accent border on the white background — instead of the grey (secondary) fill. Hover still shows the soft accent fill; text weight and colour are unchanged.

## 0.56.0

### Minor Changes

- [#241](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/241) [`e0923d5`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/e0923d583eab1eb5d4433bff2bf40d270287813b) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Progress: new optional `flush` prop. The bar is unchanged by default (rounded track and indicator); with `flush` both have square ends, for a bar that runs edge to edge, such as across the top of a screen.

## 0.55.0

### Minor Changes

- [#239](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/239) [`098b8af`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/098b8af0f26e8d68ca85658420a4cd747c8e0a98) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Button: new optional `filled` prop. Icon-only destructive (`size="icon"` or `"icon-sm"`) still drops its fill and tints the icon by default; with `filled` it keeps the red fill instead, for an action that must read as the strongest on screen, such as ending a call. At 40px it is a circle, like icon-only primary. Other variants and sizes ignore it.

## 0.54.0

### Minor Changes

- [#234](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/234) [`9fa7443`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/9fa74438c7a7353ce19457f055488019151434a7) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - ChatChoices: the last option has no bottom line. New `ChatCheckboxOptions` for multiple choice always ends with "All of the above": checking it checks every enabled option and calls `onSubmit` after `submitDelay` (2000ms), unless an option is unchecked first.

- [#230](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/230) [`230805d`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/230805d3a6471695438fa77be9b925fc46968544) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - DiffText: `whole` mode now uses the same colours as `words` mode, with no highlight: the old text struck through in the destructive foreground, the new text semibold in the success foreground. `tone` is deprecated and has no effect (`accent`'s purple new text and `success`'s grey old text and green highlight are gone); remove it from your code, it will be deleted in the next major version.

- [#237](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/237) [`b55126b`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/b55126b64446841c6663a7b581aad9a22c1adb60) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - **Breaking:** `ActivityStructure` is removed; it was project-specific and out of date. Copy it into your app if you still use it. `StatCard` and `EditableTag` are unchanged.

### Patch Changes

- [#231](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/231) [`6c5d696`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/6c5d6964fb722571582975658121a21df16bc252) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - AskAiInput: the send button is round in both states, like the pill-shaped field. It was round only once text was typed; the empty (outline) state had rounded corners.

- [#233](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/233) [`9b23f71`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/9b23f713a73d37dccc51081450a67164874ed4b5) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - AskAiToggle: the disabled state looks like a disabled ghost button: no fill, a muted icon, full opacity (was the normal look at 50% opacity).

- [#235](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/235) [`3ba92fe`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/3ba92fef2d887bb9d90ff0c7d24d4522d92c1e54) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - QuoteChip: the "With reply" tag is the oat `Badge` (`type="secondary"`) instead of a purple chip.

- [#236](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/236) [`9c1da9e`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/9c1da9e46e8f06d78379bbaa51cef6e196f2b473) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - RatingScale: points are regular weight in the lighter grey; the selected point keeps the grey border and uses the default text colour on the secondary (oat) background, instead of an accent border and accent text.

## 0.53.4

### Patch Changes

- [#227](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/227) [`689f1a8`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/689f1a8cf891e93699c4d0d1636c67de4b4b88d7) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - DataTable: the line under the sticky header and the lines of pinned rows stay visible while the table scrolls (they used to stay behind at the rows' place in the grid). An unpinned row's pin button now shows only when the row is hovered or the button has keyboard focus; a pinned row's filled pin is always shown. New `line-b` / `line-t` utilities draw a 1px border-coloured line inside a cell.

## 0.53.3

### Patch Changes

- [#226](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/226) [`0839cb2`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/0839cb2c637b5cf49951d1cc1dd546a58d3379a1) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Table (and DataTable): rows are now 44px, the header's height, even when a cell holds a tag, a small button or an avatar. Cells keep 6px above and below their content (was 12px) and centre it in the 44px row, so a 26px tag no longer stretches the row to 51px. Text-only rows look the same; taller content, such as wrapped text, still grows the row.

## 0.53.2

### Patch Changes

- [#220](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/220) [`f554c21`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/f554c21b2a212850dbeebf89f2f5b74d5134225b) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - DataTable: pinned rows now stick where they actually fit — under the header (filter row included) and the pinned rows above, measured from the rendered sizes instead of assumed row heights. Rows taller than the minimum (a tag, wrapped text) no longer overlap the pinned row below them, and a change to the table's row or header size can't leave pinned rows under the header again.

## 0.53.1

### Patch Changes

- [#202](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/202) [`ee6ffb6`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/ee6ffb68471dc87054fe36398a7463f982ec8545) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `ChatOption` (action options), `DialogHeader`, `DialogBody`, `DialogFooter`, `MediaInfo`, `TableCellTwoLines`, `TopicCardMetaItem` and `TopicCardTag` now forward their `ref` with `React.forwardRef`, so a ref reaches their element on React 18 as well as React 19. Nothing changes in how they look or behave. The package's React peer range is now `^18.3.0 || ^19.0.0`.

## 0.53.0

### Minor Changes

- [#209](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/209) [`2c9689a`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/2c9689a2ffbfbad475a55098a0a76adc8a52752e) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - TabItem: new `icon` and `selectedIcon` props. `icon` sits before the label (or alone, in an icon-only tab), and `selectedIcon` replaces it while the tab is selected, e.g. the icon's filled version. Leave `selectedIcon` out when the icon has no filled version (like Code); the icon then stays the same. Tabs that pass their icon as children work as before.

### Patch Changes

- [#208](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/208) [`97dc172`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/97dc172f78b737dd33f7cfe72a17900fa85ba916) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Button: a disabled outline button, with a label or icon-only, now looks exactly like a disabled icon-only primary one: the `border` colour, no fill and a `muted-foreground` icon, at full opacity. It used to also fade to 50% opacity, so it looked lighter than the primary one; the labelled outline button also had a darker `input-muted` border.
  
  A disabled ghost button now shows the same `muted-foreground` text and icon at full opacity, still with no border or fill (it used to fade to 50%).

- [#213](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/213) [`45e16b7`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/45e16b727dd888678217c6eb65ddf7b662f37a8f) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Card: text inside a card is now the regular text colour (`surface-foreground`). It used to inherit the page's plum `foreground`. Anything in the card that sets its own colour keeps it.

- [#214](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/214) [`7e06c2c`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/7e06c2c0fd99aaa1e36d5bf9ccaafa250a6297d6) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - DataTable: a group row's label (caret, value and count) now sits in the vertical middle of the row. It used to sit 5px high, on the text baseline with descender space under it.

- [#214](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/214) [`7e06c2c`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/7e06c2c0fd99aaa1e36d5bf9ccaafa250a6297d6) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - DataTable: with infinite scrolling (`onLoadMore`), the header now stays in view while the rows scroll, as it already did with virtualization and row pinning. Pass `stickyHeader={false}` to turn it off.

- [#214](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/214) [`7e06c2c`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/7e06c2c0fd99aaa1e36d5bf9ccaafa250a6297d6) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - DataTable: columns keep the same width while `loading` and once the rows arrive. Any column that sets a `size` now fixes the table's column widths (as `enableColumnSizing` does), so placeholder rows no longer change the layout. Without sizes, widths still follow the content. A right-aligned column (e.g. an amount) also shows its loading placeholder on the right, where its values will be.

- [#214](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/214) [`7e06c2c`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/7e06c2c0fd99aaa1e36d5bf9ccaafa250a6297d6) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - DataTable: the row pin button shows a filled pin while the row is pinned and the regular pin when it isn't. It used to show a crossed-out pin on pinned rows.

- [#214](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/214) [`7e06c2c`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/7e06c2c0fd99aaa1e36d5bf9ccaafa250a6297d6) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - DataTable: pinned columns now always show their edge line. A column pinned to the end (e.g. Amount) has a visible line on its left, and a column pinned to the start keeps its right line while the table scrolls sideways. Before, the end-pinned line was drawn off-screen and the start-pinned one scrolled away.

- [#217](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/217) [`d185117`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/d1851177bf7b46a8d8ca5f5aed3c222fb297479d) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - DataTable: a pinned row now takes the alternate background (`background`, the colour of a zebra table's even rows), including its pinned-column cells, to set it apart from the other rows. Because of that, `striped` is ignored when `enableRowPinning` is on, so zebra rows can't be mistaken for pinned ones.

- [#214](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/214) [`7e06c2c`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/7e06c2c0fd99aaa1e36d5bf9ccaafa250a6297d6) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - DataTable: column structure is now marked with borders.
  
  - A column that merges rows (`spanRows`) has a right border on every cell, so the rows beside a merged cell read as belonging to it.
  - A header group (e.g. "Details" over Role and Status) is marked by a left and right border down every row, from the header to the footer.
  
  There's no border at the table's own edges, and where one group ends and the next begins there's a single line.

- [#214](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/214) [`7e06c2c`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/7e06c2c0fd99aaa1e36d5bf9ccaafa250a6297d6) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - DataTable: the toolbar buttons (Columns, Group by and Compact) are now the regular button size, 40px tall like the search bar beside them, instead of the small 32px size.

- [#210](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/210) [`263d636`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/263d636fa045b9e6897e502b63f9da7b78e27b17) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - InlineEdit: a disabled field now reads as plain text. Its value is at full strength with the normal cursor (it used to fade to 50% with a "not allowed" cursor), hovering it shows no pencil or background, and its accessible name no longer ends in "Edit".

- [#211](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/211) [`c058b3a`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/c058b3a5ce68ff13c9a7df5047450ff34846a3d0) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - InlineNumberEdit: a disabled field now reads as plain text, like a disabled InlineEdit. Its value is at full strength with the normal cursor (it used to fade to 50% with a "not allowed" cursor), hovering it shows no pencil or background, and its accessible name no longer ends in "Edit".

- [#212](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/212) [`fe88ef8`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/fe88ef8ab6f815a0be6a1c2431d8249e0d42ad13) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - InputWithAction: the field now hugs its button, with the same 4px above, below and to the right of it. It's 42px tall instead of 50px.

- [#215](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/215) [`2a68a03`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/2a68a038eb1fbaeeb055ebcf4bf10c2593e69037) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Table (and DataTable): the header row is now as tall as a row's minimum height, 44px (`h-11`), instead of 40px. Header and body cells share that minimum, so a header with its 16px label line no longer sits shorter than a row of 20px body text. Rows with taller content (e.g. a tag) still grow. DataTable's `estimateRowHeight` default goes from 40 to 45 to match a real row (44px plus its 1px line).

- [#215](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/215) [`2a68a03`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/2a68a038eb1fbaeeb055ebcf4bf10c2593e69037) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Table (and DataTable): the vertical scrollbar now starts below the header, so a sticky header never has the bar running beside it. Scrolling uses Radix ScrollArea: a 10px scrollbar with a `border`-coloured thumb (`input-muted` on hover), shown whenever the table overflows. When the rows overflow, the table keeps a 10px gutter on the right for the bar, so it never covers a cell, and the header's bottom line continues across the gutter. A left border separates the gutter from the cells. The same goes for the horizontal scrollbar: when the table scrolls sideways it gets a 10px gutter at the bottom, with a top border, instead of covering the last row. `containerClassName` and `containerRef` now apply to the scrolling element (Radix's viewport), so `containerClassName="max-h-96"` and virtualization or infinite scrolling keep working as before.

## 0.52.0

### Minor Changes

- [#204](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/204) [`e2e4e0f`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/e2e4e0ff9c87d7329a60c327a3cabff1d32c9c09) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - DropdownMenu and Select: the selected option now has the same oat fill as the selected item in the side panel navigation (`bg-secondary` with the 5% dark overlay) and the regular `surface-foreground` text in semibold; options that aren't selected use the support-text colour, `secondary-muted-foreground`. Hovering any option, selected or not, shows the orchid hover fill; its text takes the ghost button's hover text colour (`accent-soft-foreground`). In Select, the check mark now sits on the right of the selected option. In both, options are 4px apart (DropdownMenu's options inside a group used to touch).
  
  SidebarNavItem (ProjectSidebar) matches: items that aren't selected use `secondary-muted-foreground`, the selected item is semibold `surface-foreground` on its oat fill, and hovering the selected item now shows the orchid hover too.
  
  TabNavigation (filter variant): unselected tabs are now regular weight in `secondary-muted-foreground`, the support-text colour, matching the menus and the side nav. The selected tab keeps its label weight and the regular text colour. Hovering any filter tab, selected or not, now shows the dropdown's hover: the orchid `accent-soft` fill with `accent-soft-foreground` text (unselected tabs used to only turn their text orchid). The underline variant gets the same hover, selected or not. The toggle variant has no fill on hover: an unselected tab's icon or label goes from the lighter grey to the regular text colour.
  
  TabItem: new `tooltip` prop, shown in the design system's Tooltip on hover and keyboard focus, e.g. to name an icon-only toggle tab.

- [#205](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/205) [`9018a4b`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/9018a4b4b2dafd28e1ed2092d39db7ce452f784b) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - ProjectSidebar: the header is gone. **Breaking:** the `project` and `action` props are removed, along with the 64px header that showed the project's name and an action such as a collapse button. The project's name now lives in the top bar above the page, and the sidebar's section label and items start at the top. To update, stop passing `project` and `action`, and show the project's name in your top bar.
  
  ProjectSidebar also gets a very light oat tint: the new `overlay-oat-5` token (oat-500 at 5%) laid over its surface.
  
  New `collapsed` prop: the sidebar turns into the builder's secondary rail (`NavRail`, Figma "Design rail"), 64px wide with the same oat tint, and each `SidebarNavItem` becomes an icon square with its caption under it. The section label and the group carets are hidden while collapsed. You own the state and the control that toggles it (e.g. a button in the top bar).
  
  NavRail (secondary): the selected item's square now has the same fill as a selected `SidebarNavItem`, `secondary` with the 5% dark overlay, so it stands out on the oat-tinted collapsed sidebar. This also applies to the builder's rail. Hovering it still shows the orchid fill.

### Patch Changes

- [#206](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/206) [`b334bd3`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/b334bd3f12806c837b7cca5d24e41b5ae90a1af9) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - InlineEdit: the "Changed while open" story's test now waits for the open field to take the outside value instead of checking at once, which raced and failed in CI. The component itself is unchanged.
- Updated dependencies [[`9018a4b`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/9018a4b4b2dafd28e1ed2092d39db7ce452f784b)]:
  - @discuss-ds/tokens@0.5.0

## 0.51.1

### Patch Changes

- [#199](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/199) [`8322fe7`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/8322fe7da59ac9af2439f9e3d88f26ba79232b66) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - InlineEdit: a `value` that changes while the field is open (another editor, an assistant) is no longer overwritten. An untouched field shows the new value, and leaving it saves nothing; text the person typed is kept and saved as before.

## 0.51.0

### Minor Changes

- [#196](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/196) [`769126a`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/769126a8b08a2bacae8732675fb2225ebdb74e6b) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `ProjectSidebar`: `project` is now optional. Leave out `project` and `action` when a top bar above the page already shows the project, and the sidebar has no header (its items start at the top). Existing uses are unchanged.

## 0.50.0

### Minor Changes

- [#192](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/192) [`819ac7d`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/819ac7d29f2396de93f7b6927749b35b4f459c18) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `Button` `variant="link"` now has no box of its own at any size: no height, minimum width or padding (before, it took the size's height and 16px side padding). A link now sits inline in a sentence and lines up with the text around it, so the `className="h-auto p-0"` many callers added can be removed. Check links that relied on the old padding for spacing.

## 0.49.0

### Minor Changes

- [#190](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/190) [`09b9c27`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/09b9c27ba687965c2a6901a89eb78d4bbaef9221) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - New `Card`: a full-width white card with a 1px border and 12px corners, no padding of its own by default. `padding` adds 16px (`md`) or 24px (`lg`), `tone` colours the border (`selected` accent, `error` destructive) and `interactive` adds a shadow on hover or when something inside has focus. Use it for summaries, chat cards and other bordered panels instead of restyling `QuestionCard`, which stays the respondent-facing question card.

## 0.48.0

### Minor Changes

- [#188](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/188) [`dfd036f`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/dfd036fe6210b10e80eb7956a620c9793e06b273) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - New `ChatMarkdown` renders an assistant reply written in markdown (one semibold heading size, bullets, numbered steps, bold, inline code, links in a new tab; raw HTML and images never render). New `AddBelowButton` is an "add below" button centred in the gap under a card, shown while the card's `group/editor` wrapper is hovered or focused. Both come with stories and tests; `react-markdown` is a new dependency of `@discuss-ds/ui`.

## 0.47.1

### Patch Changes

- [#186](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/186) [`d6add6d`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/d6add6d9c52d9454e1da8157a6d551041a342207) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `DropdownMenuItem`: when an item has a description, its icon lines up with the label instead of the middle of the label and description. Items without a description are unchanged.

## 0.47.0

### Minor Changes

- [#183](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/183) [`c9988af`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/c9988afa1aeb0964604115d6eece4e685acccc7d) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `Tag` has a new `secondary` variant in the oat (secondary) colours, with a 5% dark border: a neutral state that is neither good nor bad, such as Draft beside a `success` Ready. Existing variants are unchanged.

## 0.46.1

### Patch Changes

- [#181](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/181) [`62473fb`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/62473fbf16e2af6e40bb374a021cb37b41987432) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `QuestionHeader` / `QuestionEditorCard`: the header actions stay visible while a toggle among them is on (such as an Ask AI toggle), instead of hiding with the rest when the card is not hovered.

## 0.46.0

### Minor Changes

- [#178](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/178) [`27f1de6`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/27f1de6c2e4336c16f571e9465a2cf279dd024d2) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `InlineEdit` takes an optional `labelledLines` prop (multiline only): a value written as labelled lines ("Goal: …", "Tone: …") reads as a bulleted list with each label in bold. Marks keep their underline, hover highlight and card inside the list; editing stays the plain text, and text that isn't labelled lines reads as before. Nothing changes for fields that don't set it.

### Patch Changes

- [#180](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/180) [`ad51cb7`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/ad51cb76f885e48ef452fdb514f7e3683863c744) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `SelectionComment`: the popover around the comment field is fully rounded (a pill), matching the field inside it, instead of 16px corners.

## 0.45.3

### Patch Changes

- [#175](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/175) [`6ef5bd5`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/6ef5bd5a02a9bf680c59449336ccc71b0f31ec05) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Storybook interaction and accessibility tests now run in CI and fail a PR on a new accessibility violation. Stories with violations that already existed are marked as known issues (no change to any component).

## 0.45.2

### Patch Changes

- [#176](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/176) [`3a867e9`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/3a867e96b65c0eeb54ba17777fb16632dfe72a24) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - InlineEdit: `multiline` text now uses the body text style (`text-body-base`: 16px, 28px line height) while showing and while editing, instead of the input value style (20px line height), so longer text reads with more room. Single-line InlineEdit keeps `text-ui-input-value`, and a `textClassName` with a text style (such as `text-heading-h4` on question text) still wins.

- [#173](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/173) [`1143d64`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/1143d64978edf23b8c4ad493b9cda6ee9ea8c2c0) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Storybook restructure: the sidebar is now Introduction / Foundations / Components / Patterns. New Introduction and Foundations pages (color, typography, spacing, radius & elevation, motion, icons) read from the tokens. Titles use the exported component name without aliases, and Button, Table, Tab Navigation and Project Sidebar are each one page (their Figma sub-frames and parts are stories there). Story IDs change. No component API changes.

## 0.45.1

### Patch Changes

- [#171](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/171) [`e671f81`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/e671f818a4488cd393858437953fb96d3219a74d) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Storybook cleanup: remove the 36 placeholder-only stories (and the shared `Placeholder` and the empty `Files & Documents` / `Layout & Structure` sections), and collapse one-story-per-arg variants into a single `Variants` / `States` grid story per component using a new story-only `VariantGrid` helper. No component API changes.

## 0.45.0

### Minor Changes

- [#169](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/169) [`d021a68`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/d021a6824083881b83dff16f6da9952f589b4063) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Three additions, nothing changed for existing callers:
  
  - **`DiffText`** (new): a proposed change to a text, read in place. `mode="words"` (default) strikes removed words in the destructive foreground and shows added words in the success foreground; `mode="whole"` strikes the old text and shows the new one after it, in the `accent` or `success` tone.
  - **`ChatInput`**: optional `onAttach` shows an attach button (paperclip + visible word, as tall and round as Send) at the left of the actions row; `attachLabel` sets its text (default "Attach") and `attachAriaLabel` a fuller accessible name.
  - **`InlineNumberEdit`** (new): a number edited in place, with `InlineEdit`'s read state showing the value and a short unit (`readUnit`), opening a `NumberInput` stepper. `size="sm"` is 24px tall in the caption style to sit beside a tag; `icon` adds a leading icon.

## 0.44.0

### Minor Changes

- [#167](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/167) [`292d2b5`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/292d2b5e7cf7b5625429fbab9f65719d64ba0f26) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `SelectionComment` gets an optional `requireComment` prop: Send stays disabled, outlined like `ChatInput`'s send, until a comment is typed, and `onSubmit` receives the trimmed comment. Without it nothing changes: an empty comment can still be sent.

## 0.43.1

### Patch Changes

- [#165](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/165) [`12d48dc`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/12d48dce84bee02ffe7dcd56f07c24788457ff72) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `QuoteChip` now sits on the page background colour (`bg-background`) instead of the secondary purple, so a quote above the `ChatInput` text reads as neutral context rather than a highlighted element.

## 0.43.0

### Minor Changes

- [#159](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/159) [`1be363b`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/1be363bfae8438fce3189762b175ac50c7a9b2c7) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - New `QuoteChip`: a quoted reference (reply arrow, the quoted item or selected text cut with an ellipsis, an optional "With reply" tag via `hasComment`, and a remove button via `onRemove`). `ChatInput` gets a `quotes` slot that stacks them above the attachments and text; quotes count as something to send.
  
  New `SelectionComment`: a popover with a one-line "Add a comment" field and a send button, anchored to a trigger element (`children`) or a rectangle such as a text selection (`anchorRect`). `onSubmit(comment)` fires with an empty or filled comment and closes it; Escape or a click outside closes it.
  
  `ChatInput`: an empty `attachments` array no longer counts as something to send.

## 0.42.1

### Patch Changes

- [#157](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/157) [`c2bf901`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/c2bf9012c45f1ef264338c34a14d3c0796d247d5) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - An unselected tab in the default (filter) `TabNavigation` turns its text accent-foreground on hover (was the lighter accent).

## 0.42.0

### Minor Changes

- [#156](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/156) [`c2b4b3e`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/c2b4b3e8f86c7b6e8b1f7f8d07fe09447d39ff15) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `MediaInfo` gets `compact` (16px padding all round instead of 16px by 24px) and `VideoPlayer` passes it through as `compactInfo`, for players in small cards. Defaults are unchanged.

- [#154](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/154) [`6a3c7f1`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/6a3c7f1c701f995bf2fba5376e3690971e2be375) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `VideoPlayer` gets `aspect="video"`: the preview area is 16:9 (Full HD proportions) at the player's width instead of a fixed 242px. The default (`fixed`) is unchanged.

## 0.41.0

### Minor Changes

- [#151](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/151) [`af23d1f`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/af23d1fd8458bf772ea66c11e064de449f0e81d4) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - New `Avatar` (a 40px rounded square on orchid-200 with the person's photo, or their initials when there is none or it fails to load) and `OrgMonogram` (the organization's initial on a 40px coral square, e.g. in a primary `NavRail`'s header).

- [#151](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/151) [`0b5bbdd`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/0b5bbddd19f6bc407c10d9ce93a3d232fbdfe671) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `NavRail` gets `hierarchy="primary"` for the organization's rail (Figma "Application navigation"): 72px wide, 40px squares with 24px icons, the selected square filled with primary and its caption in primary. New optional `header` (a 64px band with a border under it). The default secondary rail is unchanged.

- [#151](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/151) [`b3aba2f`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/b3aba2fefc6fea8f4cf8ab2a1685a32329321e7a) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - New `ProjectSidebar` and `SidebarNavItem` (Figma "Project navigation"): a 240px project navigation with the project's name and an optional `action` (e.g. a collapse button) in its header, an optional section `label` above the items, and 32px rows with an icon, a label, an optional caret for a group (`expandable`, `expanded`) and a filled `selected` state.

- [#151](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/151) [`af23d1f`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/af23d1fd8458bf772ea66c11e064de449f0e81d4) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `VideoPlayer` gets `controls="hover"`: the control bar shows only while the pointer is over the video or one of its controls has keyboard focus. The default (`always`) is unchanged.

- [#151](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/151) [`787fe64`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/787fe64014a8d45ae18e91398efa6307b9bcd5e3) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `VideoPlayer` gets `moreIn="info"` (the "more" button as a small ghost button at the right of the name instead of in the control bar) and `badge` (laid over the video's top-left corner, e.g. a sentiment `Tag`). `MediaInfo` gets an `actions` slot. Defaults are unchanged.

### Patch Changes

- [#153](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/153) [`70f9280`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/70f92808ad95f1b2af3ebda4953b2162d8af86b4) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `MediaInfo` (and so `VideoPlayer moreIn="info"`) puts its `actions` on the name's line, so the name and its buttons line up and the details run underneath.

## 0.40.1

### Patch Changes

- [#149](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/149) [`fd68778`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/fd68778bdb4437b925ea1a03c7155f8ff6e866a3) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `NavRailItem` hover now matches Figma: the icon square fills with `accent-soft` and the icon and caption turn `accent-soft-foreground`, on selected and unselected items alike (it was a grey `secondary` square with a darker caption).

## 0.40.0

### Minor Changes

- [#147](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/147) [`02ca762`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/02ca762059f00998b099c0b4429bd51aa1d85f16) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Add `NavRail` and `NavRailItem`: a 64px vertical rail (Figma "Design rail") whose items are an icon on a 36px square with a caption under it. The selected item (`selected`, read as `aria-current="page"`) gets a filled square and a darker caption. An optional `footer` sits at the bottom. Nothing existing changes.

## 0.39.1

### Patch Changes

- [#145](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/145) [`0c94b7e`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/0c94b7e4076177e42ef6c636c1287a0a5bf7f338) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Checked Checkbox and Radio now use the accent foreground colour (the same purple as the other accent icons and text) for their border and fill, instead of the lighter `ring` colour. Nothing else about them changes.

## 0.39.0

### Minor Changes

- [#143](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/143) [`338a447`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/338a4477fb9a216c228c493bc3c2814c64038bc1) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - InlineEdit takes an optional `editing` prop that opens the field from outside when it turns true (for example when the row or card it belongs to is selected), focused without scrolling the page. QuestionEditorCard and QuestionHeader pass it through as `titleEditing`, so selecting a question can put its text in edit mode. Existing callers are unchanged.

## 0.38.0

### Minor Changes

- [#141](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/141) [`7ed1741`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/7ed1741184eeac5f4b342218aad8538fce2e8c9c) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - New `QuestionNumberTag`: the "Question N" tag that `QuestionHeader` and `QuestionEditorCard` draw in editor mode, exported on its own so a list that is not an editor (a study plan, a summary) can number its questions the same way. Props: `number`, `active`, `questionType`, `showDragHandle` (default true) and `dragHandleProps`. `QuestionHeader` now uses it; its tag looks and behaves exactly as before.

## 0.37.0

### Minor Changes

- [#139](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/139) [`bd9e9a4`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/bd9e9a43068023631670c7ebf0cfe8dbeaf7f6d0) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - New `Stepper`, `Step` and `StepPath` (Figma: Stepper). `Stepper` shows the steps of a flow joined by paths from `steps` and the 0-based `current` step: earlier steps are completed (a check), the current one is selected (a filled radio and a bolder label) and later ones not completed; a step with `error` shows a warning, and a path between two completed steps is green. `orientation="vertical"` puts each label before its indicator. It renders an ordered list with `aria-current="step"` and reads each step's status after its label. Nothing changes for existing components.

## 0.36.0

### Minor Changes

- [#137](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/137) [`1c4573c`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/1c4573cab4cb9a4c6dc8a37993e92fa84f6a2634) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - New overlay token `overlay-destructive-20` (`--sys-color-overlay-destructive-20`, Tailwind `from-overlay-destructive-20`): the coral of the destructive text at 20% opacity. Use it only for the hover of a component that has the `destructive-soft` background (for example a clickable red badge). Nothing existing changes.

### Patch Changes

- Updated dependencies [[`1c4573c`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/1c4573cab4cb9a4c6dc8a37993e92fa84f6a2634)]:
  - @discuss-ds/tokens@0.4.0

## 0.35.0

### Minor Changes

- [#135](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/135) [`7c03cee`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/7c03ceec8cfd6c3ce6c8677499c254071184a559) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `QuestionNavItem`: the `error` state now shows the exclamation circle (it was the triangle), and a new optional `warning` prop shows the exclamation triangle in the warning colour, with a soft warning hover fill and, when selected or focused, a border in the same colour as the icon. `error` wins when both are set. Nothing changes for rows that set neither.

## 0.34.0

### Minor Changes

- [#134](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/134) [`81d991e`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/81d991e06172535f2c85d15bad93147e76203c67) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - A character count now shows only when it is an error. `InlineEdit` (`showLimits`), `QuestionOptionEditor` (`minLength` / `maxLength`), `QuestionHeader` and `QuestionEditorCard` (the title's "n/2000 characters"), and `StimulusCard` (the caption's) show the allowed length and the count only while the text is shorter than the minimum or longer than the maximum, or after a save was refused; within the limits they show nothing. The props are unchanged, but a screen that relied on the always-on count now sees it only out of range.

- [#132](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/132) [`c9a0371`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/c9a0371a0d3aee6bbe2cd63dd46ffe85996d8ca5) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - New `DataTable` in Data Display: pass `columns` and `data` and get a `Table` with sorting, a select-all checkbox column, pagination, a column-visibility menu, loading and empty states. It is built on TanStack Table (`@tanstack/react-table`), and any of its state can be controlled from outside. Optional features, each switched on by a prop: column pinning, sizing, resizing and ordering, column and global filtering with counts, grouping with aggregation and a footer, expandable rows and detail panels, row pinning, cell selection and spanning, grouped headers, inline editing, server-side data, virtualized rows (`@tanstack/react-virtual`), infinite scrolling and a compact density. `Table` gains a `TableFooter`, a `containerRef` and a `resizer` slot on `TableHead`.

## 0.33.0

### Minor Changes

- [#121](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/121) [`45858be`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/45858beb03a60f335a8a110ebc099bee02053e62) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `InlineEdit` marks (and the marks in `QuestionOptionEditor` and the question header) take two new optional properties. `tone: 'warning'` underlines the words in the warning colour instead of the destructive one, for a recommendation rather than a mistake. `message` adds a short rationale to the mark's card, above the suggestions. Without them nothing changes: a mark is still a destructive underline with a card that has the marked text, its corrections and Dismiss.

### Patch Changes

- [#129](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/129) [`db76aa7`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/db76aa7b7887312494fa3f8239a3a5d344dddb28) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - While a field with marks is edited, a `warning` mark keeps its highlight behind the words (as well as its underline), and the browser's text selection shows over it. The highlight layer now sits behind the field, which is transparent for the time it is edited.

- [#131](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/131) [`f5a6599`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/f5a6599e02acf524f01ddda4ccaf739b456e7879) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - While a field with marks is edited, the highlight and underline of a mark now have the same geometry as when it is not edited: the first line reaches the top of the field and the last line's underline lands on the field's own bottom border (covering it). The highlight is drawn behind the field (the text selection still shows over it) and the underline in a layer over the field. Before, while editing they stopped about 4px short of the field's top and bottom edges.

- [#127](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/127) [`a168e3f`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/a168e3f07c3dbe78561b056dbc06135938e43f97) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - In the card of a `warning` mark in `InlineEdit` (and the other text fields that mark words), the struck-through words use the destructive foreground color, as in the card of any other mark, and the `message` comes after the correction and before the buttons.

- [#125](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/125) [`31992d1`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/31992d1bb4cfd93817c9d2f1cf3423e27e6f9da2) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - A `warning` mark in `InlineEdit` (and the other text fields that mark words) is highlighted in dandelion 100 behind the words, and its card is the regular card (the same background and border as any mark's card) with Dismiss and Apply together at the right. A default (destructive) mark is unchanged.

- [#123](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/123) [`73f0a37`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/73f0a37a8794839e070ffc8ac456e42a7e003a25) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - The card of a `warning` mark in `InlineEdit` (and the other text fields that mark words) has the background and border of the warning inline message, and its Dismiss and Apply buttons sit together at the right. The card of a default (destructive) mark is unchanged.

- [#124](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/124) [`b2b0c71`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/b2b0c7101a279cb5477546125aa8338c2f5e3345) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - A `warning` mark in `InlineEdit` (and the other text fields that mark words) has the warning soft background behind the words as well as the warning underline. A default (destructive) mark is unchanged.

- [#130](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/130) [`5ea9e71`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/5ea9e71957b5106e7cafb168a45215b0818a68e2) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - The highlight and underline of a mark are now drawn per line of the marked words instead of with one padding for the whole word. On a title that wraps, the first line reaches the top of the field and the last line's underline lands exactly on the field's own bottom border (covering it), as a single-line word already did; before, the last line stopped a few pixels short. Visually unchanged for a word on one line. The marked word keeps its place in the text and its click; `data-tone` on it tells the tone of the mark.

- [#128](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/128) [`755b6d4`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/755b6d4462b14068480ad3ebf11e914c0f05b41f) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - The underlines of `marks` (in `InlineEdit`, the question header and `QuestionOptionEditor`) now stay while the field is being edited, as plain lines that take no click. They move with the text typed before them and go away when the words they mark are changed. Before, they disappeared as soon as the field was opened.

- [#126](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/126) [`6127b20`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/6127b2066d9f15fb311bbb90d0e65c2f26cfb977) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - New color token `--sys-color-warning-background-highlight` (Tailwind: `bg-warning-background-highlight`): the highlight behind words that carry a warning. It is dandelion 100 in light mode and dandelion 800 in dark mode. A `warning` mark in `InlineEdit` (and the other text fields that mark words) uses it instead of a fixed dandelion shade, so the highlight follows the theme.
- Updated dependencies [[`6127b20`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/6127b2066d9f15fb311bbb90d0e65c2f26cfb977)]:
  - @discuss-ds/tokens@0.3.0

## 0.32.0

### Minor Changes

- [#119](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/119) [`15ebfed`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/15ebfed6c3ae07ffc4dd35477b21db154178b082) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `StatCard` takes an optional `caption`: small muted text under the value that says what it refers to or breaks it down, such as "11 open-ended · 5 closed-ended". Without it the card is unchanged.

- [#120](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/120) [`019b943`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/019b94332ddcb818d0116aa87ce6d060991a2fdc) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `ToastInline` takes an optional `actionsPlacement`: `"end"` (default, unchanged) keeps the actions after the message on the same line, `"bottom"` puts them under the message, for messages long enough to wrap.

- [#116](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/116) [`d197db4`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/d197db4524765401c77d60f54d20da020dcc8678) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Question types now include `upload-video`, `upload-photo` and `upload-document`, each with its own icon (a video, an image, a document file) in `QuestionTypeIcon`, `QuestionNavItem` and `QuestionEditorCard`/`QuestionHeader` (the `questionType` prop). The generic `upload` type and its icon are unchanged, so nothing existing needs to change.

### Patch Changes

- [#118](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/118) [`9aacac2`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/9aacac2c16147e393c89cc7c4ea696dc092b2c40) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - The `upload-video` question type now uses the video camera icon (Phosphor `VideoCamera`, the same glyph as `screen-recording`) and `upload-document` the file-with-text icon (Phosphor `FileText`), in `QuestionTypeIcon`, `QuestionNavItem` and `QuestionEditorCard`/`QuestionHeader`. `upload-photo` keeps the image icon.

## 0.31.0

### Minor Changes

- [#113](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/113) [`855ba30`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/855ba302c93837bb9f729222c3758260a8f60441) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `QuestionHeader` and `QuestionEditorCard` take an optional `questionType`: the "Question N" tag then shows that question type's icon (16px) in its default and selected states. On hover or focus the drag grip replaces it, and a tag that can't be dragged (`showDragHandle={false}`) keeps the icon. Without `questionType` nothing changes.
  
  With a type icon the tag keeps the same width on hover: the grip replaces the icon in place instead of the tag trimming its left padding.
  
  `InlineEdit`, `QuestionHeader` (`titleMarks`) and `QuestionEditorCard` (`titleMarks`) also take optional ranges (`marks`) of the saved text to underline in the destructive colour, for example misspelled words found by a spell checker. Read mode only; without them nothing changes.
  
  `QuestionOptionEditor` takes the same `marks`, `onMarkApply` and `onMarkDismiss`: an answer option's label shows its marked words underlined (with the same card) while it is not being edited. Without them nothing changes.
  
  Smaller behaviour changes in the same release: a click inside a `QuestionEditorCard` but outside its text field (its padding, labels, empty space) no longer ends a title edit in progress, and the title field's line while it is being edited uses the same muted accent as the selected state, so there is no colour change between the two. A mark's card opens only when its own word is clicked: the mark that replaces a just-fixed one no longer opens by itself.

### Patch Changes

- [#112](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/112) [`a802249`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/a802249d19e520bd8dd1cc86fdeb8ab1c80d4db6) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Fix the InlineEdit "Controlled" story calling a hook outside a component, so `pnpm lint` passes. Docs-only; no component change.

## 0.30.1

### Patch Changes

- [#109](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/109) [`09b0261`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/09b026152cd200df34744f7bd964352c17aa5d54) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `QuestionEditorCard` / `QuestionHeader`: `titleRecommendedMax` now switches a long title to the 16px body style on its own; `titleRecommendedNote` is optional and only adds the text under it.

## 0.30.0

### Minor Changes

- [#107](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/107) [`43f364a`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/43f364a042167fd14b8cd4748e15829f81a90be8) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `QuestionEditorCard` and `QuestionHeader` take `titleRecommendedMax` and `titleRecommendedNote`: a title longer than that many characters (counted live while typing) switches from the heading style to the regular 16px body style and shows the note under it. Opt-in; without the props nothing changes.

## 0.29.1

### Patch Changes

- [#104](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/104) [`1918d72`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/1918d72cab1c11e67c889abd7158e3b07aabe365) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `QuestionOptionEditor`: the helper line shown while a guarded option is edited lines up with the option text instead of the drag grip.

- [#106](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/106) [`3b04f34`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/3b04f34cedb63b5ae41edefedb0ed13de28fc3b8) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `QuestionOptionEditor`: the grip, indicator or number stays vertically centred with the option text in the default state.

## 0.29.0

### Minor Changes

- [#102](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/102) [`036f9fc`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/036f9fc0c1ed044ee9a1706f5869fb27bd2e3705) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Guardrails for question and option text. `QuestionEditorCard` and `QuestionHeader` take `titleMinLength` (with `maxLength`): while the title is edited a line shows "N characters required" with the live count out of the maximum, a title that is too short is not saved, and the always-on counter gives way to that line. `QuestionOptionEditor` takes `minLength` and `maxLength` with the same behaviour (draft, helper line inside the option's box while editing, refusal, Escape to revert). The same line now reads "N characters required" in `InlineEdit`'s `showLimits` (it used to read "MIN–MAX characters"). `InlineEdit`, `QuestionHeader` (`titlePlaceholderTone`), `QuestionEditorCard` and `QuestionOptionEditor` (`placeholderTone`) can show their placeholder in the regular text colour. Apart from that wording, everything is opt-in: without the new props nothing changes.

## 0.28.0

### Minor Changes

- [#100](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/100) [`0fc18de`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/0fc18ded23abc77fedb0af83fe7a23fe55816e22) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `QuestionEditorCard` and `QuestionHeader` take an optional `titlePlaceholder` (default unchanged: "Click to write the question text"), and `QuestionOptionEditor` takes an optional `placeholder` for its empty option text.

## 0.27.0

### Minor Changes

- [#98](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/98) [`9c29e17`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/9c29e17ecae358617451931fd003d6406c894c74) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `QuestionOptionEditor` takes optional `removeDisabled` and `addDisabled` props that disable its trash and add (+) buttons, for example at a question's minimum or maximum number of options. Without them nothing changes.

## 0.26.0

### Minor Changes

- [#96](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/96) [`b7cb516`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/b7cb516418206054de5f26c4c10d2fb3e7e9edb5) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `ToastInline` takes an optional `actions` slot (for example a ghost "Dismiss" and an outline "Fix" `Button size="sm"`) shown after the message, and a new quiet `variant="neutral"` (secondary background, standard border) for suggestions. Existing variants and the `onClose` button are unchanged.

## 0.25.0

### Minor Changes

- [#94](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/94) [`bc9d1fb`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/bc9d1fbe954c7bfbb419b46317f800ffcb1b8d13) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `TabNavigation` / `TabItem`: in the `filter` and `toggle` variants the selected tab's background is now a single indicator that slides to the newly selected tab (200ms; it jumps with reduced motion), instead of each tab painting its own. The tabs themselves keep their size, hover and disabled looks; the `underline` variant is unchanged. A tab that overrides its own background with a class still does.

## 0.24.1

### Patch Changes

- [#92](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/92) [`6477868`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/6477868c4a29e522791868b1a91f637be6c6306e) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `InlineEdit`: the read text now shows the text cursor on hover (it showed the default arrow), as editable text should. A disabled field keeps the not-allowed cursor.

## 0.24.0

### Minor Changes

- [#90](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/90) [`e939c7a`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/e939c7a960bbb9a18ef12cf1775004b63ccdc533) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `StatCard`: new `success` (green) and `destructive` (red) variants next to `warning`, for stats that report a good or bad state, such as an issue count. Existing variants are unchanged.

## 0.23.0

### Minor Changes

- [#88](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/88) [`cfc8630`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/cfc86301c4dec947b5201d340e681292a4155dac) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `QuestionNavItem` and `QuestionEditorCard`: new optional `hovered` prop that shows the hover look without the pointer (the nav row's soft fill and drag grip; the card's lift, revealed actions and grip), for mirroring a hover that happens elsewhere, such as over the same question's row or card. Off by default; nothing changes unless it is set.

## 0.22.0

### Minor Changes

- [#86](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/86) [`33207c1`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/33207c1d978d213ad8c430ecc70be4583996df24) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `InlineEdit`: new optional `submitOnEnter` prop for `multiline` fields. Enter saves the edit (a refused edit stays open and focused with its message) and Shift+Enter inserts a line break; Cmd/Ctrl+Enter keeps saving. Off by default, so multiline fields behave as before unless it is set.

## 0.21.0

### Minor Changes

- [#84](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/84) [`da5c71d`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/da5c71d53726b8ba0f5836fadc8bb4f77dd18b47) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `InlineEdit`: new optional `showLimits` prop. While editing it shows the allowed length under the field (for example "150–500 characters", from `minLength` and `maxLength`) with a live character counter. After a refused save that same line turns into the error state (error colour and icon). Off by default, so nothing changes unless it is set.

## 0.20.0

### Minor Changes

- [#82](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/82) [`3a419e5`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/3a419e592a9831322bd08df205a9edb01156d61c) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `InlineEdit`: new optional `minLength` and `validate` props. An edit that is too short, or that `validate` rejects (by returning a message), is not saved on Enter or blur: the field stays open with an error border and message, `onValueChange` is not called, and the message follows what is typed. Escape still reverts. Without the props nothing changes.

## 0.19.1

### Patch Changes

- [#80](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/80) [`d84a221`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/d84a221292b9b197c2eaf8d3ee671ed1896866f8) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `ChatInput`: the send button is now round (it was a rounded square), matching the Figma chat input.

## 0.19.0

### Minor Changes

- [#78](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/78) [`0357b54`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/0357b54c812a044c0b7ad6f6aafa53ff4fdf7922) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - New `input-muted` colour token (`--sys-color-input-muted`, Tailwind `border-input-muted`): `plum-muted-300` in light mode and `plum-muted-500` in dark mode. It is now the border of every input field: input, textarea, select, date and time pickers, search, inline edit, the option editor row and the outline button's hover and disabled border. The `input` token (Figma `foreground-input`) stays `plum-muted-500` in light mode and is now `plum-muted-600` in dark mode, and is only used by checkbox and radio controls. Input field borders are visibly lighter than before; the `input` token keeps its name and its light value, so checkbox and radio are unchanged in light mode.

### Patch Changes

- Updated dependencies [[`0357b54`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/0357b54c812a044c0b7ad6f6aafa53ff4fdf7922)]:
  - @discuss-ds/tokens@0.2.0

## 0.18.1

### Patch Changes

- [#76](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/76) [`3e6596f`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/3e6596fecafadb0ca314c6a3e2ea51a146f0c5c1) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - StatCard `subtle` variant: the tint is now the secondary background colour (it was the page background, which is too faint on a white panel).

## 0.18.0

### Minor Changes

- [#74](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/74) [`ec31a44`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/ec31a44c4d73c781817c9481837ebed319f07de3) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - TabNavigation and TabItem: new `underline` variant for a page-level tab bar (the active tab is semibold with a 2px accent underline). StatCard: new `subtle` variant, a tinted card with no border for stats on a white panel. Nothing changes for existing callers.

## 0.17.0

### Minor Changes

- [#72](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/72) [`8956850`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/89568503fd76b323d9af660ed59ad1b41f9b3fd1) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - QuestionHeader, QuestionEditorCard and QuestionNavItem: new optional `showDragHandle` prop (default true). Set it to false when the question or row can't be moved, so the grip icon is not shown on hover and the tag or row doesn't shift to make room for it. Nothing changes for existing callers.

## 0.16.0

### Minor Changes

- [#70](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/70) [`d0d0a23`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/d0d0a23de66894ce7d569f13c5129faad72e83d9) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - QuestionOptionEditor: new optional `locked` prop keeps the label editable but removes the drag grip and the remove and add buttons, for editing a translation of options that are shared with the original. Nothing changes for existing callers.

## 0.15.0

### Minor Changes

- [#68](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/68) [`0c09dcf`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/0c09dcf4cf733c71cefabd61a37e704fb59599b8) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - QuestionOptionEditor: new optional `dragHandleProps` makes the row's grip a drag handle for reordering options (grab cursor, focusable, labelled "Reorder option N"), and a new optional `lifted` prop gives the copy that follows the pointer its lifted look (shadow, grip showing). Nothing changes for existing callers: without the props the grip stays decorative.

## 0.14.1

### Patch Changes

- [#66](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/66) [`ababa73`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/ababa73f18dd671ed95f2f93f7e53e4354310ded) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - AIMiniAvatar: the busy animation now draws the mark along its own curve (from its first end through its loops to the last), holds, then clears the same way, instead of wiping it in from the left. Nothing changes for callers; reduced-motion users still see the still mark.

## 0.14.0

### Minor Changes

- [#64](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/64) [`9232bf1`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/9232bf131ac2792412d943307d75a52a892d67b1) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - AIMiniAvatar: while the AI is busy (thinking, executing, working) the orchid mark now draws itself on from left to right, holds, clears and repeats, instead of pulsing. Nothing changes for callers; users who prefer reduced motion still see the static mark. Adds the `animate-ai-draw-on` utility.

## 0.13.0

### Minor Changes

- [#62](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/62) [`19d61b8`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/19d61b844cb1e3d8fb7c8e4c9ffebad3ad6fb823) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `QuestionEditorCard` and `QuestionHeader` (editor mode): new optional `meta` prop shows content right beside the "Question N" tag, for example the time allowed for the question. No change unless `meta` is passed.

## 0.12.0

### Minor Changes

- [#60](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/60) [`503586f`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/503586f5c36ed1379939234e45a83ea4c4b5409a) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `QuestionEditorCard`: new optional `error` prop shows a short inline message at the bottom of the card (warning icon, destructive foreground). `QuestionNavItem`'s error warning icon now uses the destructive foreground token (same colour, correct token).

## 0.11.0

### Minor Changes

- [#58](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/58) [`d73d2ac`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/d73d2ac0ef56d834871562c243edcf420ceef57a) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `ActivityStructure`: the title now uses the section text style (`text-body-section`, semibold 16px) in the default foreground colour (`text-surface-foreground`) instead of the purple h3 heading style, and a new optional `action` prop shows a control (e.g. a Settings button) at the right of the title. Without `action` the layout is unchanged apart from the title text style.

## 0.10.1

### Patch Changes

- [#55](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/55) [`0e11633`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/0e116337894118c90dfe7924e72c7feee31fca69) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - The `screen-recording` question type now uses a duotone camera icon instead of the monitor-play glyph.

- [#57](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/57) [`610bc88`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/610bc888388654b2a5337d50072a08782b0680c2) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - The `screen-recording` question type now uses a duotone video camera icon.

## 0.10.0

### Minor Changes

- [#53](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/53) [`45ffca4`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/45ffca41d4dc75a71b27c37548f7207ba8543774) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Add the `screen-recording` question type: `QuestionType` now includes `'screen-recording'`, and `QuestionTypeIcon` / `QuestionNavItem` render a monitor-play glyph for it. Additive; existing types are unchanged.

## 0.9.2

### Patch Changes

- [#51](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/51) [`6f9df5b`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/6f9df5bcb1f8e84d1b76efcc416744889928d86b) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `StimulusCard`: the minimum height is now 98px (was 86px) and the thumbnail is at least 92px, per the updated Figma. A one-line caption with the character counter showing is exactly that tall, so the card no longer changes height between its default and selected states.

## 0.9.1

### Patch Changes

- [#49](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/49) [`1931730`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/19317303f60cfe751925bdb7e84747f8a68b78b3) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `ImagePreview`: with an image, the preview area now hugs it (full width, the image's own height, at most 336px) instead of a fixed 336px area with bars above and below. The empty placeholder keeps the fixed height.

## 0.9.0

### Minor Changes

- [#47](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/47) [`d3b3a44`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/d3b3a442602a7c398972449ebb23db7229b92573) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `StimulusCard`: follows the updated Figma for responsiveness. The card has a minimum height of 86px, the thumbnail is square and as tall as the text beside it (so it grows when the caption wraps onto more lines, from 80px up to 240px), and the text column is centred with 8px of vertical padding. New `maxLength` and `showCounter` props add the same live "n/2000 characters" counter the question text has, under an editable caption. A one-line caption looks the same as before. The thumbnail is sized from the measured text height because that is circular in plain CSS.

## 0.8.2

### Patch Changes

- [#45](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/45) [`9813016`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/98130163e4f7c0ea7ebd54a253a2bff60f975126) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `StimulusCard`: with an editable caption the card is no longer about 10px taller than its content. The caption editor's own top and bottom padding is cancelled, so the card is as tall as the label plus the caption lines (never shorter than the 80px thumbnail).

## 0.8.1

### Patch Changes

- [#43](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/43) [`1f674dd`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/1f674ddc5f1d5d9cbcadb7bca561cb480cea74bf) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `StimulusCard`: the editable caption now fills the width of the card, so its hover and focus underline spans the full line instead of only the text.

## 0.8.0

### Minor Changes

- [#41](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/41) [`b4d5774`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/b4d5774ec8d2a3acae16dd10ee977d204f11e3e7) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - New `StimulusCard` (Question Types): the image or video attached to a question, as it appears in the question card. An 80px thumbnail (image, custom icon, or a neutral placeholder), the "AI Moderator" label over a caption (what the moderator says about the stimulus), and a trash button. `onCaptionChange` makes the caption editable in place; `status="error"`, or a thumbnail that fails to load, shows the broken-image state. Additive; nothing existing changes.

## 0.7.1

### Patch Changes

- [#39](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/39) [`2bc5789`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/2bc5789c1a0b9d55686664ac93cc9a313fc5f6fb) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `FileUploadItem`: the "Complete" / "Error" status tag now sits to the right of the file size on the second line instead of beside the file name, so a long name can use the full first line. No API change.

## 0.7.0

### Minor Changes

- [#37](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/37) [`2eae2f2`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/2eae2f2ec0cfe3d2a3ea9a8e6256158b69a0b9dd) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `QuestionOptionEditor`: new `kind="rank"` (with a `rank` position prop) for ranking questions. The row keeps its drag handle and round position number at rest and, like the radio and checkbox kinds, becomes the editor on hover or keyboard focus (shadow lifts, remove and add buttons appear). Existing kinds and the always-on editor row are unchanged.

## 0.6.3

### Patch Changes

- [#35](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/35) [`323ace1`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/323ace193c8a545fb6b659ed7cd524bc953f2215) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `QuestionEditorCard`: hovering anywhere on the card now gives the "Question N" tag its hover look (grip icon shown, tighter left padding), not only when the tag itself is hovered. `QuestionHeader` used on its own is unchanged.

## 0.6.2

### Patch Changes

- [#33](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/33) [`3c155e2`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/3c155e273ff0f7b46e99a682b0ea70a0cd03a3d8) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `QuestionEditorCard`: the header actions (duplicate, delete, preview) now appear when you hover or focus anywhere on the card, not only when the header row is hovered. `QuestionHeader` used on its own is unchanged.

## 0.6.1

### Patch Changes

- [#31](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/31) [`4dc82b8`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/4dc82b890fb61f151efbb191793b733f45554913) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `QuestionEditorCard`: the footer "Add choice" action is now an outline button with a plus icon and the visible label "Add choice" (it was an icon-only ghost button). Its accessible name and `onAdd` behaviour are unchanged; the paste button is untouched.

## 0.6.0

### Minor Changes

- [#29](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/29) [`1dd39c5`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/1dd39c577a5fa4b96effedd38f1eb5003529c544) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `ActivityStructure` can now be a single-purpose widget: it renders `children` under its title, stats and sections, and no longer renders an empty stats grid when `stats` is empty. `<ActivityStructure title="Research Goal" stats={[]}>…</ActivityStructure>` has the same card, title style and colour as the full Activity Summary. Existing usage is unchanged.

## 0.5.0

### Minor Changes

- [#27](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/27) [`1a4ff8c`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/1a4ff8c0c8b485a7edaf27bd0d327a9005f902e7) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `QuestionHeader` and `QuestionEditorCard` get an optional `dragHandleProps` that turns the "Question N" tag into a drag handle. It is spread onto the tag, so it accepts what a drag-and-drop library provides (`ref`, `role`, `tabIndex`, pointer and keyboard listeners, aria attributes). With it the tag shows a grab cursor, is keyboard focusable, shows the grip icon on focus and is labelled "Reorder question N". Without it nothing changes.
  
  `ActivityStructure`: the card corner radius is now 16px (was 24px) to match the question cards, and the title uses the primary foreground colour.

## 0.4.2

### Patch Changes

- [#25](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/25) [`457bb65`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/457bb65f54ca262e0338b0b271b5535926bb7b66) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `ActivityStructure`: the summary card no longer has a border (it keeps its white surface and rounded corners).

## 0.4.1

### Patch Changes

- [#23](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/23) [`36eb4b6`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/36eb4b6aada7d998f5715cd1b9a79aa873365823) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `QuestionOptionEditor` with `kind`: the row now keeps its normal border at rest (0.4.0 removed it). Hovering or focusing the row still swaps the indicator for the drag handle and reveals the remove and add buttons, and lifts the row with a shadow, but the border colour does not change. The row is the same width in every state.

## 0.4.0

### Minor Changes

- [#21](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/21) [`a7ebe02`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/a7ebe02f16a57fd1e40115e9a949484f23e1103a) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `QuestionOptionEditor` gets an optional `kind` (`radio` | `checkbox`). With it the row is quiet at rest (no border, the radio or checkbox indicator in front of the label) and turns into the editor on hover or keyboard focus: border and shadow, the drag handle replaces the indicator, and the remove and add buttons appear. The buttons keep their space while hidden, so the row is the same width in every state. Without `kind` the row is the same always-on editor as before.

## 0.3.5

### Patch Changes

- [#19](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/19) [`1c64708`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/1c647085c1f97bce822f81975a7e5a100b6250e1) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `QuestionOption` (radio and checkbox answer cards): hovering now changes only the fill and shadow. The border changes only when the option is selected (accent). `RadioGroupItem` is now 16px (was 20px, matching the checkbox) with a proportionally smaller centre dot.
  
  `ActivityStructure`: section text is rendered in a `div` instead of a `p`, so it can hold block-level content such as an `InlineEdit` without invalid HTML nesting.

## 0.3.4

### Patch Changes

- [#17](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/17) [`3b68a03`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/3b68a0345b7b6b8289d62c2a59f2a35a873f46ec) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `QuestionNavItem`: hovering a row that is not selected now only changes its fill; the border keeps the default colour. A selected row keeps its accent border.

## 0.3.3

### Patch Changes

- [#15](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/15) [`c5e67f1`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/c5e67f1f792232783903f2b6b0ba2a79fba1b4a1) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `QuestionNavItem`: the question-type icon is now the muted foreground colour by default and takes the accent foreground colour only when the row is `selected`. The warning icon on `error` is unchanged.

## 0.3.2

### Patch Changes

- [#13](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/13) [`ca22046`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/ca22046f7e2616ef952f1252183bfe25f734ce03) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `InlineEdit` question variant: the bottom border is now 1px on hover and focus. Only a `selected` question gets the bolder 2px accent border. Bottom padding compensates so the text and the card height do not move between states.

## 0.3.1

### Patch Changes

- [#11](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/11) [`515842c`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/515842c8cb05412776f3fe76bc60623230aaec22) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `InlineEdit` question variant: on hover or focus the bottom border now uses the input border colour. Only a `selected` question (and the field while editing) takes the accent foreground colour.

## 0.3.0

### Minor Changes

- [#9](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/9) [`db43142`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/db4314275efe9be5428b446ea3f170b1ab5d3829) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `InlineEdit` gets a second style for question text and clearer rules for long text. A short single-line label keeps the pencil and hugs its text; `multiline` (longer text) now hides the pencil and fills the full width. New `variant="question"`: full width, no pencil, square corners, and a bottom border on hover and focus. New `selected` keeps that bottom border while the owning question is selected. In the question variant Enter saves and Shift+Enter adds a line break. New `onDraftChange` reports the text on every keystroke.
  
  `QuestionHeader` (and so `QuestionEditorCard`) editor mode now edits the title with the question-variant `InlineEdit`: click the title to edit, Enter or blur saves, and the underline stays while the card is `active`. `onTitleChange` now fires when an edit is saved instead of on every keystroke; the character counter still updates live.

## 0.2.0

### Minor Changes

- [#7](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/7) [`d108153`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/d1081532e7a1342d5282bb6c6e0ecc0572a34000) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Rename `RoleTag` to `Badge` (types: `primary`, `secondary`, `question`, `interactable`, plus new `id` and `count` types covering ID Badge and Count Badge). `RoleTag` and `RoleTagProps` are no longer exported — import `Badge` and `BadgeProps` instead.

- [#7](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/7) [`d108153`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/d1081532e7a1342d5282bb6c6e0ecc0572a34000) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Add `InlineEdit`: text that becomes a field on click (Enter/blur saves, Escape cancels), with `multiline`, controlled and uncontrolled modes.

## 0.1.0

### Minor Changes

- [#3](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/3) [`2e17dfe`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/2e17dfe079f427e1360b9dabc8ce1cbf699c7745) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Add the activity builder components from Figma (error rows use a destructive border and soft red hover fill, 14px labels): `QuestionEditorCard` (idle, hover and active authoring card for select one / multiple, ranking, rate and open end, with optional note strip), `QuestionNavItem` (question list row with selected, error and hover-drag states), `StatCard` and `ActivityStructure`. `QuestionHeader` editor mode gains `active` and `showCounter`.

- [#4](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/4) [`32eefca`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/32eefcad344f0880813c88febc7ef1ea693b6de9) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Activity Structure now shows text sections (Research Goal, Target Audience) with removable tags in place of the settings button (`sections`, `onRemoveTag`, `onAddTag`; `onOpenSettings` removed). Question Editor Card moves the Ask AI sparkle button outside the card, revealed on hover/focus.

- [#2](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/2) [`c9295f2`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/c9295f273dcbc2c9315a575bcdf427bf8cca2e61) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Add the AI chat components from Figma: `UserMessageBubble` (+ `FileAttachment`, `AskAiToggle`), `Timestamp` (message actions), `AIMiniAvatar` (idle / thinking / executing / working states), `AIResponseContainer` (+ `TopicCard`, `TopicActivityRow`) and `ChatInput` (+ `AskAiInput`, `ProjectSelector`, `ChatChoices` / `ChatOption`).

- [#2](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/2) [`c9295f2`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/c9295f273dcbc2c9315a575bcdf427bf8cca2e61) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Add the overlay components from Figma, all on Radix primitives: `Dialog` (header / body / footer sections, scrim, close button), `DropdownMenu` (items with descriptions, destructive, selected check, submenus), `Tooltip` (simple, descriptive and rich content with an arrow) and `Toast` + `ToastInline` (info / success / warning / destructive). The Textarea now grows with its content.

- [#1](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/1) [`9906195`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/9906195d481c556940aca6eaedee719a0a6fb0ea) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Align component colour pairings with Figma for WCAG AA: add the neutral `label` token (text on dark fills), primary/destructive hover tokens and documented dark-overlay tokens; fields use `surface-background`; Button/Form/Select re-paired; Tailwind theme now `inline` so dark mode reaches utilities.

- [#2](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/2) [`c9295f2`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/c9295f273dcbc2c9315a575bcdf427bf8cca2e61) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Add the Question Types set from Figma: `QuestionCard`, `QuestionHeader` (default, error and editor modes), `QuestionOption` (radio / checkbox, `QuestionOtherOption`, `QuestionOptionEditor`), `OpenEndAnswer`, `RatingScale`, `RankList` (drag or arrow-key reordering), `FileUploadZone` / `FileUploadItem`, `ImagePreview`, `ImageThumbnails`, `VideoPlayer` and `QuestionTypeIcon`.

- [#2](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/2) [`c9295f2`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/c9295f273dcbc2c9315a575bcdf427bf8cca2e61) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Add `Table` (`TableHeader`, `TableBody`, `TableRow`, `TableHead`, `TableCell`, `TableCellTwoLines`) with sortable headers, selected / striped rows and checkbox, tag, two-line, actions, select and radio cell types, and `Pagination` (full and compact) with the `getPaginationItems` helper, per the Figma Tables, Table Header Row, Table Row, Table Column and Pagination frames.

- [#4](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/4) [`32eefca`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/32eefcad344f0880813c88febc7ef1ea693b6de9) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Publish `@discuss-ds/tokens` and `@discuss-ds/ui` to npm as compiled packages (`dist` + `styles.css`) so other projects can install them.

- [#2](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/2) [`c9295f2`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/c9295f273dcbc2c9315a575bcdf427bf8cca2e61) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Align Button, Tab Navigation/Tab Item, Progress and the Tag family with Figma. Button gains `subtle` (alias `secondary`) and `link` variants and `icon`/`icon-sm` sizes, and `md`/`sm` now match the 40px/32px specs. New: `TabNavigation`/`TabItem`/`Tabs` (Radix Tabs), `Progress`, `Tag`, `StatusTag`, `EditableTag`, `RoleTag`. `cn()` now teaches tailwind-merge the `text-ui-*` type styles and `bg-linear-to-*` so they are no longer dropped. Adds `@phosphor-icons/react`.

- [#2](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/2) [`c9295f2`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/c9295f273dcbc2c9315a575bcdf427bf8cca2e61) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Align the form controls with Figma and add the missing ones. Restyled: Switch (44×24), Text Input and Textarea (label / helper / success / error via the new `Field`, or the `label`/`description`/`message`/`status` props), Search Bar (clear button, accent focus), Checkbox (indeterminate + `CheckboxField`), Radio Group (`RadioGroupFieldItem`), Slider (label, range and value bubble), Select (`icon`, accent open state) and Label. New: `Toggle`, `NumberInput`, `InputWithAction`, `Calendar`, `TimePicker`, `DateTimePicker`, `DatePicker`. `Input` no longer has a `size` prop (single 40px size per Figma). Adds `react-day-picker`.

- [#1](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/1) [`20b1530`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/20b1530d016280d5b20ff3a81d6b1f473749389d) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Re-sync tokens with Figma: add dark mode, shadow scale (xs–2xl), radius xs/xxs, opacity steps, surface/accent-muted/input-accent tokens; card/popover, info, muted-foreground and soft variants updated to Figma values.

- [#1](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/1) [`48c5f8f`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/48c5f8f20fb4028097ba5dcdd1c0c2a48bec4a61) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - Add `sys-text-*` composite type-style tokens mirroring the Figma text styles, exposed as `text-heading-h1` … `text-ui-input-value` utilities.

### Patch Changes

- [#3](https://github.com/TamyresLucas/Discuss-UI-Storybook/pull/3) [`2e17dfe`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/2e17dfe079f427e1360b9dabc8ce1cbf699c7745) Thanks [@TamyresLucas](https://github.com/TamyresLucas)! - `FileUploadZone` now matches the Figma Upload_Zone: 143px minimum height, tighter spacing and a page-background fill on hover.
- Updated dependencies [[`9906195`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/9906195d481c556940aca6eaedee719a0a6fb0ea), [`32eefca`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/32eefcad344f0880813c88febc7ef1ea693b6de9), [`20b1530`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/20b1530d016280d5b20ff3a81d6b1f473749389d), [`48c5f8f`](https://github.com/TamyresLucas/Discuss-UI-Storybook/commit/48c5f8f20fb4028097ba5dcdd1c0c2a48bec4a61)]:
  - @discuss-ds/tokens@0.1.0
