import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { describe, expect, it, vi } from 'vitest';

import { ChatInput } from './ChatInput';
import { QuoteChip } from './QuoteChip';

describe('QuoteChip', () => {
  it('shows the quote in quotes, cut to one line, with the full text as a title', () => {
    render(<QuoteChip quote="How often do you cook at home?" />);
    const text = screen.getByText('“How often do you cook at home?”');
    expect(text).toHaveClass('truncate');
    expect(text).toHaveAttribute('title', 'How often do you cook at home?');
  });

  it('sits on the page background colour, not the secondary (purple) one', () => {
    const { container } = render(<QuoteChip quote="Q1" />);
    expect(container.firstChild).toHaveClass('bg-background');
    expect(container.firstChild).not.toHaveClass('bg-secondary');
  });

  it('shows the "With reply" tag only when there is a comment', () => {
    const { rerender } = render(<QuoteChip quote="Q1" />);
    expect(screen.queryByText('With reply')).not.toBeInTheDocument();
    rerender(<QuoteChip quote="Q1" hasComment />);
    expect(screen.getByText('With reply')).toBeInTheDocument();
    // The oat (secondary) Badge.
    expect(screen.getByText('With reply')).toHaveClass('bg-secondary', 'text-secondary-muted-foreground');
  });

  it('removes on X, and has no X without onRemove', async () => {
    const user = userEvent.setup();
    const onRemove = vi.fn();
    const { rerender } = render(<QuoteChip quote="Q1" />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    rerender(<QuoteChip quote="Q1" onRemove={onRemove} />);
    await user.click(screen.getByRole('button', { name: 'Remove quote' }));
    expect(onRemove).toHaveBeenCalledTimes(1);
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<QuoteChip quote="Q1" hasComment onRemove={() => {}} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('ChatInput quotes', () => {
  it('stacks quotes above the text, enables send and keeps the placeholder', () => {
    render(
      <ChatInput
        placeholder="Ask anything"
        quotes={[<QuoteChip key="a" quote="First" />, <QuoteChip key="b" quote="Second" hasComment />]}
      />,
    );
    expect(screen.getByText('“First”')).toBeInTheDocument();
    expect(screen.getByText('“Second”')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Send' })).toBeEnabled();
    expect(screen.getByRole('textbox', { name: 'Message' })).toHaveAttribute('placeholder', 'Ask anything');
  });

  it('treats an empty quotes array as nothing to send', () => {
    render(<ChatInput placeholder="Ask anything" quotes={[]} />);
    expect(screen.getByRole('button', { name: 'Send' })).toBeDisabled();
    expect(screen.getByRole('textbox', { name: 'Message' })).toHaveAttribute('placeholder', 'Ask anything');
  });

  it('submits with only a quote', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<ChatInput onSubmit={onSubmit} quotes={<QuoteChip quote="Q1" />} />);
    await user.click(screen.getByRole('button', { name: 'Send' }));
    expect(onSubmit).toHaveBeenCalledWith('');
  });
});
