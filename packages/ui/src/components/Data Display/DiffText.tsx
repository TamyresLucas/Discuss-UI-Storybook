import * as React from 'react';

import { cn } from '../../lib/utils';
import { wordDiff } from '../../lib/wordDiff';

export interface DiffTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** The text as it is now. Empty for something new: only `after` shows. */
  before: string;
  /** The text proposed in its place. */
  after: string;
  /**
   * `words` (default) marks only what changes, inline: removed words struck through in the destructive foreground, added words in the
   * success foreground, kept words as they are. `whole` shows the old text struck through, then the new text after it.
   */
  mode?: 'words' | 'whole';
  /**
   * `whole` mode only. `accent` (default): the old text struck in the destructive foreground, the new one semibold in the accent foreground.
   * `success`: the old text struck in grey, the new one semibold in the success colour on a soft highlight.
   */
  tone?: 'accent' | 'success';
}

// Not in Figma: a before/after reading of a text change, for proposals and suggested rewrites. Text style and colour of kept words come from the caller (className).
export const DiffText = React.forwardRef<HTMLSpanElement, DiffTextProps>(
  ({ before, after, mode = 'words', tone = 'accent', className, ...props }, ref) => {
    const hasBefore = before.trim() !== '';
    if (mode === 'whole') {
      const success = tone === 'success';
      return (
        <span ref={ref} className={cn('block min-w-0 break-words whitespace-pre-line', className)} {...props}>
          {hasBefore && <s className={success ? 'text-muted-foreground' : 'text-destructive-foreground'}>{before}</s>}
          {hasBefore && ' '}
          <span className={success ? 'rounded-xs bg-success-soft px-0.5 font-semibold text-success-soft-foreground' : 'font-semibold text-accent-foreground'}>
            {after}
          </span>
        </span>
      );
    }
    return (
      <span ref={ref} className={cn('block whitespace-pre-line', className)} aria-label={`Proposed: ${after}. Now: ${before}.`} {...props}>
        {wordDiff(before, after).map((p, i) => (
          <span key={i}>
            {p.space ? ' ' : ''}
            {p.kind === 'del' ? (
              <del className="text-destructive-foreground">{p.text}</del>
            ) : p.kind === 'ins' ? (
              <ins className="text-success-foreground no-underline">{p.text}</ins>
            ) : (
              p.text
            )}
          </span>
        ))}
      </span>
    );
  },
);
DiffText.displayName = 'DiffText';
