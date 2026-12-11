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
   * success foreground, kept words as they are. `whole` shows the old text struck through, then the new text after it, in the same
   * colours: the old text in the destructive foreground, the new one semibold in the success foreground, with no highlight.
   */
  mode?: 'words' | 'whole';
  /**
   * @deprecated Has no effect: `whole` mode always uses the colours of `words` mode (removed in the destructive foreground, added in the
   * success foreground, no highlight). Remove the prop; it will be deleted in the next major version.
   */
  tone?: 'accent' | 'success';
}

// Not in Figma: a before/after reading of a text change, for proposals and suggested rewrites. Text style and colour of kept words come from the caller (className).
export const DiffText = React.forwardRef<HTMLSpanElement, DiffTextProps>(
  // `tone` is taken out so it doesn't reach the DOM; it no longer changes anything.
  ({ before, after, mode = 'words', tone: _tone, className, ...props }, ref) => {
    const hasBefore = before.trim() !== '';
    if (mode === 'whole') {
      return (
        <span ref={ref} className={cn('block min-w-0 break-words whitespace-pre-line', className)} {...props}>
          {hasBefore && <s className="text-destructive-foreground">{before}</s>}
          {hasBefore && ' '}
          <span className="font-semibold text-success-foreground">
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
