import * as React from 'react';
import { Columns, DotsSixVertical, LockSimple, X } from '@phosphor-icons/react';

import { cn } from '../../lib/utils';
import { Button } from '../Buttons & Actions/Button';
import { Checkbox } from '../Forms & Data Entry/Checkbox';

export interface ColumnsPanelColumn {
  /** The column's id, the same one the table uses (e.g. a TanStack column id). */
  id: string;
  /** The column's name, shown in the list and read in the move and show/hide controls. */
  label: string;
  /** Whether the column is shown. */
  visible: boolean;
  /** A column that is always shown and stays where it is (e.g. the row's name): no handle, its checkbox ticked and disabled. */
  locked?: boolean;
  /** Content at the end of the row, such as a `Tag` saying where the column comes from ("Segment"). */
  badge?: React.ReactNode;
}

export interface ColumnsPanelProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  /** The table's columns, in their current order. */
  columns: ColumnsPanelColumn[];
  /** Called when a column's checkbox is ticked or cleared, with the column's id and its new state. */
  onVisibilityChange: (id: string, visible: boolean) => void;
  /** Called with every column id in the new order after a drag or a keyboard move. */
  onOrderChange: (order: string[]) => void;
  /** Shows a close button in the header; called when it is pressed. */
  onClose?: () => void;
  /** The panel's heading; it also names the panel for screen readers. */
  title?: React.ReactNode;
  /** A line of help above the list. */
  description?: React.ReactNode;
}

/**
 * Moves the column at `from` to `to`. Locked columns never move, and nothing moves past one: the move is refused
 * (returns `null`) when `to` is out of range or any column from `from` to `to` is locked.
 */
function move(columns: ColumnsPanelColumn[], from: number, to: number): ColumnsPanelColumn[] | null {
  if (from === to || to < 0 || to >= columns.length) return null;
  const [low, high] = from < to ? [from, to] : [to, from];
  if (columns.slice(low, high + 1).some((column) => column.locked)) return null;
  const next = columns.slice();
  const [column] = next.splice(from, 1);
  next.splice(to, 0, column as ColumnsPanelColumn);
  return next;
}

// Figma: Respondents — Columns panel open (942:6671). A 340px side panel next to a table: a 52px header, a help line, then one 36px row per column
// with a drag handle, a checkbox, the name (up to two lines) and an optional badge. A locked column has a lock instead of a handle and a muted plum row and checkbox.
export const ColumnsPanel = React.forwardRef<HTMLElement, ColumnsPanelProps>(
  (
    {
      className,
      columns,
      onVisibilityChange,
      onOrderChange,
      onClose,
      title = 'Columns',
      description = 'Tick to show a column; drag to move it.',
      ...props
    },
    ref,
  ) => {
    const headingId = React.useId();
    const idPrefix = React.useId();
    const [dragIndex, setDragIndex] = React.useState<number | null>(null);
    const [announcement, setAnnouncement] = React.useState('');
    const handles = React.useRef(new Map<string, HTMLButtonElement>());
    const refocus = React.useRef<string | null>(null);

    // After a keyboard move the row re-renders in its new place; keep focus on its handle so the arrows can keep moving it.
    React.useEffect(() => {
      if (refocus.current) {
        handles.current.get(refocus.current)?.focus();
        refocus.current = null;
      }
    });

    const reorder = (from: number, to: number) => {
      const next = move(columns, from, to);
      const column = columns[from];
      if (!next || !column) return;
      refocus.current = column.id;
      setAnnouncement(`${column.label} moved to position ${to + 1} of ${columns.length}`);
      onOrderChange(next.map((c) => c.id));
    };

    return (
      <aside
        ref={ref}
        aria-labelledby={headingId}
        className={cn('flex h-full w-85 flex-col border-l border-border bg-surface text-surface-foreground', className)}
        {...props}
      >
        <div className="flex min-h-13 shrink-0 items-center justify-between border-b border-border py-2 pl-5 pr-3">
          <h2 id={headingId} className="flex items-center gap-2 text-body-small font-semibold">
            <Columns size={16} aria-hidden />
            {title}
          </h2>
          {onClose && (
            <Button variant="ghost" size="icon-sm" aria-label="Close" onClick={onClose}>
              <X size={16} aria-hidden />
            </Button>
          )}
        </div>
        <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-4 py-3">
          {description && <p className="flex min-h-6 items-center text-body-xs font-normal text-secondary-muted-foreground">{description}</p>}
          <ul className="flex flex-col">
            {columns.map((column, index) => {
              const checkboxId = `${idPrefix}-${column.id}`;
              const movable = !column.locked;
              return (
                <li
                  key={column.id}
                  draggable={movable || undefined}
                  onDragStart={movable ? () => setDragIndex(index) : undefined}
                  onDragOver={(event) => event.preventDefault()}
                  onDrop={() => {
                    if (dragIndex !== null) reorder(dragIndex, index);
                    setDragIndex(null);
                  }}
                  onDragEnd={() => setDragIndex(null)}
                  className={cn('flex min-h-9 items-center gap-1', dragIndex === index && 'opacity-50')}
                >
                  {movable ? (
                    <button
                      type="button"
                      ref={(el) => {
                        if (el) handles.current.set(column.id, el);
                        else handles.current.delete(column.id);
                      }}
                      aria-label={`Move ${column.label}, position ${index + 1} of ${columns.length}. Use the up and down arrow keys to move.`}
                      onKeyDown={(event) => {
                        if (event.key === 'ArrowUp') {
                          event.preventDefault();
                          reorder(index, index - 1);
                        } else if (event.key === 'ArrowDown') {
                          event.preventDefault();
                          reorder(index, index + 1);
                        }
                      }}
                      className="inline-flex h-8 w-6 shrink-0 cursor-grab items-center justify-center rounded-sm text-secondary-muted-foreground hover:text-surface-foreground"
                    >
                      <DotsSixVertical size={16} aria-hidden />
                    </button>
                  ) : (
                    <span className="inline-flex h-8 w-6 shrink-0 items-center justify-center text-muted-foreground">
                      <LockSimple size={12} aria-label="Locked" />
                    </span>
                  )}
                  {/* A locked row is disabled, so it uses only muted plum tokens, never the accent: an orchid tint would read as selected. */}
                  <div
                    className={cn(
                      'flex min-h-9 min-w-0 flex-1 items-center gap-4 rounded-sm py-1 pl-1 pr-2',
                      column.locked && 'bg-muted-soft',
                    )}
                  >
                    <span className="flex size-6 shrink-0 items-center justify-center">
                      <Checkbox
                        id={checkboxId}
                        checked={column.locked ? true : column.visible}
                        disabled={column.locked}
                        className={
                          column.locked
                            ? 'disabled:opacity-100 data-[state=checked]:border-input-muted data-[state=checked]:bg-input-muted'
                            : undefined
                        }
                        onCheckedChange={(checked) => onVisibilityChange(column.id, checked === true)}
                      />
                    </span>
                    <label htmlFor={checkboxId} className={cn('min-w-0 flex-1 text-body-small line-clamp-2', !column.locked && 'cursor-pointer')}>
                      {column.label}
                    </label>
                    {column.badge && <span className="shrink-0">{column.badge}</span>}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
        <span role="status" aria-live="polite" className="sr-only">
          {announcement}
        </span>
      </aside>
    );
  },
);
ColumnsPanel.displayName = 'ColumnsPanel';
