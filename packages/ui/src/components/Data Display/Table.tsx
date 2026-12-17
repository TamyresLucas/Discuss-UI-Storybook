import * as React from 'react';
import { CaretDown, CaretUp } from '@phosphor-icons/react';
import { ScrollArea } from 'radix-ui';

import { cn } from '../../lib/utils';

export interface TableProps extends React.TableHTMLAttributes<HTMLTableElement> {
  /** Alternate row backgrounds (Figma: Stripe = Yes). */
  striped?: boolean;
  /**
   * `oat` gives the column header row and every row header (`TableHead scope="row"`) the oat `table-header` background, to set the
   * headers apart from the data (Figma: Respondents table). `default` leaves them on the surface.
   */
  headerTone?: 'default' | 'oat';
  /**
   * Draws the table's own rounded border (default). Turn it off when the table sits inside a card that already has one, e.g. under a
   * toolbar: the header row then runs to the card's edges with square corners.
   */
  bordered?: boolean;
  /** Class names for the scroll area around the `<table>`, e.g. `max-h-96` to scroll the rows. */
  containerClassName?: string;
  /** Ref to the element that scrolls the `<table>`, e.g. for virtualization or infinite scrolling. */
  containerRef?: React.Ref<HTMLDivElement>;
}

const scrollbar = 'flex touch-none select-none p-0.5 transition-colors';
const thumb = 'relative flex-1 rounded-full bg-border hover:bg-input-muted';

// Figma: Tables (27) — 12px-radius bordered container; rows are separated by 1px `border` lines.
// Scrolling uses Radix ScrollArea, so the vertical scrollbar can start below the header (its `top` is the header's measured height, a
// data value like a column width) and the rows scroll under a sticky header without the bar running past it.
export const Table = React.forwardRef<HTMLTableElement, TableProps>(
  ({ className, containerClassName, containerRef, striped, headerTone = 'default', bordered = true, children, ...props }, ref) => {
    const tableRef = React.useRef<HTMLTableElement | null>(null);
    const viewportRef = React.useRef<HTMLDivElement | null>(null);
    React.useImperativeHandle(ref, () => tableRef.current as HTMLTableElement, []);
    React.useImperativeHandle(containerRef, () => viewportRef.current as HTMLDivElement, []);
    const [headerHeight, setHeaderHeight] = React.useState(0);
    // Whether the table overflows vertically or horizontally: then the viewport keeps a gutter for that scrollbar, so the bar never covers a cell.
    const [overflowY, setOverflowY] = React.useState(false);
    const [overflowX, setOverflowX] = React.useState(false);

    // Keep the measured header height current as the header changes (filter row, grouped headers, density).
    React.useLayoutEffect(() => {
      const table = tableRef.current;
      const viewport = viewportRef.current;
      const update = () => {
        setHeaderHeight(table?.tHead?.offsetHeight ?? 0);
        setOverflowY(viewport != null && viewport.scrollHeight > viewport.clientHeight);
        setOverflowX(viewport != null && viewport.scrollWidth > viewport.clientWidth);
      };
      update();
      const observer = new ResizeObserver(update);
      if (table) observer.observe(table);
      if (viewport) observer.observe(viewport);
      return () => observer.disconnect();
    }, [children]);

    return (
      <ScrollArea.Root type="auto" className={cn('relative w-full overflow-hidden bg-surface', bordered && 'rounded-lg border border-border')}>
        <ScrollArea.Viewport
          ref={viewportRef}
          data-overflow-y={overflowY ? '' : undefined}
          data-overflow-x={overflowX ? '' : undefined}
          className={cn('w-full', overflowY && 'pr-2.5', overflowX && 'pb-2.5', containerClassName)}
        >
          <table
            ref={tableRef}
            data-slot="table"
            data-striped={striped ? '' : undefined}
            data-header-tone={headerTone === 'oat' ? 'oat' : undefined}
            className={cn('group/table w-full border-collapse text-body-small text-surface-foreground', className)}
            {...props}
          >
            {children}
          </table>
        </ScrollArea.Viewport>
        {/* Starts on the header's bottom line and carries that line across the gutter; a left border separates the gutter from the cells. */}
        <ScrollArea.Scrollbar
          orientation="vertical"
          data-slot="table-scrollbar"
          className={cn(scrollbar, 'w-2.5 border-l border-border', headerHeight > 0 && 'border-t')}
          style={{ top: Math.max(headerHeight - 1, 0) }}
        >
          <ScrollArea.Thumb className={thumb} />
        </ScrollArea.Scrollbar>
        {/* A top border separates the bottom gutter from the cells. */}
        <ScrollArea.Scrollbar orientation="horizontal" data-slot="table-scrollbar-x" className={cn(scrollbar, 'h-2.5 flex-col border-t border-border')}>
          <ScrollArea.Thumb className={thumb} />
        </ScrollArea.Scrollbar>
        <ScrollArea.Corner />
      </ScrollArea.Root>
    );
  },
);
Table.displayName = 'Table';

