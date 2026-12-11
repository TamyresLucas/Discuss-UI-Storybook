import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { describe, expect, it, vi } from 'vitest';

import { InlineNumberEdit } from './InlineNumberEdit';

describe('InlineNumberEdit', () => {
  it('reads as the value and short unit, and opens a stepper on click', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<InlineNumberEdit aria-label="Question 2" value={3} unit="minutes" readUnit="min" max={5} onValueChange={onValueChange} />);

    const read = screen.getByRole('button', { name: 'Question 2: 3 minutes. Edit' });
    expect(read).toHaveTextContent('3 min');
    await user.click(read);

    expect(screen.getByRole('spinbutton', { name: 'Question 2' })).toHaveFocus();
    await user.click(screen.getByRole('button', { name: 'Increase' }));
    expect(onValueChange).toHaveBeenCalledWith(4);
  });

  it('closes on Escape and gives focus back to the read button', async () => {
    const user = userEvent.setup();
    render(<InlineNumberEdit aria-label="Duration" defaultValue={2} unit="minutes" />);

    await user.click(screen.getByRole('button', { name: /Duration/ }));
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('spinbutton')).toBeNull();
    expect(screen.getByRole('button', { name: 'Duration: 2 minutes. Edit' })).toHaveFocus();
  });

  it('keeps an uncontrolled value after stepping', async () => {
    const user = userEvent.setup();
    render(<InlineNumberEdit aria-label="Count" defaultValue={1} />);
    await user.click(screen.getByRole('button', { name: /Count/ }));
    await user.click(screen.getByRole('button', { name: 'Increase' }));
    await user.keyboard('{Enter}');
    expect(screen.getByRole('button', { name: 'Count: 2. Edit' })).toBeInTheDocument();
  });

  it('sm size is 24px tall in the caption style; disabled does not open', async () => {
    const user = userEvent.setup();
    render(<InlineNumberEdit aria-label="Time" value={1} size="sm" disabled />);
    const read = screen.getByRole('button', { name: /Time/ });
    expect(read).toHaveClass('h-6', 'text-ui-caption');
    await user.click(read);
    expect(screen.queryByRole('spinbutton')).toBeNull();
  });

  it('reads as plain text when disabled: no fade, no pencil, no "Edit" in its name', () => {
    const { container, rerender } = render(<InlineNumberEdit aria-label="Question 2" value={3} unit="minutes" />);
    expect(screen.getByRole('button', { name: 'Question 2: 3 minutes. Edit' })).toBeInTheDocument();
    expect(container.querySelector('svg')).toBeInTheDocument();
    rerender(<InlineNumberEdit aria-label="Question 2" value={3} unit="minutes" disabled />);
    const read = screen.getByRole('button', { name: 'Question 2: 3 minutes' });
    expect(read).toHaveClass('disabled:cursor-default');
    expect(read.className).not.toMatch(/disabled:opacity|cursor-not-allowed/);
    expect(container.querySelector('svg')).not.toBeInTheDocument();
  });

  it('has no axe violations', async () => {
    const { container } = render(<InlineNumberEdit aria-label="Minutes" value={4} unit="minutes" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
