import * as React from 'react';
import { Check, Minus } from '@phosphor-icons/react';
import { Checkbox as CheckboxPrimitive } from 'radix-ui';

import { cn } from '../../lib/utils';
import { Label } from './Label';

export type CheckboxProps = React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>;

// Figma: Checkbox (21) — muted border at rest; accent fill when checked or indeterminate (accent foreground inside a table).
export const Checkbox = React.forwardRef<React.ElementRef<typeof CheckboxPrimitive.Root>, CheckboxProps>(
  ({ className, ...props }, ref) => (
    <CheckboxPrimitive.Root
      ref={ref}
      className={cn(
        'peer inline-flex size-4 shrink-0 items-center justify-center rounded-xxs border-2 border-input bg-surface transition-colors',
        // Checked or indeterminate: the accent fill across the app. Inside a Table (`data-slot="table"`) the darker accent foreground,
        // so a ticked row stands out against the light plum selected-row fill.
        'data-[state=checked]:border-accent data-[state=checked]:bg-accent data-[state=checked]:text-label',
        'data-[state=indeterminate]:border-accent data-[state=indeterminate]:bg-accent data-[state=indeterminate]:text-label',
        'in-data-[slot=table]:data-[state=checked]:border-accent-foreground in-data-[slot=table]:data-[state=checked]:bg-accent-foreground',
        'in-data-[slot=table]:data-[state=indeterminate]:border-accent-foreground in-data-[slot=table]:data-[state=indeterminate]:bg-accent-foreground',
        // Disabled: muted plum, never a faded accent (an orchid tint reads as selected). A muted plum border; ticked, a muted plum fill too.
        // Listed last, and repeated with the table variant, so it wins over the accent fills above.
        'disabled:cursor-not-allowed disabled:border-input-muted',
        'disabled:data-[state=checked]:border-input-muted disabled:data-[state=checked]:bg-input-muted',
        'disabled:data-[state=indeterminate]:border-input-muted disabled:data-[state=indeterminate]:bg-input-muted',
        'in-data-[slot=table]:disabled:data-[state=checked]:border-input-muted in-data-[slot=table]:disabled:data-[state=checked]:bg-input-muted',
        'in-data-[slot=table]:disabled:data-[state=indeterminate]:border-input-muted in-data-[slot=table]:disabled:data-[state=indeterminate]:bg-input-muted',
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator className="flex items-center justify-center text-current">
        {props.checked === 'indeterminate' ? <Minus size={12} weight="bold" aria-hidden /> : <Check size={12} weight="bold" aria-hidden />}
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  ),
);
Checkbox.displayName = 'Checkbox';

export interface CheckboxFieldProps extends CheckboxProps {
  label: React.ReactNode;
  /** Secondary line under the label. */
  description?: React.ReactNode;
}

/** Checkbox with its label (and optional description) laid out per Figma. */
export const CheckboxField = React.forwardRef<React.ElementRef<typeof CheckboxPrimitive.Root>, CheckboxFieldProps>(
  ({ label, description, id, className, disabled, ...props }, ref) => {
    const generatedId = React.useId();
    const controlId = id ?? generatedId;
    const descriptionId = `${controlId}-description`;
    return (
      <div
        className={cn('flex gap-2', description ? 'items-start pt-0.5' : 'items-center', className)}
      >
        <Checkbox
          ref={ref}
          id={controlId}
          disabled={disabled}
          aria-describedby={description ? descriptionId : undefined}
          className={description ? 'mt-0.5' : undefined}
          {...props}
        />
        <div className="flex flex-col gap-0.5">
          {/* Disabled: muted text rather than fading the whole field. */}
          <Label htmlFor={controlId} className={cn(!description && 'font-normal leading-5', disabled && 'text-muted-foreground')}>
            {label}
          </Label>
          {description && (
            <p id={descriptionId} className="text-xs text-secondary-muted-foreground">
              {description}
            </p>
          )}
        </div>
      </div>
    );
  },
);
CheckboxField.displayName = 'CheckboxField';
