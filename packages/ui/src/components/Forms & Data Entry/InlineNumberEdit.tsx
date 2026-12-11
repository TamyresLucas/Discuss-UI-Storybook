import * as React from 'react';
import { PencilSimple } from '@phosphor-icons/react';

import { cn } from '../../lib/utils';
import { NumberInput } from './NumberInput';

export interface InlineNumberEditProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /** Controlled value. Pair with `onValueChange`. */
  value?: number;
  defaultValue?: number;
  /** Called on every step or typed change while editing (the stepper saves as it goes). */
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Unit in the stepper and the accessible name, e.g. "minutes" (pass "minute" for 1 yourself). */
  unit?: string;
  /** Shorter unit shown after the value in read mode, e.g. "min". Defaults to `unit`. */
  readUnit?: string;
  /** Icon before the value in read mode, e.g. a clock. */
  icon?: React.ReactNode;
  /** `sm` is 24px tall in the caption style, muted, to sit beside a tag. Default matches `InlineEdit`. */
  size?: 'default' | 'sm';
  /** Accessible name for the read button and the stepper. Required: there is no visible label. */
  'aria-label': string;
  /** Not editable: the value reads as plain text, at full strength with the normal cursor, and hovering it shows no pencil or background. */
  disabled?: boolean;
}

// Not in Figma: InlineEdit's read state (transparent border, grey fill and a pencil on hover) for a number, opening a NumberInput stepper.
// A sibling of InlineEdit rather than a variant, because the value is a number and the editor is a stepper, not a text field.
// Editing ends on Enter, Escape or when focus leaves the stepper; changes are saved as they are made.
export const InlineNumberEdit = React.forwardRef<HTMLDivElement, InlineNumberEditProps>(
  (
    {
      className,
      value: valueProp,
      defaultValue = 0,
      onValueChange,
      min,
      max,
      step,
      unit,
      readUnit,
      icon,
      size = 'default',
      disabled,
      'aria-label': ariaLabel,
      ...props
    },
    ref,
  ) => {
    const [internal, setInternal] = React.useState(defaultValue);
    const value = valueProp ?? internal;
    const [editing, setEditing] = React.useState(false);
    const readRef = React.useRef<HTMLButtonElement>(null);
    const restoreFocus = React.useRef(false);

    React.useEffect(() => {
      if (!editing && restoreFocus.current) {
        restoreFocus.current = false;
        readRef.current?.focus();
      }
    }, [editing]);

    const sm = size === 'sm';
    const shownUnit = readUnit ?? unit;

    return (
      <div ref={ref} className={cn('inline-flex min-w-0', className)} {...props}>
        {editing ? (
          <div
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setEditing(false);
            }}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === 'Escape') {
                event.preventDefault();
                restoreFocus.current = true;
                setEditing(false);
              }
            }}
          >
            <NumberInput
              autoFocus
              aria-label={ariaLabel}
              value={value}
              min={min}
              max={max}
              step={step}
              unit={unit}
              onValueChange={(next) => {
                if (valueProp === undefined) setInternal(next);
                onValueChange?.(next);
              }}
            />
          </div>
        ) : (
          <button
            ref={readRef}
            type="button"
            disabled={disabled}
            aria-label={`${ariaLabel}: ${value}${unit ? ` ${unit}` : ''}${disabled ? '' : '. Edit'}`}
            onClick={() => setEditing(true)}
            className={cn(
              'group inline-flex min-w-0 items-center rounded-md border border-transparent outline-none transition-colors',
              'enabled:cursor-text enabled:hover:bg-secondary enabled:focus-visible:border-input-accent disabled:cursor-default',
              sm ? 'h-6 gap-1 px-2 text-ui-caption text-secondary-muted-foreground' : 'gap-2 px-3 py-1 text-ui-input-value text-surface-foreground',
            )}
          >
            {icon}
            <span className="tabular-nums">
              {value}
              {shownUnit ? ` ${shownUnit}` : ''}
            </span>
            {/* Disabled reads as plain text: no fade, the normal cursor and no pencil (the hover styles above are all `enabled:`). */}
            {!disabled && (
              <PencilSimple
                size={sm ? 14 : 16}
                aria-hidden
                className="shrink-0 text-secondary-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
              />
            )}
          </button>
        )}
      </div>
    );
  },
);
InlineNumberEdit.displayName = 'InlineNumberEdit';
