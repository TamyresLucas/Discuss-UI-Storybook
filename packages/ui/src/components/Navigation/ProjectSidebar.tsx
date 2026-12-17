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
  /**
   * Floating and collapsed only: while the mouse is over it, the sidebar opens as the full card, over the page (it doesn't push it), and closes
   * again when the mouse leaves. Its top control then reads "Expand" and keeps it open. Default `true`.
   */
  expandOnHover?: boolean;
}

/**
 * The project's navigation beside the page (Figma "Project navigation"): a 240px column on the surface with a very light oat tint (overlay-oat-5) and a border on its right, an optional
 * section label, then its `SidebarNavItem`s stacked from the top. It has no header: the project's name lives in the top bar above the page.
 * `collapsed` turns it into the builder's secondary `NavRail`. `variant="floating"` draws it as a rounded card set into the page instead. The consumer owns which item is selected, whether it shows, and whether it is collapsed.
 */
export const ProjectSidebar = React.forwardRef<HTMLElement, ProjectSidebarProps>(({ className, children, label, collapsed = false, variant = 'docked', onCollapsedChange, expandOnHover = true, ...props }, ref) => {
  const labelId = React.useId();
  // The collapse control, drawn by SidebarNavItem in whichever shape the sidebar's context gives it.
  const toggle = onCollapsedChange && (
    <SidebarNavItem icon={<SidebarSimple />} label={collapsed ? 'Expand' : 'Collapse'} onClick={() => onCollapsedChange(!collapsed)} />
  );
  const floating = variant === 'floating';
  const context = React.useMemo(() => ({ collapsed, floating }), [collapsed, floating]);
  const openContext = React.useMemo(() => ({ collapsed: false, floating }), [floating]);
  // Floating and collapsed: open over the page while the mouse is over it (not on touch, where a tap would open it instead of following the item).
  // `closing` keeps the card on screen while it folds away.
  const [peeking, setPeeking] = React.useState<'closed' | 'open' | 'closing'>('closed');
  // Closed again whenever `collapsed` changes (e.g. Expand, then Collapse with the mouse elsewhere): reset while rendering, not in an effect.
  const [peekCollapsed, setPeekCollapsed] = React.useState(collapsed);
  if (peekCollapsed !== collapsed) {
    setPeekCollapsed(collapsed);
    setPeeking('closed');
  }

  // The full card: the expanded sidebar, and the floating one opened over the page on hover.
  const card = (extra: { className?: string; ref?: React.Ref<HTMLElement>; props?: React.HTMLAttributes<HTMLElement> } = {}) => (
    <nav
      ref={extra.ref}
      className={cn(
        'flex w-60 shrink-0 flex-col',
        // Floating is plain surface (white in light mode); docked keeps the oat tint.
        floating ? 'max-h-full self-start overflow-hidden rounded-lg border border-border bg-surface' : cn('h-full border-r border-border', tint),
        extra.className,
      )}
      {...extra.props}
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
  );

  if (collapsed && floating) {
    const peek = expandOnHover && peeking !== 'closed';
    const close = () => {
      // With reduced motion there's no fold to wait for.
      const still = typeof window.matchMedia !== 'function' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setPeeking((state) => (state === 'closed' || still ? 'closed' : 'closing'));
    };
    return (
      <div
        // As tall as the page beside it, so the card opened over the page can grow to its full height (still capped by the page); only the
        // sidebar itself takes the pointer, so the empty space below it doesn't open it.
        className="pointer-events-none relative flex shrink-0 self-stretch"
        onPointerEnter={(event) => expandOnHover && event.pointerType === 'mouse' && setPeeking('open')}
        onPointerLeave={close}
      >
        <ProjectSidebarItemContext.Provider value={context}>
          <TooltipProvider>
            {/* While open over the page, the rail keeps its place but is hidden and inert: the open card is the one navigation. */}
            <nav
              ref={ref}
              inert={peek || undefined}
              aria-hidden={peek || undefined}
              className={cn('pointer-events-auto flex max-h-full shrink-0 flex-col self-start overflow-y-auto rounded-lg border border-border bg-surface p-1', peek && 'invisible', className)}
              {...props}
            >
              {toggle && <ul className="mb-1 flex flex-col items-center border-b border-border pb-1">{toggle}</ul>}
              <ul className="flex flex-col items-center gap-1">{children}</ul>
            </nav>
          </TooltipProvider>
        </ProjectSidebarItemContext.Provider>
        {peek && (
          <ProjectSidebarItemContext.Provider value={openContext}>
            {card({
              className: cn(
                'pointer-events-auto absolute top-0 left-0 z-30 shadow-md',
                peeking === 'closing' ? 'motion-safe:animate-sidebar-peek-out' : 'motion-safe:animate-sidebar-peek-in',
              ),
              props: {
                'aria-label': props['aria-label'],
                onAnimationEnd: (event) => event.target === event.currentTarget && setPeeking((state) => (state === 'closing' ? 'closed' : state)),
              },
            })}
          </ProjectSidebarItemContext.Provider>
        )}
      </div>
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
      {card({ className, ref, props })}
    </ProjectSidebarItemContext.Provider>
  );
});
ProjectSidebar.displayName = 'ProjectSidebar';
