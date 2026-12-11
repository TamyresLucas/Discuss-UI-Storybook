import * as React from 'react';

import { cn } from '../../lib/utils';

import { NavRail } from './NavRail';
import { ProjectSidebarCollapsedContext } from './projectSidebarContext';

// The very light oat tint over the surface, expanded or collapsed.
const tint = 'bg-surface bg-linear-to-r from-overlay-oat-5 to-overlay-oat-5';

export interface ProjectSidebarProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  /** Names the navigation for screen readers (e.g. "Project"). */
  'aria-label': string;
  /** A section label above the items (e.g. "Project"); it also names the list for screen readers. Hidden when `collapsed`. */
  label?: React.ReactNode;
  /**
   * Collapsed: the sidebar becomes the builder's secondary rail (`NavRail`, Figma "Design rail"), 64px wide, each `SidebarNavItem` an icon square
   * with its caption under it. Groups can't open inline in the rail, so their caret goes. The consumer owns the state and the control that toggles it.
   */
  collapsed?: boolean;
}

/**
 * The project's navigation beside the page (Figma "Project navigation"): a 240px column on the surface with a very light oat tint (overlay-oat-5) and a border on its right, an optional
 * section label, then its `SidebarNavItem`s stacked from the top. It has no header: the project's name lives in the top bar above the page.
 * `collapsed` turns it into the builder's secondary `NavRail`. The consumer owns which item is selected, whether it shows, and whether it is collapsed.
 */
export const ProjectSidebar = React.forwardRef<HTMLElement, ProjectSidebarProps>(({ className, children, label, collapsed = false, ...props }, ref) => {
  const labelId = React.useId();
  if (collapsed) {
    return (
      <ProjectSidebarCollapsedContext.Provider value>
        <NavRail ref={ref} hierarchy="secondary" className={cn(tint, className)} {...props}>
          {children}
        </NavRail>
      </ProjectSidebarCollapsedContext.Provider>
    );
  }
  return (
  <nav ref={ref} className={cn('flex h-full w-60 shrink-0 flex-col border-r border-border', tint, className)} {...props}>
    <div className="flex min-h-0 flex-col gap-2 overflow-y-auto p-3">
      {label && (
        <p id={labelId} className="px-2 pt-1 text-ui-caption text-secondary-muted-foreground">
          {label}
        </p>
      )}
      <ul className="flex flex-col gap-2" aria-labelledby={label ? labelId : undefined}>
        {children}
      </ul>
    </div>
  </nav>
  );
});
ProjectSidebar.displayName = 'ProjectSidebar';
