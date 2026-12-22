import * as React from 'react';

import { cn } from '../../lib/utils';
import { Field, fieldSurfaceClasses, type FieldStatus } from './Field';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Border/message state. `error` also sets `aria-invalid`. */
  status?: FieldStatus;
  /**
   * `md` (default) is 40px tall. `sm` is 32px with 14px text (16px on touch screens, so iOS does not zoom in on focus), the height of a small button: use it inside table rows and other dense UI.
   */
  size?: 'md' | 'sm';
  /** Convenience: renders a Field (label + helper/status message) around the input. */
  label?: React.ReactNode;
  description?: React.ReactNode;
  message?: React.ReactNode;
}

// Figma: Text Input (19) — 40px tall, 12px inline padding, 8px radius, 16px value. Small matches Button `sm`: 32px, 10px inline padding,
// 6px radius, 14px value. On a coarse pointer (touch) small's value is 16px too: iOS Safari zooms the page into any field
// under 16px when it gets focus.
const inputClasses = (status: FieldStatus | undefined, size: InputProps['size'], className?: string) =>
  cn(
    'flex w-full placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50',
    size === 'sm' ? 'h-8 rounded-sm px-2.5 py-1.5 text-body-small pointer-coarse:text-ui-input-value' : 'h-10 rounded-md px-3 py-2 text-ui-input-value',
    fieldSurfaceClasses(status),
    className,
  );

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, status = 'default', size = 'md', label, description, message, id, ...props }, ref) => {
    if (label == null && description == null && message == null) {
      return (
        <input
          ref={ref}
          id={id}
          aria-invalid={status === 'error' ? true : undefined}
          className={inputClasses(status, size, className)}
          {...props}
        />
      );
    }
    return (
      <Field label={label} description={description} message={message} status={status} id={id}>
        {(control) => <input ref={ref} className={inputClasses(status, size, className)} {...control} {...props} />}
      </Field>
    );
  },
);
Input.displayName = 'Input';
