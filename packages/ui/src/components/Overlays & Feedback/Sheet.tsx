import * as React from 'react';
import { X } from '@phosphor-icons/react';
import { Dialog as SheetPrimitive } from 'radix-ui';

import { cn } from '../../lib/utils';
import { Button } from '../Buttons & Actions/Button';

/**
 * A panel that slides in from the left or right edge, the full height of the screen: navigation, a list to pick from, details or settings beside the page.
 * Built on Radix Dialog, as shadcn's Sheet: focus is trapped, Escape or a click outside closes it. No dark scrim: the page stays as it is and a drop shadow
 * separates the panel from it (Tamy, 2026-12-17).
 */
export const Sheet = SheetPrimitive.Root;
export const SheetTrigger = SheetPrimitive.Trigger;
export const SheetClose = SheetPrimitive.Close;

export type SheetSide = 'left' | 'right';

export interface SheetContentProps extends React.ComponentPropsWithoutRef<typeof SheetPrimitive.Content> {
  /** The edge it slides in from. Defaults to `right`. */
  side?: SheetSide;
  /** Label for the corner close button. */
  closeLabel?: string;
  /** Hide the corner close button. */
  hideClose?: boolean;
}

const SIDE: Record<SheetSide, string> = {
  left: 'left-0 border-r motion-safe:animate-sheet-in-left',
  right: 'right-0 border-l motion-safe:animate-sheet-in-right',
};

export const SheetContent = React.forwardRef<React.ElementRef<typeof SheetPrimitive.Content>, SheetContentProps>(
  ({ className, children, side = 'right', closeLabel = 'Close', hideClose, ...props }, ref) => (
    <SheetPrimitive.Portal>
      {/* Invisible: it only catches the click outside that closes the sheet. */}
      <SheetPrimitive.Overlay style={{ zIndex: 'var(--sys-z-30)' }} className="fixed inset-0 bg-transparent" />
      <SheetPrimitive.Content
        ref={ref}
        data-side={side}
        style={{ zIndex: 'var(--sys-z-30)' }}
        className={cn(
          // 384px wide, never wider than the screen less 48px, so the page behind still shows.
          'fixed inset-y-0 flex w-96 max-w-[calc(100%-var(--sys-space-12))] flex-col border-border bg-surface shadow-2xl outline-none',
          SIDE[side],
          className,
        )}
        {...props}
      >
        {children}
        {!hideClose && (
          <SheetPrimitive.Close asChild>
            <Button variant="ghost" size="icon-sm" aria-label={closeLabel} className="absolute top-4 right-4">
              <X size={16} aria-hidden />
            </Button>
          </SheetPrimitive.Close>
        )}
      </SheetPrimitive.Content>
    </SheetPrimitive.Portal>
  ),
);
SheetContent.displayName = 'SheetContent';

export const SheetHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('flex flex-col gap-1.5 border-b border-border px-4 py-4 pr-14', className)} {...props} />
));
SheetHeader.displayName = 'SheetHeader';

/** As tall as the corner close button (32px) and centred in that height, so a one-line title lines up with the X. */
export const SheetTitle = React.forwardRef<React.ElementRef<typeof SheetPrimitive.Title>, React.ComponentPropsWithoutRef<typeof SheetPrimitive.Title>>(
  ({ className, ...props }, ref) => <SheetPrimitive.Title ref={ref} className={cn('min-h-8 content-center text-lg leading-6 font-semibold text-surface-foreground', className)} {...props} />,
);
SheetTitle.displayName = 'SheetTitle';

export const SheetDescription = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Description>
>(({ className, ...props }, ref) => <SheetPrimitive.Description ref={ref} className={cn('text-body-small text-secondary-muted-foreground', className)} {...props} />);
SheetDescription.displayName = 'SheetDescription';

/** The sheet's content, scrolling when it is taller than the screen. */
export const SheetBody = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto p-2', className)} {...props} />
));
SheetBody.displayName = 'SheetBody';

export const SheetFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('flex items-center justify-end gap-3 border-t border-border px-4 py-4', className)} {...props} />
));
SheetFooter.displayName = 'SheetFooter';
