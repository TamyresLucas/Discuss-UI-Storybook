import * as React from 'react';
import { Drawer as DrawerPrimitive } from 'vaul';

import { cn } from '../../lib/utils';

/**
 * A panel that slides up from the bottom of the screen, for a phone: a list of choices, a short form, actions. Built on vaul (which wraps Radix Dialog), as
 * shadcn's Drawer: focus is trapped, Escape or a tap on the scrim closes it, and it can be swiped down. Same scrim as Dialog.
 */
export const Drawer = DrawerPrimitive.Root;

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { asChild?: boolean };

export const DrawerTrigger: React.ForwardRefExoticComponent<ButtonProps & React.RefAttributes<HTMLButtonElement>> = DrawerPrimitive.Trigger;
export const DrawerClose: React.ForwardRefExoticComponent<ButtonProps & React.RefAttributes<HTMLButtonElement>> = DrawerPrimitive.Close;

export type DrawerContentProps = React.HTMLAttributes<HTMLDivElement>;

export const DrawerContent: React.ForwardRefExoticComponent<DrawerContentProps & React.RefAttributes<HTMLDivElement>> = React.forwardRef<HTMLDivElement, DrawerContentProps>(({ className, children, style, ...props }, ref) => (
  <DrawerPrimitive.Portal>
    <DrawerPrimitive.Overlay style={{ zIndex: 'var(--sys-z-30)' }} className="fixed inset-0 bg-primary/30" />
    <DrawerPrimitive.Content
      ref={ref}
      style={{ zIndex: 'var(--sys-z-30)', ...style }}
      className={cn(
        // Never taller than the screen less 96px, so the page behind still shows at the top.
        'fixed inset-x-0 bottom-0 flex max-h-[calc(100dvh-var(--sys-space-24))] flex-col rounded-t-xl border-t border-border bg-surface shadow-lg outline-none',
        className,
      )}
      {...props}
    >
      <div className="mx-auto mt-3 h-1.5 w-12 shrink-0 rounded-full bg-border" aria-hidden data-slot="drawer-handle" />
      {children}
    </DrawerPrimitive.Content>
  </DrawerPrimitive.Portal>
));
DrawerContent.displayName = 'DrawerContent';

export const DrawerHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('flex flex-col gap-1 px-4 pt-4 pb-2', className)} {...props} />
));
DrawerHeader.displayName = 'DrawerHeader';

export const DrawerTitle: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLHeadingElement> & React.RefAttributes<HTMLHeadingElement>> = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <DrawerPrimitive.Title ref={ref} className={cn('text-lg leading-6 font-semibold text-surface-foreground', className)} {...props} />
));
DrawerTitle.displayName = 'DrawerTitle';

export const DrawerDescription: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLParagraphElement> & React.RefAttributes<HTMLParagraphElement>> = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <DrawerPrimitive.Description ref={ref} className={cn('text-body-small text-secondary-muted-foreground', className)} {...props} />
));
DrawerDescription.displayName = 'DrawerDescription';

/** The drawer's content, scrolling when it is taller than the drawer. */
export const DrawerBody = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-4 py-2', className)} {...props} />
));
DrawerBody.displayName = 'DrawerBody';

/** Actions, stacked full width; its bottom padding clears a phone's home indicator. */
export const DrawerFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, style, ...props }, ref) => (
  <div
    ref={ref}
    style={{ paddingBottom: 'max(var(--sys-space-4), env(safe-area-inset-bottom))', ...style }}
    className={cn('flex flex-col gap-2 px-4 pt-2', className)}
    {...props}
  />
));
DrawerFooter.displayName = 'DrawerFooter';
