import * as React from 'react';
import { SidebarSimple } from '@phosphor-icons/react';

import { cn } from '../../lib/utils';

import { TooltipProvider } from '../Overlays & Feedback/Tooltip';

import { NavRail } from './NavRail';
import { ProjectSidebarItemContext } from './projectSidebarContext';
import { SidebarNavItem } from './SidebarNavItem';

// The very light oat tint over the surface, expanded or collapsed.
const tint = 'bg-surface bg-linear-to-r from-overlay-oat-5 to-overlay-oat-5';

/**
 * `docked` (default) is a column the page's full height with a border on its right. `floating` (Figma "Project navigation", Floating) is a card set
 * into the page: a border all round, `radius-xl` corners, on the plain surface (no oat tint), only as tall as its items, with 36px rows.
 */
export type ProjectSidebarVariant = 'docked' | 'floating';

export interface ProjectSidebarProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  /** Names the navigation for screen readers (e.g. "Project"). */
  'aria-label': string;
  /** A section label above the items (e.g. "Project"); it also names the list for screen readers. Hidden when `collapsed`. */
  label?: React.ReactNode;
  /**
   * Collapsed: the sidebar becomes the builder's secondary rail (`NavRail`, Figma "Design rail"), 64px wide, each `SidebarNavItem` an icon square
   * with its caption under it. Groups can't open inline in the rail, so their caret goes. The consumer owns the state; the control that toggles it is either its own (e.g. in the top bar) or the sidebar's, with `onCollapsedChange`.
   */
  collapsed?: boolean;
  /**
   * `floating` draws it as a card set into the page (a border all round, `radius-xl` corners, as tall as its items) instead of a full-height column.
   * Collapsed, it is a card of 36px icon squares with no captions; each shows its label in a tooltip. The consumer leaves a gutter around it.
   */
  variant?: ProjectSidebarVariant;
  /**
   * Puts the collapse control at the top of the sidebar, with a separator under it: a "Collapse" row when expanded, and when collapsed an
   * "Expand" item in the rail's shape (an icon square with its tooltip when floating). Called with the new `collapsed` value. Leave it out when the
   * control lives elsewhere (e.g. the top bar).
   */
  onCollapsedChange?: (collapsed: boolean) => void;
}

/**
 * The project's navigation beside the page (Figma "Project navigation"): a 240px column on the surface with a very light oat tint (overlay-oat-5) and a border on its right, an optional
 * section label, then its `SidebarNavItem`s stacked from the top. It has no header: the project's name lives in the top bar above the page.
 * `collapsed` turns it into the builder's secondary `NavRail`. `variant="floating"` draws it as a rounded card set into the page instead. The consumer owns which item is selected, whether it shows, and whether it is collapsed.
 */
export const ProjectSidebar = React.forwardRef<HTMLElement, ProjectSidebarProps>(({ className, children, label, collapsed = false, variant = 'docked', onCollapsedChange, ...props }, ref) => {
  const labelId = React.useId();
  // The collapse control, drawn by SidebarNavItem in whichever shape the sidebar's context gives it.
  const toggle = onCollapsedChange && (
    <SidebarNavItem icon={<SidebarSimple />} label={collapsed ? 'Expand' : 'Collapse'} onClick={() => onCollapsedChange(!collapsed)} />
  );
  const floating = variant === 'floating';
  const context = React.useMemo(() => ({ collapsed, floating }), [collapsed, floating]);
  if (collapsed && floating) {
    return (
      <ProjectSidebarItemContext.Provider value={context}>
        <TooltipProvider>
          <nav ref={ref} className={cn('flex max-h-full shrink-0 flex-col self-start overflow-y-auto rounded-lg border border-border bg-surface p-1', className)} {...props}>
            {toggle && <ul className="mb-1 flex flex-col items-center border-b border-border pb-1">{toggle}</ul>}
            <ul className="flex flex-col items-center gap-1">{children}</ul>
          </nav>
        </TooltipProvider>
      </ProjectSidebarItemContext.Provider>
    );
  }
  if (collapsed) {
    return (
      <ProjectSidebarItemContext.Provider value={context}>
        <NavRail
          ref={ref}
          hierarchy="secondary"
          className={cn(tint, className)}
          // The rail's top band (a border under it) holds the control.
          header={toggle && <ul className="flex w-full flex-col items-center px-2">{toggle}</ul>}
          {...props}
        >
          {children}
        </NavRail>
      </ProjectSidebarItemContext.Provider>
    );
  }
  return (
  <ProjectSidebarItemContext.Provider value={context}>
  <nav
    ref={ref}
    className={cn(
      'flex w-60 shrink-0 flex-col',
      // Floating is plain surface (white in light mode); docked keeps the oat tint.
      floating ? 'max-h-full self-start overflow-hidden rounded-lg border border-border bg-surface' : cn('h-full border-r border-border', tint),
      className,
    )}
    {...props}
  >
    {/* At the top, with a separator under it. */}
    {toggle && (
      <div className={cn('shrink-0', floating ? 'px-1 pt-1' : 'px-3 pt-3')}>
        <ul className={cn('border-b border-border', floating ? 'pb-1' : 'pb-2')}>{toggle}</ul>
      </div>
    )}
    {/* Floating uses 4px padding and gaps, expanded or collapsed. */}
    <div className={cn('flex min-h-0 flex-col overflow-y-auto', floating ? cn('gap-1 p-1', toggle && 'pt-1') : cn('gap-2 p-3', toggle && 'pt-2'))}>
      {label && (
        <p id={labelId} className="px-2 pt-1 text-ui-caption text-secondary-muted-foreground">
          {label}
        </p>
      )}
      <ul className={cn('flex flex-col', floating ? 'gap-1' : 'gap-2')} aria-labelledby={label ? labelId : undefined}>
        {children}
      </ul>
    </div>
  </nav>
  </ProjectSidebarItemContext.Provider>
  );
});
ProjectSidebar.displayName = 'ProjectSidebar';
