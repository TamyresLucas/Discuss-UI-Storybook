import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { describe, expect, it } from 'vitest';

import { Sheet, SheetBody, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from './Sheet';

const Example = ({ side }: { side?: 'left' | 'right' }) => (
  <Sheet>
    <SheetTrigger>Open</SheetTrigger>
    <SheetContent side={side}>
      <SheetHeader>
        <SheetTitle>Questions</SheetTitle>
        <SheetDescription>Pick one to open it.</SheetDescription>
      </SheetHeader>
      <SheetBody>
        <button type="button">Question 1</button>
      </SheetBody>
      <SheetFooter>
        <SheetClose>Done</SheetClose>
      </SheetFooter>
    </SheetContent>
  </Sheet>
);

describe('Sheet', () => {
  it('opens as a labelled, described dialog on the right by default', async () => {
    const user = userEvent.setup();
    render(<Example />);
    await user.click(screen.getByRole('button', { name: 'Open' }));
    const sheet = await screen.findByRole('dialog', { name: 'Questions' });
    expect(sheet).toHaveAccessibleDescription('Pick one to open it.');
    expect(sheet).toHaveAttribute('data-side', 'right');
    expect(sheet.className).toContain('right-0');
  });

  it('keeps a one-line title as tall as the close button, so the two line up', async () => {
    const user = userEvent.setup();
    render(<Example />);
    await user.click(screen.getByRole('button', { name: 'Open' }));
    expect(await screen.findByRole('heading', { name: 'Questions' })).toHaveClass('min-h-8', 'content-center');
  });

  it('slides in from the left when asked', async () => {
    const user = userEvent.setup();
    render(<Example side="left" />);
    await user.click(screen.getByRole('button', { name: 'Open' }));
    const sheet = await screen.findByRole('dialog');
    expect(sheet).toHaveAttribute('data-side', 'left');
    expect(sheet.className).toContain('left-0');
  });

  it('closes with the close button, its own close and Escape', async () => {
    const user = userEvent.setup();
    render(<Example />);
    await user.click(screen.getByRole('button', { name: 'Open' }));
    await user.click(await screen.findByRole('button', { name: 'Close' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Open' }));
    await user.click(await screen.findByRole('button', { name: 'Done' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Open' }));
    await screen.findByRole('dialog');
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('has no dark scrim, only a drop shadow; a click outside still closes it', async () => {
    const user = userEvent.setup();
    render(<Example side="left" />);
    await user.click(screen.getByRole('button', { name: 'Open' }));
    const sheet = await screen.findByRole('dialog');
    expect(sheet.className).toContain('shadow-2xl');
    const overlay = document.querySelector('[data-state=open].fixed.inset-0') as HTMLElement;
    expect(overlay.className).toContain('bg-transparent');
    expect(overlay.className).not.toMatch(/bg-primary/);
    await user.click(overlay);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('has no accessibility violations when open', async () => {
    const user = userEvent.setup();
    render(<Example side="left" />);
    await user.click(screen.getByRole('button', { name: 'Open' }));
    expect(await axe(await screen.findByRole('dialog'))).toHaveNoViolations();
  });
});
