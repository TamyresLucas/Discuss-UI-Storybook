import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { describe, expect, it, vi } from 'vitest';

import { AskAiToggle } from './AskAiToggle';

describe('AskAiToggle', () => {
  it('toggles its pressed state', async () => {
    const onPressedChange = vi.fn();
    render(<AskAiToggle onPressedChange={onPressedChange} />);
    const toggle = screen.getByRole('button', { name: 'Ask AI' });
    expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(toggle);
    expect(onPressedChange).toHaveBeenCalledWith(true);
  });

  it('looks like a disabled ghost button when disabled: no fill, muted icon, full opacity', () => {
    render(<AskAiToggle disabled />);
    const toggle = screen.getByRole('button', { name: 'Ask AI' });
    expect(toggle).toBeDisabled();
    expect(toggle).toHaveClass('disabled:bg-transparent', 'disabled:bg-none', 'disabled:text-muted-foreground', 'disabled:opacity-100');
    expect(toggle).not.toHaveClass('disabled:opacity-50');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<AskAiToggle />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
