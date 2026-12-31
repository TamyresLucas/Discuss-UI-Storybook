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

  it('keeps the red fill on icon-only destructive when filled, as a circle at 40px', () => {
    render(
      <>
        <Button variant="destructive" size="icon" aria-label="Delete" />
        <Button variant="destructive" size="icon" filled aria-label="End call" />
        <Button variant="destructive" size="icon-sm" filled aria-label="End call small" />
        <Button variant="destructive" filled>
          Delete all
        </Button>
      </>,
    );
    const tinted = screen.getByRole('button', { name: 'Delete' });
    expect(tinted).toHaveClass('bg-transparent', 'text-destructive');
    const filled = screen.getByRole('button', { name: 'End call' });
    expect(filled).toHaveClass('bg-destructive', 'text-label', 'rounded-full', 'size-10');
    expect(filled).not.toHaveClass('bg-transparent', 'text-destructive');
    const small = screen.getByRole('button', { name: 'End call small' });
    expect(small).toHaveClass('bg-destructive', 'rounded-sm');
    expect(small).not.toHaveClass('rounded-full');
    expect(screen.getByRole('button', { name: 'Delete all' })).toHaveClass('bg-destructive', 'h-10');
    expect(screen.getByRole('button', { name: 'Delete all' })).not.toHaveAttribute('filled');
  });

  it('colours a link at rest with the link token, and on hover with the accent', () => {
    render(<Button variant="link">Link</Button>);
    const link = screen.getByRole('button', { name: 'Link' });
    expect(link).toHaveClass('text-link', 'text-ui-label', 'hover:text-accent-foreground', 'underline');
    expect(link).not.toHaveClass('text-surface-foreground');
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

  it('gives icon-only buttons a 44px hit area on touch screens, without changing their drawn size', () => {
    render(
      <>
        <Button size="icon" aria-label="Add" />
        <Button size="icon-sm" aria-label="Copy" />
        <Button size="md">Save</Button>
      </>,
    );
    const hitArea = ['relative', 'pointer-coarse:after:absolute', 'pointer-coarse:after:size-11', 'pointer-coarse:after:-translate-1/2'];
    expect(screen.getByRole('button', { name: 'Add' })).toHaveClass('size-10', ...hitArea);
    expect(screen.getByRole('button', { name: 'Copy' })).toHaveClass('size-8', ...hitArea);
    // Text buttons are 40px or more wide already: no pseudo-element.
    expect(screen.getByRole('button', { name: 'Save' }).className).not.toContain('pointer-coarse:');
  });

  it("lets a consumer's positioning replace the hit area's relative", () => {
    render(<Button size="icon-sm" aria-label="Close" className="absolute right-2 top-2" />);
    const button = screen.getByRole('button', { name: 'Close' });
    expect(button).toHaveClass('absolute', 'pointer-coarse:after:size-11');
    expect(button).not.toHaveClass('relative');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<Button>Save changes</Button>);
    expect(await axe(container)).toHaveNoViolations();
  });
});
