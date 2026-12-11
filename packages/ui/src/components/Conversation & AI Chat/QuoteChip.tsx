import * as React from 'react';
import { ArrowBendUpLeft, X } from '@phosphor-icons/react';

import { cn } from '../../lib/utils';
import { Button } from '../Buttons & Actions/Button';
import { Badge } from '../Tags & Badges/Badge';

export interface QuoteChipProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The referenced item's name or the selected text. Shown in quotes, on one line, cut with an ellipsis. */
  quote: string;
  /** Shows the "With reply" tag: the user wrote a comment about the quote. */
  hasComment?: boolean;
  /** Shows the remove (X) button. */
  onRemove?: () => void;
  removeLabel?: string;
  /** Text of the tag shown when `hasComment` is true. */
  commentLabel?: string;
}

/**
 * A quoted reference that sits above the `ChatInput` text (pass several in `quotes`; they stack).
 * Follows the quoted-reply pattern: reply arrow, the quote, an optional "With reply" tag and a remove button.
 */
export const QuoteChip = React.forwardRef<HTMLDivElement, QuoteChipProps>(
  ({ className, quote, hasComment, onRemove, removeLabel = 'Remove quote', commentLabel = 'With reply', ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'flex w-full min-w-0 items-center gap-2 rounded-md border border-border bg-background py-1 pr-1 pl-2.5 text-body-small text-surface-foreground',
        !onRemove && 'pr-2.5',
        className,
      )}
      {...props}
    >
      <ArrowBendUpLeft size={16} aria-hidden className="shrink-0 text-muted-foreground" />
      <span className="min-w-0 flex-1 truncate" title={quote}>
        “{quote}”
      </span>
      {hasComment && (
        // The oat (secondary) Badge, like other neutral tags.
        <Badge type="secondary" className="shrink-0">
          {commentLabel}
        </Badge>
      )}
      {onRemove && (
        <Button type="button" variant="ghost" size="icon-sm" aria-label={removeLabel} onClick={onRemove} className="size-6 shrink-0">
          <X size={14} aria-hidden />
        </Button>
      )}
    </div>
  ),
);
QuoteChip.displayName = 'QuoteChip';
