import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { beforeAll, describe, expect, it, vi } from 'vitest';

import { Drawer, DrawerBody, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from './Drawer';

const Example = () => (
  <Drawer>
    <DrawerTrigger>Open</DrawerTrigger>
    <DrawerContent>
      <DrawerHeader>
        <DrawerTitle>Pick a plan</DrawerTitle>
        <DrawerDescription>You can change it later.</DrawerDescription>
      </DrawerHeader>
      <DrawerBody>
        <button type="button">Monthly</button>
      </DrawerBody>
      <DrawerFooter>
        <DrawerClose>Cancel</DrawerClose>
      </DrawerFooter>
    </DrawerContent>
  </Drawer>
);

// vaul reads window.matchMedia, which jsdom lacks.
beforeAll(() => {
  window.matchMedia ??= vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
});

describe('Drawer', () => {
  it('opens as a labelled, described dialog at the bottom of the screen', async () => {
    const user = userEvent.setup();
    render(<Example />);

    await user.click(screen.getByRole('button', { name: 'Open' }));

    const drawer = await screen.findByRole('dialog', { name: 'Pick a plan' });
    expect(drawer).toHaveAccessibleDescription('You can change it later.');
    expect(drawer).toHaveClass('bottom-0', 'rounded-t-xl');
  });

  it('closes with its close button and with Escape', async () => {
    const user = userEvent.setup();
    render(<Example />);

    await user.click(screen.getByRole('button', { name: 'Open' }));
    await user.click(await screen.findByRole('button', { name: 'Cancel' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Open' }));
    await screen.findByRole('dialog');
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('can be controlled', async () => {
    const { rerender } = render(
      <Drawer open={false}>
        <DrawerContent>
          <DrawerTitle>Controlled</DrawerTitle>
        </DrawerContent>
      </Drawer>,
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    rerender(
      <Drawer open>
        <DrawerContent>
          <DrawerTitle>Controlled</DrawerTitle>
        </DrawerContent>
      </Drawer>,
    );
    expect(await screen.findByRole('dialog', { name: 'Controlled' })).toBeInTheDocument();
  });

  it('has no accessibility violations when open', async () => {
    const user = userEvent.setup();
    const { baseElement } = render(<Example />);
    await user.click(screen.getByRole('button', { name: 'Open' }));
    await screen.findByRole('dialog');
    expect(await axe(baseElement)).toHaveNoViolations();
  });
});
