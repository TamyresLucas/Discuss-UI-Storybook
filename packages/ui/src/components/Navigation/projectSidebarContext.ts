import * as React from 'react';

/** Internal: how the `ProjectSidebar` around a `SidebarNavItem` is drawn. Not exported from the package. */
export interface ProjectSidebarItemContextValue {
  /** Collapsed into a rail. */
  collapsed: boolean;
  /** The `floating` variant: 36px rows; collapsed, icon-only squares with a tooltip. */
  floating: boolean;
}

export const ProjectSidebarItemContext = React.createContext<ProjectSidebarItemContextValue>({ collapsed: false, floating: false });
