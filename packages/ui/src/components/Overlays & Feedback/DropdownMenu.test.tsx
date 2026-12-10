import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { describe, expect, it, vi } from 'vitest';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from './DropdownMenu';

function Menu({ onSelect = vi.fn(), onDelete = vi.fn() }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>Actions</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem onSelect={onSelect} description="Description text">
          Option
        </DropdownMenuItem>
        <DropdownMenuItem variant="destructive" onSelect={onDelete}>
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

describe('DropdownMenu', () => {
  it('opens with the keyboard and shows items with their descriptions', async () => {
    const user = userEvent.setup();
    render(<Menu />);

    screen.getByRole('button', { name: 'Actions' }).focus();
    await user.keyboard('{Enter}');

    expect(await screen.findByRole('menuitem', { name: /Option/ })).toHaveTextContent('Description text');
    expect(screen.getByRole('menuitem', { name: 'Delete' })).toBeInTheDocument();
  });

  it('keeps an icon level with the label when the item has a description', async () => {
    const user = userEvent.setup();
    render(
      <DropdownMenu>
        <DropdownMenuTrigger>Actions</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem icon={<svg data-testid="icon" />} description="Description text">
            Download
          </DropdownMenuItem>
          <DropdownMenuItem icon={<svg data-testid="plain-icon" />}>Duplicate</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    );
    screen.getByRole('button', { name: 'Actions' }).focus();
    await user.keyboard('{Enter}');

    expect(await screen.findByRole('menuitem', { name: /Download/ })).toHaveClass('items-start');
    expect(screen.getByTestId('icon').parentElement).toHaveClass('h-lh');
    // Without a description nothing changes: centred, no wrapper.
    expect(screen.getByRole('menuitem', { name: 'Duplicate' })).toHaveClass('items-center');
    expect(screen.getByTestId('plain-icon').parentElement).toBe(screen.getByRole('menuitem', { name: 'Duplicate' }));
  });

  it('fires onSelect for the chosen item and closes', async () => {
    const user = userEvent.setup();
    const onDelete = vi.fn();
    render(<Menu onDelete={onDelete} />);

    screen.getByRole('button', { name: 'Actions' }).focus();
    await user.keyboard('{Enter}');
    await user.click(await screen.findByRole('menuitem', { name: 'Delete' }));

    expect(onDelete).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('marks the selected radio item as checked', async () => {
    const user = userEvent.setup();
    render(
      <DropdownMenu>
        <DropdownMenuTrigger>Team</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuRadioGroup value="design">
            <DropdownMenuRadioItem value="design">Design</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="sales">Sales</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>,
    );

    screen.getByRole('button', { name: 'Team' }).focus();
    await user.keyboard('{Enter}');

    expect(await screen.findByRole('menuitemradio', { name: 'Design' })).toBeChecked();
    expect(screen.getByRole('menuitemradio', { name: 'Sales' })).not.toBeChecked();
  });

  it('gives the selected item the side navigation oat fill', async () => {
    const user = userEvent.setup();
    render(
      <DropdownMenu>
        <DropdownMenuTrigger>Team</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuRadioGroup value="design">
            <DropdownMenuRadioItem value="design">Design</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>,
    );

    screen.getByRole('button', { name: 'Team' }).focus();
    await user.keyboard('{Enter}');

    const item = await screen.findByRole('menuitemradio', { name: 'Design' });
    expect(item.className).toContain('data-[state=checked]:bg-secondary');
    expect(item.className).toContain('data-[state=checked]:from-overlay-dark-5');
    expect(item.className).toContain('data-[state=checked]:text-surface-foreground');
    expect(item.className).toContain('data-[state=checked]:font-semibold');
    expect(item.className).toContain('data-[state=unchecked]:text-secondary-muted-foreground');
    expect(item.className).toContain('data-[state=checked]:data-[highlighted]:text-accent-soft-foreground');
    expect(item.className).toContain('data-[state=unchecked]:data-[highlighted]:text-accent-soft-foreground');
  });

  it('has no accessibility violations when open', async () => {
    const user = userEvent.setup();
    const { container } = render(<Menu />);
    screen.getByRole('button', { name: 'Actions' }).focus();
    await user.keyboard('{Enter}');
    await screen.findByRole('menu');
    expect(await axe(container)).toHaveNoViolations();
  });
});
