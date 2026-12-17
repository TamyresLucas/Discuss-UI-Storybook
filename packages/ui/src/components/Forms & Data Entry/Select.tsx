import * as React from 'react';
import { CaretDown } from '@phosphor-icons/react';
import { Select as SelectPrimitive } from 'radix-ui';

import { cn } from '../../lib/utils';

export const Select = SelectPrimitive.Root;
export const SelectValue = SelectPrimitive.Value;
export const SelectGroup = SelectPrimitive.Group;

const CheckIcon = () => (
  <svg width="10" height="8" viewBox="0 0 10 8" fill="none" aria-hidden="true">
    <path d="M1 4L3.5 6.5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export interface SelectTriggerProps extends React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger> {
  /** Leading icon (Figma: "With label = No" shows a gear). */
  icon?: React.ReactNode;
  /** `md` (default) is 40px tall. `sm` is 32px with 14px text, the height of a small button: use it inside table rows and other dense UI. */
  size?: 'md' | 'sm';
}

// Figma: Select / Dropdown (22) — 40px, 8px radius; the open ("select") state takes the accent border. Small matches Button `sm`: 32px,
// 6px radius, 14px value.
export const SelectTrigger = React.forwardRef<React.ElementRef<typeof SelectPrimitive.Trigger>, SelectTriggerProps>(
  ({ className, children, icon, size = 'md', ...props }, ref) => (
    <SelectPrimitive.Trigger
      ref={ref}
      className={cn(
        'flex w-full items-center border border-input-muted bg-surface text-left text-surface-foreground transition-colors',
        size === 'sm' ? 'h-8 gap-1.5 rounded-sm px-2.5 py-1.5 text-body-small' : 'h-10 gap-2 rounded-md px-3 py-2 text-ui-input-value',
        'hover:border-input-accent data-[state=open]:border-input-accent',
        'disabled:cursor-not-allowed disabled:opacity-50',
        'data-[placeholder]:text-muted-foreground',
        className,
      )}
      {...props}
    >
      {icon && <span className="flex shrink-0 text-surface-foreground">{icon}</span>}
      <span className="min-w-0 flex-1 truncate">{children}</span>
      <SelectPrimitive.Icon className="shrink-0 text-surface-foreground">
        <CaretDown size={16} aria-hidden />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  ),
);
SelectTrigger.displayName = 'SelectTrigger';

export type SelectContentProps = React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content>;

export const SelectContent = React.forwardRef<React.ElementRef<typeof SelectPrimitive.Content>, SelectContentProps>(
  ({ className, children, position = 'popper', ...props }, ref) => (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        ref={ref}
        position={position}
        // Tailwind has no --z-* theme namespace (it's a fixed static scale,
        // not theme-driven) and Radix's trigger-width variable is layout
        // data, not a design value — both are the rare case DESIGN_TOKENS.md
        // allows raw var() consumption via inline style rather than a
        // Tailwind class, arbitrary-value bracket syntax included.
        style={{
          zIndex: 'var(--sys-z-40)',
          width: position === 'popper' ? 'var(--radix-select-trigger-width)' : undefined,
        }}
        className={cn(
          'overflow-hidden rounded-lg border border-border bg-popover text-popover-foreground shadow-md',
          className,
        )}
        {...props}
      >
        {/* 4px (space-1) between options, so adjacent fills (selected, hover) never touch. */}
        <SelectPrimitive.Viewport className="flex flex-col gap-1 p-1">{children}</SelectPrimitive.Viewport>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  ),
);
SelectContent.displayName = 'SelectContent';

export type SelectItemProps = React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>;

export const SelectItem = React.forwardRef<React.ElementRef<typeof SelectPrimitive.Item>, SelectItemProps>(
  ({ className, children, ...props }, ref) => (
    <SelectPrimitive.Item
      ref={ref}
      className={cn(
        'relative flex cursor-default items-center gap-2 rounded-sm py-2 pr-8 pl-2 text-sm text-popover-foreground select-none',
        'outline-none data-[highlighted]:bg-accent-soft data-[highlighted]:text-accent-soft-foreground data-[state=unchecked]:data-[highlighted]:text-accent-soft-foreground',
        // Selected: the side panel navigation's selected fill (secondary/oat with overlay-dark-5 over it) and the regular surface-foreground text in semibold. Not selected: secondary-muted-foreground, the support-text colour.
        'data-[state=unchecked]:text-secondary-muted-foreground data-[state=checked]:bg-secondary data-[state=checked]:bg-linear-to-r data-[state=checked]:from-overlay-dark-5 data-[state=checked]:to-overlay-dark-5 data-[state=checked]:text-surface-foreground data-[state=checked]:font-semibold',
        // Hovering a selected option still shows the orchid hover.
        'data-[state=checked]:data-[highlighted]:bg-accent-soft data-[state=checked]:data-[highlighted]:bg-none data-[state=checked]:data-[highlighted]:text-accent-soft-foreground',
        className,
      )}
      {...props}
    >
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      {/* The check mark sits on the right, as in DropdownMenu. */}
      <span className="absolute right-2 flex h-4 w-4 items-center justify-center">
        <SelectPrimitive.ItemIndicator>
          <CheckIcon />
        </SelectPrimitive.ItemIndicator>
      </span>
    </SelectPrimitive.Item>
  ),
);
SelectItem.displayName = 'SelectItem';
