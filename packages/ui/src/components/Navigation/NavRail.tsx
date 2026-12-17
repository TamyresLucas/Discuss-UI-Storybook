import * as React from 'react';

import { cn } from '../../lib/utils';

/**
 * `secondary` (default) is the builder's "Design rail": 64px wide, 36px squares, 16px icons. `primary` is the org rail ("Application navigation",
 * hierarchy Primary): 72px wide, 40px squares, 24px icons, the selected square filled with primary and its caption in primary.
 */
export type NavRailHierarchy = 'secondary' | 'primary';

const NavRailContext = React.createContext<NavRailHierarchy>('secondary');
// Inside a NavRail the rail draws the selected square's fill, as one indicator that slides between items; an item outside one draws its own.
const NavRailSlidesContext = React.createContext(false);

export interface NavRailProps extends React.HTMLAttributes<HTMLElement> {
  /** Names the navigation for screen readers (e.g. "Builder panels"). */
  'aria-label': string;
  /** Pinned at the bottom of the rail (e.g. an account avatar). */
  footer?: React.ReactNode;
  /** A 64px band at the top with a border under it (e.g. the organization's `OrgMonogram`). */
  header?: React.ReactNode;
  hierarchy?: NavRailHierarchy;
}

/**
 * A narrow vertical rail of `NavRailItem`s on the edge of the page, with a border on its right and items stacked from the top. The secondary rail switches
 * what a panel beside it shows (Figma "Design rail"); the primary rail is the organization's navigation (Figma "Application navigation"). The consumer owns
 * which item is selected.
 */
export const NavRail = React.forwardRef<HTMLElement, NavRailProps>(({ className, children, footer, header, hierarchy = 'secondary', ...props }, ref) => {
  const listRef = React.useRef<HTMLUListElement | null>(null);
  // Where the selected item's square is (layout data, like a column width), so one fill can slide to it when the selection changes.
  const [indicator, setIndicator] = React.useState<{ top: number; left: number; width: number; height: number } | null>(null);
  const [indicatorMoves, setIndicatorMoves] = React.useState(false);
  React.useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const square = list.querySelector<HTMLElement>('[aria-current] [data-slot="nav-rail-square"]');
      const next = square ? { top: square.offsetTop, left: square.offsetLeft, width: square.offsetWidth, height: square.offsetHeight } : null;
      setIndicator((prev) =>
        prev && next && prev.top === next.top && prev.left === next.left && prev.width === next.width && prev.height === next.height ? prev : next,
      );
    };
    measure();
    const mutations = new MutationObserver(measure);
    mutations.observe(list, { attributes: true, attributeFilter: ['aria-current'], subtree: true, childList: true });
    const resizes = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    resizes?.observe(list);
    // Only after the first position, so it doesn't slide in from the top on mount.
    const frame = requestAnimationFrame(() => setIndicatorMoves(true));
    return () => {
      mutations.disconnect();
      resizes?.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <NavRailContext.Provider value={hierarchy}>
      <NavRailSlidesContext.Provider value={true}>
        <nav ref={ref} className={cn('flex h-full shrink-0 flex-col border-r border-border', hierarchy === 'primary' ? 'w-18' : 'w-16', className)} {...props}>
          {header && <div className="flex h-16 shrink-0 items-center justify-center border-b border-border">{header}</div>}
          <div className="relative">
            {indicator && (
              <span
                aria-hidden
                data-slot="selected-indicator"
                className={cn(
                  'pointer-events-none absolute rounded-md',
                  // The selected square's fill: primary on a primary rail; on a secondary one, secondary with overlay-dark-5 over it.
                  hierarchy === 'primary' ? 'bg-primary' : 'bg-secondary bg-linear-to-r from-overlay-dark-5 to-overlay-dark-5',
                  indicatorMoves && 'motion-safe:transition-rail-indicator',
                )}
                style={indicator}
              />
            )}
            <ul ref={listRef} className="relative flex flex-col items-center gap-2 px-2 pt-3">
              {children}
            </ul>
          </div>
          {footer && <div className={cn('mt-auto flex flex-col items-center px-2', hierarchy === 'primary' ? 'gap-3 py-4' : 'pb-3')}>{footer}</div>}
        </nav>
      </NavRailSlidesContext.Provider>
    </NavRailContext.Provider>
  );
});
NavRail.displayName = 'NavRail';

export interface NavRailItemProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** A Phosphor icon: drawn at 16px on a secondary rail, 24px on a primary one. */
  icon: React.ReactNode;
  /** The caption under the icon. */
  label: React.ReactNode;
  /** The item whose view is showing: its icon sits on a filled square and its caption is darker (`aria-current`). */
  selected?: boolean;
}

/** One item of a `NavRail`: an icon on a square (36px, or 40px on a primary rail) with its caption under it. */
export const NavRailItem = React.forwardRef<HTMLButtonElement, NavRailItemProps>(({ className, icon, label, selected = false, type = 'button', ...props }, ref) => {
  const primary = React.useContext(NavRailContext) === 'primary';
  const slides = React.useContext(NavRailSlidesContext);
  return (
    <li className="w-full">
      <button
        ref={ref}
        type={type}
        aria-current={selected ? 'page' : undefined}
        className={cn(
          'group flex w-full cursor-pointer flex-col items-center rounded-md text-body-xxs outline-offset-2 disabled:pointer-events-none disabled:opacity-50',
          primary ? 'gap-2 font-medium' : 'gap-1',
          // Hover (selected or not, Figma "Primary menu items" Hover=Yes): the caption and icon in accent-soft-foreground.
          selected ? (primary ? 'text-primary' : 'text-surface-foreground') : 'text-secondary-muted-foreground',
          'hover:text-accent-soft-foreground',
          className,
        )}
        {...props}
      >
        <span
          aria-hidden="true"
          data-slot="nav-rail-square"
          className={cn(
            'flex items-center justify-center rounded-md transition-colors',
            primary ? 'size-10 [&>svg]:size-6' : 'size-9 [&>svg]:size-4',
            // Selected: on a secondary rail the same fill as a selected SidebarNavItem (secondary with overlay-dark-5 over it); on a primary rail, primary with the
            // label colour. Hover fills the square with accent-soft, over the selected fill too (bg-none drops the overlay).
            // Inside a NavRail the rail's sliding indicator is that fill, so the square keeps only the icon colour.
            selected && primary && 'text-primary-foreground',
            selected && !slides && (primary ? 'bg-primary' : 'bg-secondary bg-linear-to-r from-overlay-dark-5 to-overlay-dark-5'),
            'group-hover:bg-accent-soft group-hover:bg-none group-hover:text-accent-soft-foreground',
          )}
        >
          {icon}
        </span>
        <span>{label}</span>
      </button>
    </li>
  );
});
NavRailItem.displayName = 'NavRailItem';
