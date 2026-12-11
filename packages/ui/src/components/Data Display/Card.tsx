import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '../../lib/utils';

// Text in the card is the regular text colour (surface-foreground), not the plum it would inherit from the page.
const cardVariants = cva('flex w-full min-w-0 flex-col rounded-xl border bg-surface text-surface-foreground', {
  variants: {
    padding: {
      // The default: the card's sections bring their own padding (a header row, a body).
      none: 'p-0',
      md: 'gap-4 p-4',
      lg: 'gap-4 p-6',
    },
    tone: {
      default: 'border-border',
      // Selected, focused or proposed.
      selected: 'border-accent',
      // Something in the card blocks the user (a required field left empty).
      error: 'border-destructive',
    },
    interactive: {
      // A card that opens or edits something: it lifts while hovered or while something inside has focus.
      true: 'transition-shadow hover:shadow-lg focus-within:shadow-lg',
      false: '',
    },
  },
  defaultVariants: { padding: 'none', tone: 'default', interactive: false },
});

export interface CardProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof cardVariants> {}

// Not in Figma as its own frame: the bordered white card the question editor, summaries and chat cards share (shadcn Card, cut down to one container).
export const Card = React.forwardRef<HTMLDivElement, CardProps>(({ className, padding, tone, interactive, ...props }, ref) => (
  <div ref={ref} className={cn(cardVariants({ padding, tone, interactive }), className)} {...props} />
));
Card.displayName = 'Card';
