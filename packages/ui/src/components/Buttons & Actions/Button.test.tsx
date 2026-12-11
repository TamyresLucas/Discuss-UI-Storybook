import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { describe, expect, it, vi } from 'vitest';

import { Button } from './Button';

describe('Button', () => {
  it('renders its label', () => {
    render(<Button>Save changes</Button>);
    expect(screen.getByRole('button', { name: 'Save changes' })).toBeInTheDocument();
  });

  it('fires onClick when activated', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Save changes</Button>);

    await user.click(screen.getByRole('button', { name: 'Save changes' }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('does not fire onClick when disabled', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Save changes
      </Button>,
    );

    await user.click(screen.getByRole('button', { name: 'Save changes' }));

    expect(onClick).not.toHaveBeenCalled();
  });

  it('renders as the child element when asChild is set, instead of wrapping it in a button', () => {
    render(
      <Button asChild>
        <a href="/activity">New activity</a>
      </Button>,
    );

    const link = screen.getByRole('link', { name: 'New activity' });
    expect(link.tagName).toBe('A');
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('supports the Figma size and variant set', () => {
    render(
      <>
        <Button variant="subtle" size="sm">
          Subtle
        </Button>
        <Button variant="link">Link</Button>
        <Button variant="destructive" size="icon" aria-label="Delete" />
      </>,
    );
    expect(screen.getByRole('button', { name: 'Subtle' })).toHaveClass('h-8');
    expect(screen.getByRole('button', { name: 'Link' })).toHaveClass('underline');
    expect(screen.getByRole('button', { name: 'Delete' })).toHaveClass('size-10');
  });

  it('gives a link no box of its own at any size', () => {
    const { rerender } = render(<Button variant="link">Link</Button>);
    for (const size of ['md', 'sm', 'lg'] as const) {
      rerender(<Button variant="link" size={size}>Link</Button>);
      const link = screen.getByRole('button', { name: 'Link' });
      expect(link).toHaveClass('h-auto', 'min-w-0', 'p-0');
      expect(link).not.toHaveClass('h-10', 'h-8', 'h-12', 'px-4', 'px-2.5', 'px-6');
    }
  });

  it('styles disabled outline and ghost buttons like a disabled icon-only primary one', () => {
    render(
      <>
        <Button size="icon" aria-label="Primary" disabled />
        <Button variant="outline" size="icon" aria-label="Outline" disabled />
        <Button variant="outline" disabled>
          Label
        </Button>
        <Button variant="ghost" disabled>
          Ghost
        </Button>
      </>,
    );
    const disabledLook = ['disabled:border-border', 'disabled:bg-transparent', 'disabled:text-muted-foreground', 'disabled:opacity-100'];
    expect(screen.getByRole('button', { name: 'Primary' })).toHaveClass(...disabledLook);
    expect(screen.getByRole('button', { name: 'Outline' })).toHaveClass(...disabledLook);
    expect(screen.getByRole('button', { name: 'Label' })).toHaveClass(...disabledLook);
    // Ghost: the same text colour and opacity, with no border.
    expect(screen.getByRole('button', { name: 'Ghost' })).toHaveClass('disabled:bg-transparent', 'disabled:text-muted-foreground', 'disabled:opacity-100');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<Button>Save changes</Button>);
    expect(await axe(container)).toHaveNoViolations();
  });
});
