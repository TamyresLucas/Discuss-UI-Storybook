import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { describe, expect, it, vi } from 'vitest';

import { Checkbox, CheckboxField } from './Checkbox';

describe('Checkbox', () => {
  it('renders unchecked by default', () => {
    render(<Checkbox aria-label="Accept terms" />);
    expect(screen.getByRole('checkbox', { name: 'Accept terms' })).not.toBeChecked();
  });

  it('toggles on click and calls onCheckedChange', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    render(<Checkbox aria-label="Accept terms" onCheckedChange={onCheckedChange} />);

    const checkbox = screen.getByRole('checkbox', { name: 'Accept terms' });
    await user.click(checkbox);

    expect(onCheckedChange).toHaveBeenCalledWith(true);
    expect(checkbox).toBeChecked();
  });

  it('fills a checked or indeterminate box with the accent, and with the accent foreground inside a table', () => {
    render(<Checkbox aria-label="On" defaultChecked />);
    const classes = screen.getByRole('checkbox', { name: 'On' }).className.split(' ');
    expect(classes).toEqual(
      expect.arrayContaining([
        'data-[state=checked]:bg-accent',
        'data-[state=checked]:border-accent',
        'data-[state=indeterminate]:bg-accent',
        'in-data-[slot=table]:data-[state=checked]:bg-accent-foreground',
        'in-data-[slot=table]:data-[state=checked]:border-accent-foreground',
        'in-data-[slot=table]:data-[state=indeterminate]:bg-accent-foreground',
      ]),
    );
    expect(classes).not.toContain('data-[state=checked]:bg-accent-foreground');
    expect(classes.join(' ')).not.toMatch(/\bbg-ring\b|\bborder-ring\b/);
  });

  it('shows a disabled box in muted plum, never a faded accent', () => {
    render(<Checkbox aria-label="Locked" disabled defaultChecked />);
    const classes = screen.getByRole('checkbox', { name: 'Locked' }).className.split(' ');
    expect(classes).toEqual(
      expect.arrayContaining([
        'disabled:border-input-muted',
        'disabled:data-[state=checked]:bg-input-muted',
        'in-data-[slot=table]:disabled:data-[state=checked]:bg-input-muted',
      ]),
    );
    expect(classes).not.toContain('disabled:opacity-50');
  });

  it('does not toggle when disabled', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    render(<Checkbox aria-label="Accept terms" disabled onCheckedChange={onCheckedChange} />);

    await user.click(screen.getByRole('checkbox', { name: 'Accept terms' }));

    expect(onCheckedChange).not.toHaveBeenCalled();
  });

  it('exposes the indeterminate state', () => {
    render(<Checkbox aria-label="Select all" checked="indeterminate" />);
    expect(screen.getByRole('checkbox', { name: 'Select all' })).toBePartiallyChecked();
  });

  it('labels the checkbox and describes it with CheckboxField', async () => {
    const user = userEvent.setup();
    render(<CheckboxField label="Accept terms" description="You agree to our Terms." />);

    const checkbox = screen.getByRole('checkbox', { name: 'Accept terms' });
    expect(checkbox).toHaveAccessibleDescription('You agree to our Terms.');
    await user.click(screen.getByText('Accept terms'));
    expect(checkbox).toBeChecked();
  });

  it('keeps the box on the first line of a label that wraps', () => {
    render(<CheckboxField label="I agree to the Discuss terms and conditions" labelClassName="text-body-base" />);
    const box = screen.getByRole('checkbox');
    const slot = box.parentElement!;
    // A slot one line of the label tall, in the label's type, centres the box on the first line; the row aligns to the top.
    expect(slot.className.split(' ')).toEqual(expect.arrayContaining(['h-lh', 'items-center', 'text-body-base']));
    expect(slot.parentElement!.className.split(' ')).toContain('items-start');
    expect(screen.getByText('I agree to the Discuss terms and conditions').className.split(' ')).toContain('text-body-base');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<Checkbox aria-label="Accept terms" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
