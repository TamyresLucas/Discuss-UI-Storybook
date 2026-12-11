import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { describe, expect, it } from 'vitest';

import { Card } from './Card';

describe('Card', () => {
  it('is a full-width bordered white card in the regular text colour, with no padding of its own by default', () => {
    render(<Card data-testid="card">Body</Card>);
    const card = screen.getByTestId('card');
    expect(card).toHaveClass('w-full', 'rounded-xl', 'border', 'border-border', 'bg-surface', 'text-surface-foreground', 'p-0');
    expect(card).not.toHaveClass('hover:shadow-lg');
  });

  it('takes 16px or 24px padding', () => {
    const { rerender } = render(<Card data-testid="card" padding="md" />);
    expect(screen.getByTestId('card')).toHaveClass('p-4');
    rerender(<Card data-testid="card" padding="lg" />);
    expect(screen.getByTestId('card')).toHaveClass('p-6');
  });

  it('shows the selected and error tones on its border', () => {
    const { rerender } = render(<Card data-testid="card" tone="selected" />);
    expect(screen.getByTestId('card')).toHaveClass('border-accent');
    rerender(<Card data-testid="card" tone="error" />);
    expect(screen.getByTestId('card')).toHaveClass('border-destructive');
  });

  it('lifts on hover and focus when interactive', () => {
    render(<Card data-testid="card" interactive />);
    expect(screen.getByTestId('card')).toHaveClass('hover:shadow-lg', 'focus-within:shadow-lg');
  });

  it('lets a caller className win', () => {
    render(<Card data-testid="card" className="bg-background" />);
    expect(screen.getByTestId('card')).toHaveClass('bg-background');
    expect(screen.getByTestId('card')).not.toHaveClass('bg-surface');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<Card padding="lg">Content</Card>);
    expect(await axe(container)).toHaveNoViolations();
  });
});
