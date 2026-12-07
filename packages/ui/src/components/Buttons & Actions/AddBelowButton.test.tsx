import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { describe, expect, it, vi } from 'vitest';

import { AddBelowButton } from './AddBelowButton';

describe('AddBelowButton', () => {
  it('is named by its label and shows the children', () => {
    render(<AddBelowButton label="Add question below question 2" onAdd={() => {}}>Add question</AddBelowButton>);
    expect(screen.getByRole('button', { name: 'Add question below question 2' })).toHaveTextContent('Add question');
  });

  it('is hidden and takes no clicks until its card group is hovered or focused', () => {
    render(<AddBelowButton label="Add" onAdd={() => {}} />);
    const button = screen.getByRole('button', { name: 'Add' });
    expect(button).toHaveClass('opacity-0', 'group-hover/editor:opacity-100', 'group-focus-within/editor:opacity-100');
    expect(button.parentElement).toHaveClass('pointer-events-none', 'group-hover/editor:pointer-events-auto');
  });

  it('calls onAdd without letting the click reach the card', async () => {
    const onAdd = vi.fn();
    const onCard = vi.fn();
    render(
      <div onClick={onCard}>
        <AddBelowButton label="Add" onAdd={onAdd} />
      </div>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Add' }));
    expect(onAdd).toHaveBeenCalledOnce();
    expect(onCard).not.toHaveBeenCalled();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<AddBelowButton label="Add below" onAdd={() => {}} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