export const TableHeader = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
  ({ className, ...props }, ref) => <thead ref={ref} className={className} {...props} />,
);
TableHeader.displayName = 'TableHeader';

export const TableFooter = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
  ({ className, ...props }, ref) => (
    <tfoot ref={ref} className={cn('border-t border-border bg-background text-ui-label', className)} {...props} />
  ),
);
TableFooter.displayName = 'TableFooter';

export const TableBody = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
  ({ className, ...props }, ref) => <tbody ref={ref} className={className} {...props} />,
);
TableBody.displayName = 'TableBody';

export interface TableRowProps extends React.HTMLAttributes<HTMLTableRowElement> {
  /** Fills the row with `table-row-selected` and marks it with the accent edge (Figma: State = Selected). */
  selected?: boolean;
}

// Figma: Table Row (29) — Default / Hover / Selected. Every state is a `table-*` token and opaque, so sticky cells can inherit it.
// Selected is orchid-50 (accent-soft on a stripe) and hover is orchid-200, so they never read alike. A selected row also has the accent edge,
// on the first cell, and a ticked checkbox.
// Hover wins over selected while the pointer is on the row, so hover always looks the same.
export const TableRow = React.forwardRef<HTMLTableRowElement, TableRowProps>(
  ({ className, selected, ...props }, ref) => (
    <tr
      ref={ref}
      data-state={selected ? 'selected' : undefined}
      aria-selected={selected || undefined}
      className={cn(
        'group/row border-b border-border bg-table-row transition-colors last:border-b-0',
        'group-data-[striped]/table:even:bg-table-row-alternate',
        'data-[state=selected]:bg-table-row-selected group-data-[striped]/table:even:data-[state=selected]:bg-table-row-selected-alternate',
        'hover:bg-table-row-hover group-data-[striped]/table:even:hover:bg-table-row-hover',
        'data-[state=selected]:hover:bg-table-row-hover group-data-[striped]/table:even:data-[state=selected]:hover:bg-table-row-hover',
        className,
      )}
      {...props}
    />
  ),
);
TableRow.displayName = 'TableRow';

type Align = 'left' | 'right';

export interface TableHeadProps extends Omit<React.ThHTMLAttributes<HTMLTableCellElement>, 'align'> {
  align?: Align;
  /**
   * `col` (default) heads a column, in `TableHeader`. `row` heads a row: put it first in a `TableRow` in the body (e.g. the row's number or
   * name). A row header takes the oat background with `headerTone="oat"`, `table-row-header-selected` (the selected
   * fill with 5% `accent-soft-foreground`) when its row is selected, the row's hover colour, and the selected row's accent edge.
   */
  scope?: 'col' | 'row';
  /**
   * Draws the divider on the header's right edge. Row headers (`scope="row"`) always have it; set it on the column header above
   * them so the line runs the full height of the table.
   */
  divider?: boolean;
  /** Render the label as a sort button. Provide `sort` and `onSort`. */
  sortable?: boolean;
  sort?: 'none' | 'asc' | 'desc';
  onSort?: () => void;
  /** Narrow centred column for a select-all checkbox. */
  checkbox?: boolean;
  /** Drag handle rendered at the trailing edge of the header, e.g. for column resizing. Makes the cell `relative`. */
  resizer?: React.ReactNode;
}

const ariaSort = { none: 'none', asc: 'ascending', desc: 'descending' } as const;

