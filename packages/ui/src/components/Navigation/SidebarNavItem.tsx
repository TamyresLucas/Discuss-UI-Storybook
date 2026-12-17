import * as React from 'react';
import { CaretDown } from '@phosphor-icons/react';
import { Collapsible as CollapsiblePrimitive } from 'radix-ui';

import { cn } from '../../lib/utils';

import { Tooltip, TooltipContent, TooltipTrigger } from '../Overlays & Feedback/Tooltip';

import { NavRailItem } from './NavRail';
import { ProjectSidebarItemContext } from './projectSidebarContext';

// Selected (Figma): the secondary fill with overlay-dark-5 over it, and the regular text colour in semibold.
// Not selected: secondary-muted-foreground, the support-text colour (as in DropdownMenu and Select).
// Hover, selected or not: the orchid accent-soft fill with the ghost button's hover text colour.
function rowState(selected: boolean) {
  return selected
    ? 'bg-secondary bg-linear-to-r from-overlay-dark-5 to-overlay-dark-5 font-semibold text-surface-foreground hover:bg-accent-soft hover:bg-none hover:text-accent-soft-foreground'
    : 'text-secondary-muted-foreground hover:bg-accent-soft hover:text-accent-soft-foreground';
}

export interface SidebarNavItemProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** A 16px Phosphor icon. */
  icon: React.ReactNode;
  label: React.ReactNode;
  /** The page that is showing: a filled row (`aria-current`). */
  selected?: boolean;
  /** The item opens a group of pages: a caret at the right edge, and clicking it opens or closes its `SidebarNavSubItem`s. */
  expandable?: boolean;
  /** Controlled: the group is open (caret up, `aria-expanded`). Leave it out to let the row open and close itself. Only with `expandable`. */
  expanded?: boolean;
  /** Uncontrolled: whether the group starts open. It also starts open while one of its pages is selected. */
  defaultExpanded?: boolean;
  /** Called with the new open state when the row is clicked. */
  onExpandedChange?: (expanded: boolean) => void;
  /** The group's pages: `SidebarNavSubItem`s, shown under the row while it is open. Not shown when the sidebar is collapsed; then the group shows as selected while one of them is. */
  children?: React.ReactNode;
}

/**
 * One row of a `ProjectSidebar` (Figma "Secondary menu items"): a 16px icon, the label and, for a group, a caret; 32px high (36px in a floating sidebar).
 * In a collapsed sidebar it is a `NavRailItem`; in a collapsed floating one, a 36px icon square with its label in a tooltip.
 */
