import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { describe, expect, it, vi } from 'vitest';

import { Button } from '../Buttons & Actions/Button';
import { SelectionComment } from './SelectionComment';

function renderWithTrigger(onSubmit = vi.fn(), onOpenChange = vi.fn()) {
  render(
    <>
      <SelectionComment onSubmit={onSubmit} onOpenChange={onOpenChange}>
        <Button>Ask AI</Button>
      </SelectionComment>
      <p>Outside</p>
    </>,
  );
  return { onSubmit, onOpenChange };
}

describe('SelectionComment', () => {
  it('is a pill, like the field inside it', async () => {
    const user = userEvent.setup();
    renderWithTrigger();
    await user.click(screen.getByRole('button', { name: 'Ask AI' }));
    expect(await screen.findByRole('dialog')).toHaveClass('rounded-full');
  });
  it('with requireComment, keeps Send disabled until a comment is typed and sends it trimmed', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(
      <SelectionComment onSubmit={onSubmit} requireComment>
        <Button>Ask AI</Button>
      </SelectionComment>,
    );
    await user.click(screen.getByRole('button', { name: 'Ask AI' }));
    const send = await screen.findByRole('button', { name: 'Send' });
    expect(send).toBeDisabled();
    await user.keyboard('{Enter}');
    expect(onSubmit).not.toHaveBeenCalled();
    await user.type(screen.getByRole('textbox', { name: 'Comment' }), '  Shorter  ');
    expect(send).toBeEnabled();
    await user.click(send);
    expect(onSubmit).toHaveBeenCalledWith('Shorter');
  });

  it('opens from its trigger with the comment field focused', async () => {
    const user = userEvent.setup();
    renderWithTrigger();
    await user.click(screen.getByRole('button', { name: 'Ask AI' }));
    const field = await screen.findByRole('textbox', { name: 'Comment' });
    expect(field).toHaveAttribute('placeholder', 'Add a comment');
    expect(field).toHaveFocus();
  });

  it('submits the comment on Enter and closes', async () => {
    const user = userEvent.setup();
    const { onSubmit, onOpenChange } = renderWithTrigger();
    await user.click(screen.getByRole('button', { name: 'Ask AI' }));
    await user.type(await screen.findByRole('textbox', { name: 'Comment' }), 'Make it shorter{Enter}');
    expect(onSubmit).toHaveBeenCalledWith('Make it shorter');
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
    expect(screen.queryByRole('textbox', { name: 'Comment' })).not.toBeInTheDocument();
  });

  it('submits an empty comment from the send button', async () => {
    const user = userEvent.setup();
    const { onSubmit } = renderWithTrigger();
    await user.click(screen.getByRole('button', { name: 'Ask AI' }));
    await user.click(await screen.findByRole('button', { name: 'Send' }));
    expect(onSubmit).toHaveBeenCalledWith('');
  });

  it('closes on Escape and on a click outside without submitting', async () => {
    const user = userEvent.setup();
    const { onSubmit } = renderWithTrigger();
    await user.click(screen.getByRole('button', { name: 'Ask AI' }));
    await screen.findByRole('textbox', { name: 'Comment' });
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('textbox', { name: 'Comment' })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Ask AI' }));
    await screen.findByRole('textbox', { name: 'Comment' });
    await user.click(screen.getByText('Outside'));
    expect(screen.queryByRole('textbox', { name: 'Comment' })).not.toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('opens at a rectangle (a text selection) when controlled', async () => {
    const rect = { x: 10, y: 10, top: 10, left: 10, right: 60, bottom: 30, width: 50, height: 20 };
    const onOpenChange = vi.fn();
    render(<SelectionComment open anchorRect={() => rect} onOpenChange={onOpenChange} onSubmit={() => {}} />);
    expect(await screen.findByRole('textbox', { name: 'Comment' })).toBeInTheDocument();
    await userEvent.setup().keyboard('{Escape}');
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('has no accessibility violations when open', async () => {
    render(<SelectionComment open anchorRect={{ x: 0, y: 0, top: 0, left: 0, right: 0, bottom: 0, width: 0, height: 0 }} onSubmit={() => {}} />);
    await screen.findByRole('textbox', { name: 'Comment' });
    expect(await axe(document.body)).toHaveNoViolations();
  });
});
