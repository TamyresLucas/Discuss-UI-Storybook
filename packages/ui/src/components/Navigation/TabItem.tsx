import * as React from 'react';
import { Tabs as TabsPrimitive } from 'radix-ui';

import { cn } from '../../lib/utils';
import { TabNavigationContext } from './TabNavigation';

export type TabItemProps = React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>;

// Figma: Tab Item (08). The shape and states follow the parent TabNavigation variant.
const base =
  'inline-flex h-7 items-center justify-center gap-1 whitespace-nowrap px-2.5 py-1 text-ui-label transition-colors disabled:pointer-events-none disabled:opacity-50';
// `relative` puts the tab above the TabNavigation's sliding indicator, which draws the selected tab's background.
// Unselected: regular weight in secondary-muted-foreground, the support-text colour (as in DropdownMenu, Select and SidebarNavItem); the selected tab keeps
// the label weight and the regular text colour. Hover, selected or not, is the dropdown's: the accent-soft fill with accent-soft-foreground text.
// The inactive hover and disabled rules repeat the state so they win over the inactive colour.
const filter =
  'relative rounded-full text-surface-foreground data-[state=inactive]:font-normal data-[state=inactive]:text-secondary-muted-foreground hover:bg-accent-soft hover:text-accent-soft-foreground data-[state=inactive]:hover:text-accent-soft-foreground disabled:text-muted-foreground data-[state=inactive]:disabled:text-muted-foreground';
// Toggle hover, selected or not: only a darker overlay (overlay-dark-5) over what is behind the tab (the oat bar, or the selected tab's white indicator);
// the icon and label keep their colour.
const toggle =
  'relative rounded-sm text-secondary-muted-foreground data-[state=active]:text-surface-foreground hover:bg-linear-to-r hover:from-overlay-dark-5 hover:to-overlay-dark-5';

// Hover in the filter and underline variants is the dropdown's: the accent-soft fill with accent-soft-foreground text, selected or not.
// Page-level tab bar: the tab fills the bar's height; the active one is semibold with a 2px accent underline.
const underline =
  'relative h-full rounded-none px-4 py-3 font-medium text-secondary-muted-foreground data-[state=active]:font-semibold data-[state=active]:text-surface-foreground hover:bg-accent-soft hover:text-accent-soft-foreground data-[state=active]:hover:text-accent-soft-foreground after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 data-[state=active]:after:bg-accent';

export const TabItem = React.forwardRef<React.ElementRef<typeof TabsPrimitive.Trigger>, TabItemProps>(
  ({ className, ...props }, ref) => {
    const variant = React.useContext(TabNavigationContext);
    return (
      <TabsPrimitive.Trigger
        ref={ref}
        className={cn(base, variant === 'toggle' ? toggle : variant === 'underline' ? underline : filter, className)}
        {...props}
      />
    );
  },
);
TabItem.displayName = 'TabItem';
