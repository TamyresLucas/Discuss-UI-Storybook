import * as React from 'react';

import { cn } from '../../lib/utils';
import { Checkbox } from '../Forms & Data Entry/Checkbox';
import { RadioGroupItem } from '../Forms & Data Entry/RadioGroup';

export interface ChatChoicesProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** The question the assistant is asking. */
  title: React.ReactNode;
}

// Figma: Chat Input (56) › Choices — a question header over a list of options, shown above the input.
export const ChatChoices = React.forwardRef<HTMLDivElement, ChatChoicesProps>(
  ({ className, title, children, ...props }, ref) => (
    <div ref={ref} className={cn('flex flex-col', className)} {...props}>
      <div className="border-b border-border px-6 pt-5 pb-4">
        <p className="text-body-section text-surface-foreground">{title}</p>
      </div>
      {children}
    </div>
  ),
);
ChatChoices.displayName = 'ChatChoices';

interface ChatOptionBaseProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
}

export interface ChatOptionActionProps
  extends ChatOptionBaseProps,
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'title'> {
  kind?: 'action';
}

export interface ChatOptionRadioProps extends ChatOptionBaseProps {
  kind: 'radio';
  /** Value in the surrounding `RadioGroup`. */
  value: string;
  disabled?: boolean;
}

/** A single checkbox row. For a multiple-choice list use `ChatCheckboxOptions`, which adds "All of the above". */
export interface ChatOptionCheckboxProps extends ChatOptionBaseProps {
  kind: 'checkbox';
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
}

export type ChatOptionProps = ChatOptionActionProps | ChatOptionRadioProps | ChatOptionCheckboxProps;

// The last option has no bottom line: the container's own edge closes the list.
const rowClasses = 'flex w-full flex-col gap-1 border-b border-border px-6 py-4 text-left text-body-small last:border-b-0';

// Figma: Chat Input (56) › AI option — a quick reply (action), or a radio / checkbox choice with a description.
// The ref reaches the button of an action option; radio and checkbox options take none.
export const ChatOption = React.forwardRef<HTMLButtonElement, ChatOptionProps>(function ChatOption(props, ref) {
  const id = React.useId();
  const descriptionId = `${id}-description`;

  if (props.kind === 'radio' || props.kind === 'checkbox') {
    const { title, description, className } = props;
    const control =
      props.kind === 'radio' ? (
        <RadioGroupItem id={id} value={props.value} disabled={props.disabled} aria-describedby={description ? descriptionId : undefined} />
      ) : (
        <Checkbox
          id={id}
          checked={props.checked}
          defaultChecked={props.defaultChecked}
          onCheckedChange={(next) => props.onCheckedChange?.(next === true)}
          disabled={props.disabled}
          aria-describedby={description ? descriptionId : undefined}
        />
      );
    return (
      <div className={cn(rowClasses, 'cursor-default', className)}>
        <div className="flex items-center gap-2.5 py-1">
          {control}
          <label htmlFor={id} className="text-ui-label text-surface-foreground">
            {title}
          </label>
        </div>
        {description && (
          <p id={descriptionId} className="pl-7.75 text-sm leading-[1.4] text-secondary-muted-foreground">
            {description}
          </p>
        )}
      </div>
    );
  }

  const { title, description, className, kind: _kind, ...buttonProps } = props;
  return (
    <button
      ref={ref}
      type="button"
      className={cn(rowClasses, 'transition-colors hover:bg-accent-soft', className)}
      {...buttonProps}
    >
      <span className="text-ui-label text-surface-foreground">{title}</span>
      {description && <span className="text-body-small text-secondary-muted-foreground">{description}</span>}
    </button>
  );
});
ChatOption.displayName = 'ChatOption';

export interface ChatCheckboxOption {
  value: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  disabled?: boolean;
}

export interface ChatCheckboxOptionsProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onSubmit'> {
  options: ChatCheckboxOption[];
  /** Checked option values (controlled). */
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  /**
   * Called with every checked value `submitDelay` ms after "All of the above" is checked, unless an option is unchecked first.
   * Picking options one by one never submits on its own: the chat input sends those.
   */
  onSubmit?: (value: string[]) => void;
  /** Label of the last option. */
  allLabel?: React.ReactNode;
  /** Milliseconds between checking "All of the above" and `onSubmit`. */
  submitDelay?: number;
}

// Not in Figma: a multiple-choice list of ChatOption checkbox rows that always ends with "All of the above". Checking it checks
// every enabled option, then submits after `submitDelay` (2000ms), so the answer goes without another click.
export const ChatCheckboxOptions = React.forwardRef<HTMLDivElement, ChatCheckboxOptionsProps>(
  (
    { options, value, defaultValue = [], onValueChange, onSubmit, allLabel = 'All of the above', submitDelay = 2000, ...props },
    ref,
  ) => {
    const [uncontrolled, setUncontrolled] = React.useState<string[]>(defaultValue);
    const selected = value ?? uncontrolled;
    const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
    const cancelSubmit = () => clearTimeout(timer.current);
    React.useEffect(() => cancelSubmit, []);

    const update = (next: string[]) => {
      if (value === undefined) setUncontrolled(next);
      onValueChange?.(next);
    };
    const enabled = options.filter((o) => !o.disabled).map((o) => o.value);
    const allChecked = enabled.length > 0 && enabled.every((v) => selected.includes(v));

    const toggle = (optionValue: string, checked: boolean) => {
      cancelSubmit();
      update(checked ? [...selected, optionValue] : selected.filter((v) => v !== optionValue));
    };
    const toggleAll = (checked: boolean) => {
      cancelSubmit();
      // Disabled options keep their state either way.
      const locked = selected.filter((v) => !enabled.includes(v));
      const next = checked ? [...locked, ...enabled] : locked;
      update(next);
      if (checked) timer.current = setTimeout(() => onSubmit?.(next), submitDelay);
    };

    return (
      <div ref={ref} role="group" {...props}>
        {options.map((o) => (
          <ChatOption
            key={o.value}
            kind="checkbox"
            title={o.title}
            description={o.description}
            disabled={o.disabled}
            checked={selected.includes(o.value)}
            onCheckedChange={(checked) => toggle(o.value, checked)}
          />
        ))}
        <ChatOption kind="checkbox" title={allLabel} checked={allChecked} onCheckedChange={toggleAll} />
      </div>
    );
  },
);
ChatCheckboxOptions.displayName = 'ChatCheckboxOptions';