export const SidebarNavItem = React.forwardRef<HTMLButtonElement, SidebarNavItemProps>(
  ({ className, icon, label, selected = false, expandable = false, expanded, defaultExpanded = false, onExpandedChange, children, type = 'button', ...props }, ref) => {
    const { collapsed, floating, slides } = React.useContext(ProjectSidebarItemContext);
    const hasSelectedPage = expandable && React.Children.toArray(children).some((child) => React.isValidElement<{ selected?: boolean }>(child) && child.props.selected);
    // Collapsed, a group's pages are hidden, so the group itself shows as selected when one of them is.
    const holdsSelected = collapsed && hasSelectedPage;
    const showSelected = selected || holdsSelected;
    // In a collapsed floating ProjectSidebar the row is an icon square (no caption, no caret); its label names it and shows in a tooltip.
    if (collapsed && floating) {
      return (
        <li>
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                ref={ref}
                type={type}
                aria-current={selected ? 'page' : holdsSelected ? 'true' : undefined}
                className={cn(
                  'flex size-9 cursor-pointer items-center justify-center rounded-md outline-offset-2 transition-colors disabled:pointer-events-none disabled:opacity-50',
                  // The same fills as a NavRailItem square: selected is secondary with overlay-dark-5 over it; hover is accent-soft over either.
                  // When the sidebar slides one indicator between items, that indicator is the fill.
                  showSelected ? cn('text-surface-foreground', !slides && 'bg-secondary bg-linear-to-r from-overlay-dark-5 to-overlay-dark-5') : 'text-secondary-muted-foreground',
                  'hover:bg-accent-soft hover:bg-none hover:text-accent-soft-foreground',
                  className,
                )}
                {...props}
              >
                <span aria-hidden="true" className="flex size-4 items-center justify-center [&>svg]:size-4">
                  {icon}
                </span>
                <span className="sr-only">{label}</span>
              </button>
            </TooltipTrigger>
            <TooltipContent side="right">{label}</TooltipContent>
          </Tooltip>
        </li>
      );
    }
    // In a collapsed ProjectSidebar the row is a rail item: icon square, caption under it, no caret.
    if (collapsed) {
      return <NavRailItem ref={ref} type={type} icon={icon} label={label} selected={showSelected} aria-current={selected ? 'page' : holdsSelected ? 'true' : undefined} className={className} {...props} />;
    }
    const row = (
      <button
        ref={ref}
        type={type}
        aria-current={selected ? 'page' : undefined}
        className={cn(
          'group flex w-full cursor-pointer items-center gap-2 rounded-md px-2 text-left text-body-small outline-offset-2 transition-colors disabled:pointer-events-none disabled:opacity-50 [&>svg]:size-4 [&>svg]:shrink-0',
          floating ? 'h-9' : 'h-8',
          rowState(selected),
          className,
        )}
        {...props}
      >
        <span aria-hidden="true" className="flex size-4 shrink-0 items-center justify-center [&>svg]:size-4">
          {icon}
        </span>
        <span className="min-w-0 flex-1 truncate">{label}</span>
        {/* The caret follows the open state Collapsible sets on the trigger (data-state), controlled or not. */}
        {expandable && <CaretDown aria-hidden="true" className="transition-transform group-data-[state=open]:rotate-180" />}
      </button>
    );
    if (!expandable) return <li className="w-full">{row}</li>;
    // A group of pages: Radix Collapsible owns aria-expanded / aria-controls; its sub-items show under the row while it is open.
    // Uncontrolled, it starts open while it holds the selected page, so expanding a collapsed sidebar shows that page still selected.
    return (
      <CollapsiblePrimitive.Root asChild open={expanded} defaultOpen={defaultExpanded || hasSelectedPage} onOpenChange={onExpandedChange}>
        <li className="w-full">
          <CollapsiblePrimitive.Trigger asChild>{row}</CollapsiblePrimitive.Trigger>
          {/* Always rendered so the row's aria-controls points at it; hidden while the group has no pages. */}
          <CollapsiblePrimitive.Content asChild>
            {/* Figma "Submenu": a bordered list whose line sits under the row's icon, 4px between its 32px items. */}
            <ul className={cn('ml-4 flex flex-col gap-1 border-l border-border pl-2', floating ? 'mt-1' : 'mt-2', React.Children.count(children) === 0 && 'hidden')}>
              {children}
            </ul>
          </CollapsiblePrimitive.Content>
        </li>
      </CollapsiblePrimitive.Root>
    );
  },
);
SidebarNavItem.displayName = 'SidebarNavItem';

export interface SidebarNavSubItemProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  label: React.ReactNode;
  /** The page that is showing: a filled row (`aria-current`). */
  selected?: boolean;
}

/** One page in an open `SidebarNavItem` group (Figma "Submenu items"): the label alone, 32px high, with the same fills as a row. */
export const SidebarNavSubItem = React.forwardRef<HTMLButtonElement, SidebarNavSubItemProps>(({ className, label, selected = false, type = 'button', ...props }, ref) => (
  <li className="w-full">
    <button
      ref={ref}
      type={type}
      aria-current={selected ? 'page' : undefined}
      className={cn(
        'flex h-8 w-full cursor-pointer items-center rounded-md px-2 text-left text-body-small outline-offset-2 transition-colors disabled:pointer-events-none disabled:opacity-50',
        rowState(selected),
        className,
      )}
      {...props}
    >
      <span className="min-w-0 flex-1 truncate">{label}</span>
    </button>
  </li>
));
SidebarNavSubItem.displayName = 'SidebarNavSubItem';
