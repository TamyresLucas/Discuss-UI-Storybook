import * as React from 'react';
import { ArrowUp } from '@phosphor-icons/react';
import { Popover as PopoverPrimitive } from 'radix-ui';

import { cn } from '../../lib/utils';
import { Button } from '../Buttons & Actions/Button';

type Rect = Pick<DOMRect, 'x' | 'y' | 'top' | 'left' | 'right' | 'bottom' | 'width' | 'height'>;

export interface SelectionCommentProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Called with the comment (may be empty) when the user presses send or Enter. The popover then closes. */
  onSubmit: (comment: string) => void;
  /**
   * Send stays disabled (outlined, as `ChatInput`'s send) until a comment is typed, and `onSubmit` gets the trimmed comment.
   * Off by default: an empty comment can be sent.
   */
  requireComment?: boolean;
  /**
   * Where to anchor when there is no trigger element, e.g. a text selection:
   * `() => window.getSelection()!.getRangeAt(0).getBoundingClientRect()`.
   * A function is read each time the popover positions itself.
   */
  anchorRect?: Rect | (() => Rect) | null;
  /** Trigger element (e.g. an "Ask AI" button). Clicking it toggles the popover. */
  children?: React.ReactElement;
  placeholder?: string;
  /** Accessible name of the popover and its comment field. */
  'aria-label'?: string;
  sendLabel?: string;
  side?: 'top' | 'right' | 'bottom' | 'left';
  align?: 'start' | 'center' | 'end';
  sideOffset?: number;
  className?: string;
}

const emptyRect: Rect = { x: 0, y: 0, top: 0, left: 0, right: 0, bottom: 0, width: 0, height: 0 };

/**
 * A small popover with a one-line "Add a comment" field and a send button, anchored to a
 * trigger element or to a rectangle (a text selection). Escape or a click outside closes it.
 * It holds no logic about what was selected: the app decides where to offer it and what to do with the comment.
 */
export function SelectionComment({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  onSubmit,
  requireComment = false,
  anchorRect,
  children,
  placeholder = 'Add a comment',
  'aria-label': ariaLabel = 'Comment',
  sendLabel = 'Send',
  side = 'bottom',
  align = 'start',
  sideOffset = 6,
  className,
}: SelectionCommentProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen);
  const [comment, setComment] = React.useState('');
  const open = openProp ?? internalOpen;
  const blocked = requireComment && comment.trim() === '';
  const rectRef = React.useRef(anchorRect);
  React.useLayoutEffect(() => {
    rectRef.current = anchorRect;
  }, [anchorRect]);
  const virtualRef = React.useRef({
    getBoundingClientRect: () => {
      const rect = rectRef.current;
      const value = typeof rect === 'function' ? rect() : rect;
      return (value ?? emptyRect) as DOMRect;
    },
  });

  const setOpen = (next: boolean) => {
    if (!next) setComment('');
    setInternalOpen(next);
    onOpenChange?.(next);
  };

  return (
    <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
      {anchorRect != null && <PopoverPrimitive.Anchor virtualRef={virtualRef} />}
      {children && <PopoverPrimitive.Trigger asChild>{children}</PopoverPrimitive.Trigger>}
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          side={side}
          align={align}
          sideOffset={sideOffset}
          collisionPadding={8}
          aria-label={ariaLabel}
          style={{ zIndex: 'var(--sys-z-30)' }}
          className={cn('w-80 rounded-full border border-border bg-popover p-1.5 text-popover-foreground shadow-md', className)}
        >
          <form
            className="flex min-h-10 items-center gap-2 rounded-full border border-border bg-surface py-1 pr-1 pl-3 focus-within:border-input-accent"
            onSubmit={(event) => {
              event.preventDefault();
              if (blocked) return;
              onSubmit(requireComment ? comment.trim() : comment);
              setOpen(false);
            }}
          >
            <input
              aria-label={ariaLabel}
              value={comment}
              placeholder={placeholder}
              onChange={(event) => setComment(event.target.value)}
              className="min-w-0 flex-1 bg-transparent text-body-small text-surface-foreground outline-none placeholder:text-muted-foreground"
            />
            <Button
              type="submit"
              variant={blocked ? 'outline' : 'default'}
              size="icon-sm"
              aria-label={sendLabel}
              disabled={blocked}
              className={cn('rounded-full', blocked && 'disabled:opacity-100 disabled:border-border disabled:text-muted-foreground')}
            >
              <ArrowUp size={14} aria-hidden />
            </Button>
          </form>
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}
SelectionComment.displayName = 'SelectionComment';
