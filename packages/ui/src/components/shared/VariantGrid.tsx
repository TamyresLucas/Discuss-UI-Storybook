import type { ReactNode } from 'react';

export interface Variant<A> {
  /** Caption shown above the example. */
  name: string;
  /** Args merged over the story's args for this example. */
  args: Partial<A>;
}

interface VariantGridProps<A> {
  variants: Variant<A>[];
  /** The story's args (so Controls still apply to every example). */
  args: A;
  render: (args: A) => ReactNode;
  /** `row` wraps examples side by side; `column` stacks wide examples. */
  direction?: 'row' | 'column';
}

/**
 * Story-only helper: shows a component's variants / states as one labelled
 * grid, instead of one story per arg value. Not exported from the package.
 */
export function VariantGrid<A>({ variants, args, render, direction = 'row' }: VariantGridProps<A>) {
  return (
    <div className={direction === 'row' ? 'flex flex-wrap items-start gap-6' : 'flex flex-col gap-6'}>
      {variants.map((variant) => (
        <div
          key={variant.name}
          className={direction === 'row' ? 'flex flex-col items-start gap-2' : 'flex flex-col items-stretch gap-2'}
        >
          <span className="text-ui-caption text-secondary-muted-foreground">{variant.name}</span>
          {render({ ...args, ...variant.args })}
        </div>
      ))}
    </div>
  );
}
