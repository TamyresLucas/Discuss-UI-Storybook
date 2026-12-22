import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';

import { TabItem } from './TabItem';
import { TabNavigation, Tabs, TabsContent } from './TabNavigation';

const Example = () => (
  <Tabs defaultValue="all">
    <TabNavigation aria-label="Table filter">
      <TabItem value="all">All</TabItem>
      <TabItem value="active">Active</TabItem>
      <TabItem value="archived" disabled>
        Archived
      </TabItem>
    </TabNavigation>
    <TabsContent value="all">All rows</TabsContent>
    <TabsContent value="active">Active rows</TabsContent>
  </Tabs>
);

describe('TabNavigation / TabItem', () => {
  it('selects the default tab and shows its panel', () => {
    render(<Example />);
    expect(screen.getByRole('tab', { name: 'All' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('All rows')).toBeVisible();
  });

  it('gives a filter tab the dropdown hover, selected or not: accent-soft fill and accent-soft-foreground text', () => {
    render(<Example />);
    for (const name of ['All', 'Active']) {
      const tab = screen.getByRole('tab', { name });
      expect(tab).toHaveClass('hover:bg-accent-soft', 'hover:text-accent-soft-foreground');
    }
    expect(screen.getByRole('tab', { name: 'Active' })).toHaveClass('data-[state=inactive]:hover:text-accent-soft-foreground');
  });

  it('shows an unselected filter tab in regular weight and the support-text colour', () => {
    render(<Example />);
    const tab = screen.getByRole('tab', { name: 'Active' });
    expect(tab).toHaveAttribute('data-state', 'inactive');
    expect(tab).toHaveClass('data-[state=inactive]:font-normal', 'data-[state=inactive]:text-secondary-muted-foreground');
  });

  it('gives underline tabs the dropdown hover too', () => {
    render(
      <Tabs defaultValue="a">
        <TabNavigation aria-label="Views" variant="underline">
          <TabItem value="a">A</TabItem>
          <TabItem value="b">B</TabItem>
        </TabNavigation>
      </Tabs>,
    );
    for (const name of ['A', 'B']) {
      expect(screen.getByRole('tab', { name })).toHaveClass('hover:bg-accent-soft', 'hover:text-accent-soft-foreground', 'data-[state=active]:hover:text-accent-soft-foreground');
    }
  });

  it('on hover, turns an unselected toggle tab to the regular text colour, with no fill', () => {
    render(
      <Tabs defaultValue="a">
        <TabNavigation aria-label="Mode" variant="toggle">
          <TabItem value="a">A</TabItem>
          <TabItem value="b">B</TabItem>
        </TabNavigation>
      </Tabs>,
    );
    const tab = screen.getByRole('tab', { name: 'B' });
    expect(tab).toHaveClass('text-secondary-muted-foreground', 'hover:text-surface-foreground');
    expect(tab.className).not.toMatch(/hover:bg-/);
  });

  it('shows selectedIcon in place of icon while the tab is selected', async () => {
    const user = userEvent.setup();
    render(
      <Tabs defaultValue="code">
        <TabNavigation aria-label="Mode" variant="toggle">
          <TabItem value="code" aria-label="Code" icon={<svg data-testid="code" aria-hidden />} />
          <TabItem
            value="chat"
            aria-label="Chat"
            icon={<svg data-testid="chat-outline" aria-hidden />}
            selectedIcon={<svg data-testid="chat-filled" aria-hidden />}
          />
        </TabNavigation>
      </Tabs>,
    );
    const chat = screen.getByRole('tab', { name: 'Chat' });
    expect(chat).toHaveClass('group/tab');
    // CSS picks the icon from the tab's data-state: the outline one hides when selected, the filled one shows.
    expect(screen.getByTestId('chat-outline').parentElement).toHaveClass('contents', 'group-data-[state=active]/tab:hidden');
    expect(screen.getByTestId('chat-filled').parentElement).toHaveClass('hidden', 'group-data-[state=active]/tab:contents');
    // Without a selectedIcon the icon is rendered as is.
    expect(screen.getByTestId('code').parentElement).toBe(screen.getByRole('tab', { name: 'Code' }));
    await user.click(chat);
    expect(chat).toHaveAttribute('data-state', 'active');
  });

  it('shows its tooltip on hover and keeps the tab state', async () => {
    const user = userEvent.setup();
    render(
      <Tabs defaultValue="code">
        <TabNavigation aria-label="Mode" variant="toggle">
          <TabItem value="code" aria-label="Code" tooltip="Code">
            <svg aria-hidden />
          </TabItem>
          <TabItem value="chat" aria-label="Chat" tooltip="Chat">
            <svg aria-hidden />
          </TabItem>
        </TabNavigation>
      </Tabs>,
    );
    const code = screen.getByRole('tab', { name: 'Code' });
    const chat = screen.getByRole('tab', { name: 'Chat' });
    expect(code).toHaveAttribute('data-state', 'active');
    expect(chat).toHaveAttribute('data-state', 'inactive');
    await user.hover(chat);
    expect(await screen.findByRole('tooltip')).toHaveTextContent('Chat');
    expect(chat).toHaveAttribute('data-state', 'inactive');
    await user.click(chat);
    expect(chat).toHaveAttribute('aria-selected', 'true');
    expect(chat).toHaveAttribute('data-state', 'active');
  });

  it('switches tabs on click', async () => {
    const user = userEvent.setup();
    render(<Example />);
    await user.click(screen.getByRole('tab', { name: 'Active' }));
    expect(screen.getByRole('tab', { name: 'Active' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('Active rows')).toBeVisible();
  });

  it('keeps the focus ring for the keyboard: a clicked tab is marked to hide it, and a key press brings it back', async () => {
    const user = userEvent.setup();
    render(<Example />);
    const active = screen.getByRole('tab', { name: 'Active' });
    expect(active).toHaveClass('data-[pointer-focus]:outline-none');
    await user.click(active);
    expect(active).toHaveFocus();
    expect(active).toHaveAttribute('data-pointer-focus');
    await user.keyboard('{ArrowLeft}');
    expect(active).not.toHaveAttribute('data-pointer-focus');
    expect(screen.getByRole('tab', { name: 'All' })).toHaveFocus();
    expect(screen.getByRole('tab', { name: 'All' })).not.toHaveAttribute('data-pointer-focus');
  });

  it('still calls its own pointer, key and blur handlers', async () => {
    const user = userEvent.setup();
    const calls: string[] = [];
    render(
      <Tabs defaultValue="a">
        <TabNavigation aria-label="Handlers">
          <TabItem value="a" onPointerDown={() => calls.push('pointer')} onKeyDown={() => calls.push('key')} onBlur={() => calls.push('blur')}>
            A
          </TabItem>
          <TabItem value="b">B</TabItem>
        </TabNavigation>
      </Tabs>,
    );
    await user.click(screen.getByRole('tab', { name: 'A' }));
    await user.keyboard('{ArrowRight}');
    expect(calls).toEqual(['pointer', 'key', 'blur']);
  });

  it('moves selection with the arrow keys and skips disabled tabs', async () => {
    const user = userEvent.setup();
    render(<Example />);
    screen.getByRole('tab', { name: 'All' }).focus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Active' })).toHaveFocus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'All' })).toHaveFocus();
  });

  it('styles items as a toggle inside the toggle variant', () => {
    render(
      <Tabs defaultValue="a">
        <TabNavigation variant="toggle" aria-label="Mode">
          <TabItem value="a" aria-label="Code" />
        </TabNavigation>
      </Tabs>,
    );
    expect(screen.getByRole('tab', { name: 'Code' })).toHaveClass('rounded-sm');
  });

  it('styles items as a page-level tab bar inside the underline variant', () => {
    render(
      <Tabs defaultValue="design">
        <TabNavigation variant="underline" aria-label="Sections" className="h-16">
          <TabItem value="design">Design</TabItem>
          <TabItem value="launch">Launch</TabItem>
        </TabNavigation>
      </Tabs>,
    );
    const tab = screen.getByRole('tab', { name: 'Design' });
    expect(tab).toHaveClass('h-full', 'after:h-0.5', 'data-[state=active]:after:bg-accent');
    expect(tab).not.toHaveClass('rounded-full');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<Example />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('the sliding indicator', () => {
  // jsdom has no layout: give each tab a position from its data-x / data-w attributes.
  const offsets = { left: 'data-x', width: 'data-w' } as const
  beforeAll(() => {
    for (const [prop, attr] of [['offsetLeft', offsets.left], ['offsetWidth', offsets.width]] as const)
      Object.defineProperty(HTMLElement.prototype, prop, { configurable: true, get() { return Number(this.getAttribute(attr) ?? 0) } })
  })
  afterEach(() => undefined)

  const Pills = ({ variant }: { variant?: 'filter' | 'toggle' | 'underline' }) => (
    <Tabs defaultValue="a">
      <TabNavigation aria-label="Sections" variant={variant}>
        <TabItem value="a" data-x="2" data-w="60">A</TabItem>
        <TabItem value="b" data-x="66" data-w="80">B</TabItem>
      </TabNavigation>
    </Tabs>
  )
  const indicator = () => document.querySelector<HTMLElement>('[data-slot="tab-indicator"]')

  it('draws the selected tab background as one element placed on that tab', async () => {
    render(<Pills />)
    expect(indicator()).toHaveStyle({ left: '2px', width: '60px' })
    expect(indicator()).toHaveAttribute('aria-hidden', 'true')
    expect(screen.getByRole('tab', { name: 'A' })).not.toHaveClass('data-[state=active]:bg-secondary')
  })

  it('slides to the newly selected tab with a transition, not a jump', async () => {
    const user = userEvent.setup()
    render(<Pills />)
    await new Promise((r) => requestAnimationFrame(() => r(null)))
    await user.click(screen.getByRole('tab', { name: 'B' }))
    await waitFor(() => expect(indicator()).toHaveStyle({ left: '66px', width: '80px' }))
    expect(indicator()?.className).toContain('transition-[left,top,width,height]')
  })

  it('also slides in the toggle variant, and not in the underline variant', () => {
    const { unmount } = render(<Pills variant="toggle" />)
    expect(indicator()).toHaveClass('bg-surface')
    unmount()
    render(<Pills variant="underline" />)
    expect(indicator()).toBeNull()
  })
})