// Figma: Table Header Row (28) › Table Header Cell — 40px, `ui/label` text; sortable cells show a caret.
export const TableHead = React.forwardRef<HTMLTableCellElement, TableHeadProps>(
  ({ className, align = 'left', sortable, sort = 'none', onSort, checkbox, resizer, scope = 'col', divider, children, ...props }, ref) => {
    const caret =
      sort === 'asc' ? <CaretUp size={16} aria-hidden className="shrink-0" /> : <CaretDown size={16} aria-hidden className="shrink-0" />;
    return (
      <th
        ref={ref}
        scope={scope}
        aria-sort={sortable ? ariaSort[sort] : undefined}
        className={cn(
          // The header is at least as tall as a row (h-11, 44px), so a header with a 16px label line matches a cell's 20px line plus padding.
          'h-11 border-b border-border text-ui-label whitespace-nowrap',
          'group-data-[header-tone=oat]/table:bg-table-header',
          (divider || scope === 'row') && 'border-r border-border',
          scope === 'row' && [
            // A row header sits in a body row: a cell's padding, and the row's hover and selected states over the oat.
            'py-1.5',
            'group-data-[state=selected]/row:bg-table-row-header-selected',
            'group-data-[striped]/table:group-even/row:group-data-[state=selected]/row:bg-table-row-header-selected-alternate',
            'group-hover/row:bg-table-row-hover',
            // ...and over the oat header tone, which is just as specific as plain hover.
            'group-data-[header-tone=oat]/table:group-hover/row:bg-table-row-hover',
            // Hover wins over selected: each selected rule has a hover rule just as specific.
            'group-data-[state=selected]/row:group-hover/row:bg-table-row-hover',
            'group-data-[striped]/table:group-even/row:group-data-[state=selected]/row:group-hover/row:bg-table-row-hover',
            'group-data-[state=selected]/row:first:border-l-2 group-data-[state=selected]/row:first:border-l-table-row-selected-edge',
          ],
          checkbox ? 'w-11 px-0 text-center' : scope === 'row' ? 'px-4' : 'px-4 py-3',
          align === 'right' ? 'text-right' : 'text-left',
          resizer && 'relative',
          className,
        )}
        {...props}
      >
        {sortable ? (
          <button
            type="button"
            onClick={onSort}
            className={cn('inline-flex items-center gap-1 rounded-xs', align === 'right' && 'flex-row-reverse')}
          >
            {children}
            {caret}
          </button>
        ) : checkbox ? (
          <div className="flex w-full items-center justify-center">{children}</div>
        ) : (
          children
        )}
        {resizer}
      </th>
    );
  },
);
TableHead.displayName = 'TableHead';

export interface TableCellProps extends Omit<React.TdHTMLAttributes<HTMLTableCellElement>, 'align'> {
  align?: Align;
  /** Secondary text colour (Figma: Type = Muted). */
  muted?: boolean;
  /** Narrow centred cell for a checkbox or radio. */
  checkbox?: boolean;
  /** Right-aligned cell for row actions; lays its children out in a row with 4px gaps. */
  actions?: boolean;
}

// Figma: Table Row (29) › Table Cell — 16px inline padding, 14/20 value. 44px tall like the header, content centred: only 6px above and
// below (not 12px), so a tag, a small button or an avatar fits in 44px without stretching the row. Taller content (wrapped text) still grows it.
export const TableCell = React.forwardRef<HTMLTableCellElement, TableCellProps>(
  ({ className, align = 'left', muted, checkbox, actions, children, ...props }, ref) => (
    <td
      ref={ref}
      className={cn(
        'h-11 text-body-small',
        'group-data-[state=selected]/row:first:border-l-2 group-data-[state=selected]/row:first:border-l-table-row-selected-edge',
        checkbox ? 'w-11 px-0 text-center' : actions ? 'px-4 py-1.5 text-right' : 'px-4 py-1.5',
        align === 'right' && 'text-right',
        muted ? 'text-secondary-muted-foreground' : 'text-surface-foreground',
        className,
      )}
      {...props}
    >
      {checkbox ? <div className="flex w-full items-center justify-center">{children}</div> : actions ? <div className="flex items-start justify-end gap-1">{children}</div> : children}
    </td>
  ),
);
TableCell.displayName = 'TableCell';

export interface TableCellTwoLinesProps extends React.HTMLAttributes<HTMLDivElement> {
  primary: React.ReactNode;
  secondary?: React.ReactNode;
  /** Leading avatar / image (Figma: Two Lines Avatar). */
  avatar?: React.ReactNode;
}

/** Primary + support text stack for a `TableCell` (Figma: Type = Two Lines / Option). Set the row/cell height to `h-14`. */
export const TableCellTwoLines = React.forwardRef<HTMLDivElement, TableCellTwoLinesProps>(function TableCellTwoLines(
  { primary, secondary, avatar, className, ...props },
  ref,
) {
  return (
    <div ref={ref} className={cn('flex items-center gap-2', className)} {...props}>
      {avatar}
      <div className="flex flex-col gap-0.5 whitespace-nowrap">
        <span className="text-ui-label text-surface-foreground">{primary}</span>
        {secondary && <span className="text-ui-caption text-secondary-muted-foreground">{secondary}</span>}
      </div>
    </div>
  );
});
TableCellTwoLines.displayName = 'TableCellTwoLines';
