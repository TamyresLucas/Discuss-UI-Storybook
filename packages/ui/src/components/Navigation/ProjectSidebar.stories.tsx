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
          "The project's navigation beside the page: a 240px column with an optional section label, then `SidebarNavItem` rows from the top. It has no header: the project's name is in the top bar above the page (see Under a top bar). `collapsed` turns it into the builder's secondary rail (`NavRail`, Figma \"Design rail\"): 64px, each row an icon square with its caption under it, no section label and no carets (see Collapsed). Rows: (a 16px icon, the label and, for a group of pages, a caret; selected rows are filled — Figma: \"Secondary menu items\"). Figma: \"Project navigation\". The consumer owns the selection. Source: Custom.",
      },
    },
  },
  tags: ['autodocs', 'status:stable', 'source-custom'],
  args: { 'aria-label': 'Project', label: 'Project' },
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
      <ProjectSidebar {...args}>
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

function SidebarUnderTopBar(args: React.ComponentProps<typeof ProjectSidebar>) {
  const [page, setPage] = React.useState('overview');
  const [collapsed, setCollapsed] = React.useState(false);
  return (
    <div className="flex h-screen flex-col">
      <div className="flex h-16 shrink-0 items-center gap-2 border-b border-border bg-surface px-3 text-ui-label text-surface-foreground">
        <Button variant="ghost" size="icon-sm" aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} aria-pressed={collapsed} onClick={() => setCollapsed((c) => !c)}>
          <SidebarSimple />
        </Button>
        Welcome Viewer Project
      </div>
      <ProjectSidebar {...args} collapsed={collapsed} className="min-h-0 flex-1">
        {ITEMS.map((item) => (
          <SidebarNavItem key={item.id} icon={item.icon} label={item.label} expandable={item.expandable} selected={page === item.id} onClick={() => setPage(item.id)} />
        ))}
      </ProjectSidebar>
    </div>
    );
}

/** In a page: the project's name is in the top bar above, and the sidebar fills the height below it. The button in the top bar collapses it into the rail and back. */
export const UnderTopBar: Story = {
  render: (args) => <SidebarUnderTopBar {...args} />,
};

/** Collapsed: the builder's secondary rail, the same items as icon squares with captions. */
export const Collapsed: Story = {
  args: { collapsed: true },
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
