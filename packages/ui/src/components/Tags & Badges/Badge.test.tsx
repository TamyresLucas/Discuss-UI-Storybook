import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { describe, expect, it, vi } from 'vitest';

import { Badge } from './Badge';

describe('Badge', () => {
  it('renders static types as plain text', () => {
    render(<Badge type="secondary">Category</Badge>);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(screen.getByText('Category')).toBeInTheDocument();
  });

  it('exposes the interactable type as a toggle button', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Badge type="interactable" selected onClick={onClick}>
        Category
      </Badge>,
    );
    const tag = screen.getByRole('button', { name: 'Category' });
    expect(tag).toHaveAttribute('aria-pressed', 'true');
    await user.click(tag);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('renders the id and count types as plain text', () => {
    render(
      <>
        <Badge type="id">721347</Badge>
        <Badge type="count">3</Badge>
      </>,
    );
    expect(screen.getByText('ID')).toBeInTheDocument();
    expect(screen.getByText('721347')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('copies its value and says so', async () => {
    const user = userEvent.setup();
    render(
      <Badge type="secondary" copyValue="INV-1184">
        INV-1184
      </Badge>,
    );
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
    await user.click(screen.getByRole('button', { name: 'Copy INV-1184' }));
    expect(await navigator.clipboard.readText()).toBe('INV-1184');
    expect(await screen.findByText('Copied')).toBeInTheDocument();
  });

  it('turns to success when copied, then back after two seconds', async () => {
    vi.useFakeTimers();
    vi.stubGlobal('navigator', { ...navigator, clipboard: { writeText: vi.fn().mockResolvedValue(undefined) } });
    render(
      <Badge type="secondary" copyValue="INV-1184" data-testid="badge">
        INV-1184
      </Badge>,
    );
    const badge = screen.getByTestId('badge');
    expect(badge).not.toHaveClass('bg-success-soft');
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Copy INV-1184' }));
    });
    expect(badge).toHaveClass('bg-success-soft', 'text-success-soft-foreground');
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(badge).not.toHaveClass('bg-success-soft');
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it('does not claim a copy that failed', async () => {
    const user = userEvent.setup();
    const write = vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('denied'));
    render(<Badge copyValue="1">1</Badge>);
    await user.click(screen.getByRole('button', { name: 'Copy 1' }));
    expect(write).toHaveBeenCalled();
    expect(screen.queryByText('Copied')).not.toBeInTheDocument();
    write.mockRestore();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <>
        <Badge>Primary</Badge>
        <Badge type="question">Select One</Badge>
        <Badge type="interactable">Category</Badge>
        <Badge type="id">721347</Badge>
        <Badge type="count">3</Badge>
        <Badge type="id" copyValue="721347">
          721347
        </Badge>
      </>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
