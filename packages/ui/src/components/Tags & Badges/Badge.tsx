import * as React from 'react';
import { Check, Copy, DotsSixVertical, RadioButton } from '@phosphor-icons/react';
import { cva } from 'class-variance-authority';

import { cn } from '../../lib/utils';

// Figma: Role Tag (41), now the system Badge. 24px chip; `interactable` reveals a drag handle on hover.
const roleTagVariants = cva(
  'group inline-flex h-6 items-center whitespace-nowrap rounded-sm py-1 text-ui-caption transition-colors',
  {
    variants: {
      type: {
        primary: 'bg-primary-soft px-2.5 text-primary-soft-foreground',
        secondary:
          'bg-secondary bg-linear-to-r from-overlay-dark-5 to-overlay-dark-5 px-2.5 text-secondary-muted-foreground',
        question: 'gap-1 bg-primary-soft pl-1 pr-2.5 text-plum-500',
        interactable: 'gap-1 pl-2.5 pr-2.5 hover:pl-1',
        id: 'gap-1 bg-secondary bg-linear-to-r from-overlay-dark-5 to-overlay-dark-5 px-2.5 tabular-nums text-surface-foreground',
        count:
          'min-w-6 justify-center rounded-full bg-secondary bg-linear-to-r from-overlay-dark-5 to-overlay-dark-5 px-2 tabular-nums text-surface-foreground',
      },
      selected: { true: '', false: '' },
    },
    compoundVariants: [
      {
        type: 'interactable',
        selected: false,
        className:
          'bg-secondary bg-linear-to-r from-overlay-dark-5 to-overlay-dark-5 text-surface-foreground',
      },
      { type: 'interactable', selected: true, className: 'bg-accent-soft text-accent-foreground' },
    ],
    defaultVariants: { type: 'primary', selected: false },
  },
);

export interface BadgeProps extends Omit<React.HTMLAttributes<HTMLElement>, 'onClick'> {
  /**
   * `id` prefixes the content with a muted "ID" label (children is the identifier); `count` is a round pill for a number.
   */
  type?: 'primary' | 'secondary' | 'question' | 'interactable' | 'id' | 'count';
  /** Pressed state for `interactable` tags. */
  selected?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  /**
   * Adds a ghost button at the end that copies this value to the clipboard, then turns the badge to the success colours with a check for two seconds. For an ID or a code; ignored by `interactable`, which is a
   * button itself.
   */
  copyValue?: string;
  /** Accessible name of the copy button. Defaults to "Copy" and the value. */
  copyLabel?: string;
  /** Announced to screen readers once the value is copied. */
  copiedLabel?: string;
  children: React.ReactNode;
}

/** Copies a value; `copied` is true for two seconds, and only when the copy worked. */
function useCopy(value: string | undefined) {
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  React.useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async () => {
    if (value === undefined) return;
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };
  return { copied, copy };
}

export const Badge = React.forwardRef<HTMLElement, BadgeProps>(
  ({ className, type = 'primary', selected = false, onClick, copyValue, copyLabel, copiedLabel = 'Copied', children, ...props }, ref) => {
    const { copied, copy } = useCopy(copyValue);
    const classes = cn(roleTagVariants({ type, selected: type === 'interactable' ? selected : false }), className);

    if (type === 'interactable') {
      return (
        <button
          ref={ref as React.Ref<HTMLButtonElement>}
          type="button"
          aria-pressed={selected}
          className={classes}
          onClick={onClick}
          {...props}
        >
          <DotsSixVertical size={16} aria-hidden className="hidden shrink-0 group-hover:block" />
          {children}
        </button>
      );
    }

    const copyable = copyValue !== undefined;
    return (
      <span ref={ref as React.Ref<HTMLSpanElement>} className={cn(
          classes,
          copyable && 'relative gap-1 pr-0.5',
          copied && 'bg-success-soft bg-none text-success-soft-foreground',
          className,
        )} {...props}>
        {type === 'question' && <RadioButton size={16} weight="fill" aria-hidden />}
        {type === 'id' && <span className={cn(!copied && 'text-secondary-muted-foreground')}>ID</span>}
        {children}
        {copyable && (
          <>
            <button
              type="button"
              aria-label={copyLabel ?? `Copy ${copyValue}`}
              onClick={copy}
              className={cn(
                'relative inline-flex size-5 shrink-0 items-center justify-center rounded-xs transition-colors after:absolute after:-inset-0.5',
                !copied && 'text-surface-foreground hover:bg-accent-soft hover:text-accent-soft-foreground',
              )}
            >
              {copied ? <Check size={12} aria-hidden /> : <Copy size={12} aria-hidden />}
            </button>
            <span role="status" className="sr-only">
              {copied ? copiedLabel : ''}
            </span>
          </>
        )}
      </span>
    );
  },
);
Badge.displayName = 'Badge';
