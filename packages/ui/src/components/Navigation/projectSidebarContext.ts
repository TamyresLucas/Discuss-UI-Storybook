import * as React from 'react';

/** Internal: how the `ProjectSidebar` around a `SidebarNavItem` is drawn. Not exported from the package. */
export interface ProjectSidebarItemContextValue {
  /** Collapsed into a rail. */
  collapsed: boolean;
  /** The `floating` variant: 36px rows; collapsed, icon-only squares with a tooltip. */
  floating: boolean;
  /** The sidebar draws the selected fill itself, as one indicator that slides between items; the item then draws only its text colour. */
  slides?: boolean;
}

export const ProjectSidebarItemContext = React.createContext<ProjectSidebarItemContextValue>({ collapsed: false, floating: false });
