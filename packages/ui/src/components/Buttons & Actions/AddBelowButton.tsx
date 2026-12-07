import * as React from 'react';
import { Plus } from '@phosphor-icons/react';

import { cn } from '../../lib/utils';
import { Button } from './Button';

export interface AddBelowButtonProps {
  /** Accessible name, e.g. "Add question below question 2". */
  label: string;
  /** The visible text next to the plus icon. */
  children?: React.ReactNode;
  onAdd: () => void;
  className?: string;
}

/**
 * An "add below" button centred in the gap under a card. Place it inside a `relative` card wrapper that has the `group/editor` class (the `QuestionEditorCard` group): it appears
 * while that wrapper is hovered or has focus, and moving onto the button keeps the card hovered. The area covers the whole 40px gap and takes no clicks while the button is hidden,
 * so showing it moves nothing around it.
 */
export function AddBelowButton({ label, children = 'Add', onAdd, className }: AddBelowButtonProps) {
  return (
    <div
      className={cn(
        'pointer-events-none absolute top-full right-0 left-0 z-10 flex h-10 items-center justify-center group-hover/editor:pointer-events-auto group-data-[hovered]/editor:pointer-events-auto group-focus-within/editor:pointer-events-auto',
        className,
      )}
    >
      <Button
        type="button"
        variant="outline"
        size="sm"
        aria-label={label}
        onClick={(e) => {
          e.stopPropagation();
          onAdd();
        }}
        className="opacity-0 transition-opacity group-hover/editor:opacity-100 group-data-[hovered]/editor:opacity-100 group-focus-within/editor:opacity-100 focus-visible:opacity-100"
      >
        <Plus size={16} aria-hidden /> {children}
      </Button>
    </div>
  );
}
