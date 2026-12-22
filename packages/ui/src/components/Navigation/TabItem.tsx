import * as React from 'react';
import { Tabs as TabsPrimitive } from 'radix-ui';

import { cn } from '../../lib/utils';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../Overlays & Feedback/Tooltip';
import { TabNavigationContext } from './TabNavigation';

export interface TabItemProps extends React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger> {
  /** Shown in a tooltip on hover and keyboard focus, e.g. the name of an icon-only tab ("Code"). */
  tooltip?: React.ReactNode;
  /** Icon before the label (or alone, for an icon-only tab). */
  icon?: React.ReactNode;
  /** Shown in place of `icon` while the tab is selected, e.g. the icon's filled version. Leave it out when the icon has no filled version. */
  selectedIcon?: React.ReactNode;
}

// A click shows the selected state, never the focus ring, which is for keyboard navigation only: the Radix trigger focuses itself on mousedown, and
// on a page's first click the browser counts that script focus as keyboard focus (:focus-visible) and draws the global ring. A pointer press marks
// the tab with data-pointer-focus until a key is pressed or it loses focus; arrow keys move focus to another tab, which shows the ring as usual.
const pointerFocus = 'data-[pointer-focus]:outline-none';
const markPointer = (e: React.PointerEvent<HTMLElement>) => e.currentTarget.setAttribute('data-pointer-focus', '');
const clearPointer = (e: React.SyntheticEvent<HTMLElement>) => e.currentTarget.removeAttribute('data-pointer-focus');

// Figma: Tab Item (08). The shape and states follow the parent TabNavigation variant.
const base =
  'group/tab inline-flex h-7 items-center justify-center gap-1 whitespace-nowrap px-2.5 py-1 text-ui-label transition-colors disabled:pointer-events-none disabled:opacity-50';
// `relative` puts the tab above the TabNavigation's sliding indicator, which draws the selected tab's background.
// Unselected: regular weight in secondary-muted-foreground, the support-text colour (as in DropdownMenu, Select and SidebarNavItem); the selected tab keeps
// the label weight and the regular text colour. Hover, selected or not, is the dropdown's: the accent-soft fill with accent-soft-foreground text.
// The inactive hover and disabled rules repeat the state so they win over the inactive colour.
const filter =
  'relative rounded-full text-surface-foreground data-[state=inactive]:font-normal data-[state=inactive]:text-secondary-muted-foreground hover:bg-accent-soft hover:text-accent-soft-foreground data-[state=inactive]:hover:text-accent-soft-foreground disabled:text-muted-foreground data-[state=inactive]:disabled:text-muted-foreground';
// Toggle: no fill on hover; an unselected tab's icon or label goes from the lighter support-text grey to the regular text colour (the selected one
// already has it).
const toggle =
  'relative rounded-sm text-secondary-muted-foreground data-[state=active]:text-surface-foreground hover:text-surface-foreground';

// Hover in the filter and underline variants is the dropdown's: the accent-soft fill with accent-soft-foreground text, selected or not.
// Page-level tab bar: the tab fills the bar's height; the active one is semibold with a 2px accent underline.
const underline =
  'relative h-full rounded-none px-4 py-3 font-medium text-secondary-muted-foreground data-[state=active]:font-semibold data-[state=active]:text-surface-foreground hover:bg-accent-soft hover:text-accent-soft-foreground data-[state=active]:hover:text-accent-soft-foreground after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 data-[state=active]:after:bg-accent';

export const TabItem = React.forwardRef<React.ElementRef<typeof TabsPrimitive.Trigger>, TabItemProps>(
  ({ className, tooltip, icon, selectedIcon, children: label, onPointerDown, onKeyDown, onBlur, ...rest }, ref) => {
    const variant = React.useContext(TabNavigationContext);
    const classes = cn(base, variant === 'toggle' ? toggle : variant === 'underline' ? underline : filter, pointerFocus, className);
    const props = {
      ...rest,
      onPointerDown: (e: React.PointerEvent<HTMLButtonElement>) => {
        markPointer(e);
        onPointerDown?.(e);
      },
      onKeyDown: (e: React.KeyboardEvent<HTMLButtonElement>) => {
        clearPointer(e);
        onKeyDown?.(e);
      },
      onBlur: (e: React.FocusEvent<HTMLButtonElement>) => {
        clearPointer(e);
        onBlur?.(e);
      },
    };
    // Both icons are rendered and the tab's data-state picks one, so the swap needs no state of its own (controlled or not).
    const children = (
      <>
        {icon != null && selectedIcon != null ? (
          <>
            <span className="contents group-data-[state=active]/tab:hidden">{icon}</span>
            <span className="hidden group-data-[state=active]/tab:contents">{selectedIcon}</span>
          </>
        ) : (
          icon
        )}
        {label}
      </>
    );
    if (tooltip == null) {
      return (
        <TabsPrimitive.Trigger ref={ref} className={classes} {...props}>
          {children}
        </TabsPrimitive.Trigger>
      );
    }
    // The tab wraps the tooltip's trigger (not the other way round) so the tab's data-state (active/inactive), which the styles above key on, wins over
    // the tooltip's. Its own provider keeps TabItem usable without one higher up.
    return (
      <TooltipProvider>
        <Tooltip>
          <TabsPrimitive.Trigger ref={ref} className={classes} asChild {...props}>
            <TooltipTrigger>{children}</TooltipTrigger>
          </TabsPrimitive.Trigger>
          <TooltipContent>{tooltip}</TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  },
);
TabItem.displayName = 'TabItem';
