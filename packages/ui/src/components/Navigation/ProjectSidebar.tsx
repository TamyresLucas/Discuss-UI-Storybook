import * as React from 'react';

import { cn } from '../../lib/utils';

export interface ProjectSidebarProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  /** Names the navigation for screen readers (e.g. "Project"). */
  'aria-label': string;
  /** A section label above the items (e.g. "Project"); it also names the list for screen readers. */
  label?: React.ReactNode;
}

/**
 * The project's navigation beside the page (Figma "Project navigation"): a 240px column on the surface with a very light oat tint (overlay-oat-10) and a border on its right, an optional
 * section label, then its `SidebarNavItem`s stacked from the top. It has no header: the project's name lives in the top bar above the page.
 * The consumer owns which item is selected, and whether it shows.
 */
export const ProjectSidebar = React.forwardRef<HTMLElement, ProjectSidebarProps>(({ className, children, label, ...props }, ref) => {
  const labelId = React.useId();
  return (
  <nav ref={ref} className={cn('flex h-full w-60 shrink-0 flex-col border-r border-border bg-surface bg-linear-to-r from-overlay-oat-10 to-overlay-oat-10', className)} {...props}>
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
