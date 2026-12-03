import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Clipboard, House, Lightbulb, PencilRuler, SidebarSimple, Sliders, Video } from '@phosphor-icons/react';

import { Button } from '../Buttons & Actions/Button';
import { VariantGrid } from '../shared/VariantGrid';

import { ProjectSidebar } from './ProjectSidebar';
import { SidebarNavItem } from './SidebarNavItem';

const meta = {
  title: 'Components/Navigation/Project Sidebar',
  component: ProjectSidebar,
  subcomponents: { SidebarNavItem },
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          "The project's navigation beside the page: a 240px column with the project's name and a caret in a 64px header with an optional action (e.g. a ghost collapse button), then `SidebarNavItem` rows (a 16px icon, the label and, for a group of pages, a caret; selected rows are filled — Figma: \"Secondary menu items\"). Figma: \"Project navigation\". The consumer owns the selection. Source: Custom.",
      },
    },
  },
  tags: ['autodocs', 'status:review', 'source-custom'],
  args: { 'aria-label': 'Project', project: 'Welcome Viewer Project', label: 'Project' },
} satisfies Meta<typeof ProjectSidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

const ITEMS = [
  { id: 'overview', icon: <House weight="fill" />, label: 'Overview' },
  { id: 'design', icon: <PencilRuler />, label: 'Research Design', expandable: true },
  { id: 'fielding', icon: <Clipboard />, label: 'Fielding', expandable: true },
  { id: 'responses', icon: <Video />, label: 'Responses', expandable: true },
  { id: 'insights', icon: <Lightbulb />, label: 'Insights', expandable: true },
  { id: 'settings', icon: <Sliders />, label: 'Settings' },
];

function Sidebar(args: React.ComponentProps<typeof ProjectSidebar>) {
  const [page, setPage] = React.useState('overview');
  return (
    <div className="h-screen">
      <ProjectSidebar
        {...args}
        action={
          <Button variant="ghost" size="icon-sm" aria-label="Collapse sidebar">
            <SidebarSimple />
          </Button>
        }
      >
        {ITEMS.map((item) => (
          <SidebarNavItem key={item.id} icon={item.icon} label={item.label} expandable={item.expandable} selected={page === item.id} onClick={() => setPage(item.id)} />
        ))}
      </ProjectSidebar>
    </div>
  );
}

export const Default: Story = {
  render: (args) => <Sidebar {...args} />,
};

/** One `SidebarNavItem` row in each state. */
export const NavItemStates: Story = {
  parameters: { layout: 'centered' },
  render: () => (
    <VariantGrid
      args={{ icon: <House />, label: 'Overview' } as React.ComponentProps<typeof SidebarNavItem>}
      variants={[
        { name: 'Default', args: {} },
        { name: 'Selected', args: { selected: true, icon: <House weight="fill" /> } },
        { name: 'Expandable', args: { icon: <PencilRuler />, label: 'Research Design', expandable: true } },
        { name: 'Expanded', args: { icon: <PencilRuler />, label: 'Research Design', expandable: true, expanded: true } },
      ]}
      render={(a) => (
        <ul className="w-54">
          <SidebarNavItem {...a} />
        </ul>
      )}
    />
  ),
};
