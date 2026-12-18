import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Brain, ChartDonut, FolderSimple, GearSix, List, Sparkle, UserCircle } from '@phosphor-icons/react';

import { OrgMonogram } from '../Identity & People/OrgMonogram';
import { NavRail, NavRailItem } from './NavRail';

const meta = {
  title: 'Components/Navigation/Nav Rail',
  component: NavRail,
  subcomponents: { NavRailItem },
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Also called: App Sidebar, Org Rail. A narrow vertical rail on the edge of the page that switches what the panel beside it shows: an icon on a 36px square with a caption, the selected one filled. An optional footer sits at the bottom (e.g. an avatar). Figma: "Design rail". The consumer owns the selection. Source: Custom.',
      },
    },
  },
  tags: ['autodocs', 'status:stable', 'source-custom'],
  args: { 'aria-label': 'Panels' },
} satisfies Meta<typeof NavRail>;

export default meta;
type Story = StoryObj<typeof meta>;

function Switcher() {
  const [view, setView] = React.useState<'outline' | 'ai'>('outline');
  return (
    <div className="h-96">
      <NavRail aria-label="Panels">
        <NavRailItem icon={<List />} label="Outline" selected={view === 'outline'} onClick={() => setView('outline')} />
        <NavRailItem icon={<Sparkle />} label="Ask AI" selected={view === 'ai'} onClick={() => setView('ai')} />
      </NavRail>
    </div>
  );
}

export const Default: Story = {
  render: () => <Switcher />,
};

const orgItems = [
  { id: 'projects', icon: FolderSimple, label: 'Projects' },
  { id: 'personas', icon: UserCircle, label: 'Personas' },
  { id: 'intelligence', icon: Brain, label: 'Intelligence' },
  { id: 'segments', icon: ChartDonut, label: 'Segments' },
  { id: 'admin', icon: GearSix, label: 'Admin' },
];

function OrgSwitcher() {
  const [view, setView] = React.useState('projects');
  return (
    <div className="h-screen">
      <NavRail aria-label="Organization" hierarchy="primary" header={<OrgMonogram>O</OrgMonogram>}>
        {orgItems.map(({ id, icon: Icon, label }) => (
          <NavRailItem key={id} icon={<Icon weight={view === id ? 'fill' : 'regular'} />} label={label} selected={view === id} onClick={() => setView(id)} />
        ))}
      </NavRail>
    </div>
  );
}

/**
 * The organization's rail (Figma "Application navigation", hierarchy Primary): monogram in the header, 24px icons, the selected item filled with primary.
 * Choosing another item slides the fill to it (200ms; none with reduced motion).
 */
export const Primary: Story = {
  render: () => <OrgSwitcher />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const indicator = () => canvasElement.querySelector<HTMLElement>('[data-slot="selected-indicator"]');
    const start = indicator()?.style.top;
    await userEvent.click(canvas.getByRole('button', { name: 'Segments' }));
    await expect(canvas.getByRole('button', { name: 'Segments' })).toHaveAttribute('aria-current', 'page');
    // One fill, now under Segments.
    await waitFor(() => expect(indicator()?.style.top).not.toBe(start));
    await expect(canvasElement.querySelectorAll('[data-slot="selected-indicator"]')).toHaveLength(1);
    await userEvent.click(canvas.getByRole('button', { name: 'Projects' }));
    await waitFor(() => expect(indicator()?.style.top).toBe(start));
  },
};
