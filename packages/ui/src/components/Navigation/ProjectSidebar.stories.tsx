import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Brain, ChartDonut, Clipboard, FolderOpen, FolderSimple, GearSix, House, Lightbulb, PencilRuler, SidebarSimple, Sliders, UserCircle, Video } from '@phosphor-icons/react';

import { Button } from '../Buttons & Actions/Button';
import { OrgMonogram } from '../Identity & People/OrgMonogram';
import { VariantGrid } from '../shared/VariantGrid';

import { NavRail, NavRailItem } from './NavRail';

import { ProjectSidebar } from './ProjectSidebar';
import { SidebarNavItem, SidebarNavSubItem } from './SidebarNavItem';

const meta = {
  title: 'Components/Navigation/Project Sidebar',
  component: ProjectSidebar,
  subcomponents: { SidebarNavItem, SidebarNavSubItem },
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
  { id: 'overview', Icon: House, label: 'Overview' },
  {
    id: 'design',
    Icon: PencilRuler,
    label: 'Research Design',
    expandable: true,
    pages: [
      { id: 'live', label: 'Live Interviews' },
      { id: 'ai', label: 'AI Interviews' },
      { id: 'self-paced', label: 'Self-Paced Activities' },
    ],
  },
  { id: 'fielding', Icon: Clipboard, label: 'Fielding', expandable: true },
  { id: 'responses', Icon: Video, label: 'Responses', expandable: true },
  { id: 'insights', Icon: Lightbulb, label: 'Insights', expandable: true },
  { id: 'settings', Icon: Sliders, label: 'Settings' },
];

// A group row opens and closes itself (uncontrolled); picking one of its pages selects that page, not the group.
// Icons are regular, and fill only on the selected row. Collapsed, a group shows as selected while one of its pages is, so its icon fills too.
function renderItems(page: string, setPage: (id: string) => void, collapsed = false) {
  return ITEMS.map((item) =>
    item.expandable ? (
      <SidebarNavItem
        key={item.id}
        icon={<item.Icon weight={collapsed && item.pages?.some((sub) => sub.id === page) ? 'fill' : 'regular'} />}
        label={item.label}
        expandable
      >
        {item.pages?.map((sub) => (
          <SidebarNavSubItem key={sub.id} label={sub.label} selected={page === sub.id} onClick={() => setPage(sub.id)} />
        ))}
      </SidebarNavItem>
    ) : (
      <SidebarNavItem key={item.id} icon={<item.Icon weight={page === item.id ? 'fill' : 'regular'} />} label={item.label} selected={page === item.id} onClick={() => setPage(item.id)} />
    ),
  );
}

function Sidebar(args: React.ComponentProps<typeof ProjectSidebar>) {
  const [page, setPage] = React.useState('overview');
  return (
    <div className="h-screen">
      <ProjectSidebar {...args}>
        {renderItems(page, setPage, args.collapsed)}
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
        {renderItems(page, setPage, collapsed)}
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

// Starts on a page inside Research Design, so the group shows open (expanded) or highlighted (collapsed).
function FloatingUnderTopBar(args: React.ComponentProps<typeof ProjectSidebar>) {
  const [page, setPage] = React.useState('live');
  const [collapsed, setCollapsed] = React.useState(args.collapsed ?? false);
  return (
    <div className="flex h-screen">
      {/* The organization's rail beside everything, its 64px monogram band level with the top bar. */}
      <NavRail aria-label="Organization" hierarchy="primary" header={<OrgMonogram>O</OrgMonogram>}>
        <NavRailItem icon={<FolderSimple weight="fill" />} label="Projects" selected />
        <NavRailItem icon={<UserCircle />} label="Personas" />
        <NavRailItem icon={<Brain />} label="Intelligence" />
        <NavRailItem icon={<ChartDonut />} label="Segments" />
        <NavRailItem icon={<GearSix />} label="Admin" />
      </NavRail>
      <div className="flex min-w-0 flex-1 flex-col">
        {/* The Activity Builder Overview's top bar: 64px, level with the rail's monogram band, and only the breadcrumb (the collapse control is in the sidebar). */}
        <header className="flex h-16 shrink-0 items-center gap-4 border-b border-border bg-surface px-3">
          <nav className="flex min-w-0 items-center gap-2 text-sm" aria-label="Breadcrumb">
            <button type="button" className="shrink-0 cursor-pointer rounded-sm text-muted-foreground transition-colors hover:text-foreground">
              Projects
            </button>
            <span aria-hidden="true" className="shrink-0 text-muted-foreground">
              /
            </span>
            <span className="inline-flex min-w-0 items-center gap-1 font-semibold text-foreground" aria-current="page">
              <FolderOpen size={16} weight="fill" aria-hidden className="shrink-0" />
              <span className="truncate">Welcome Viewer Project</span>
            </span>
          </nav>
        </header>
        <div className="flex min-h-0 flex-1 bg-background p-4">
          <ProjectSidebar {...args} variant="floating" collapsed={collapsed} onCollapsedChange={setCollapsed}>
            {renderItems(page, setPage, collapsed)}
          </ProjectSidebar>
        </div>
      </div>
    </div>
  );
}

/**
 * Floating, opened (`variant="floating"`): a card set into the page with a border all round and rounded corners, only as tall as its items, with 36px rows.
 * Shown beside the organization's primary `NavRail`. The page leaves a gutter around it. Its own Collapse row at the top, above a separator, collapses it into a card of icon squares, each with its label in a tooltip; Expand at the top opens it again. The top bar is the Activity Builder Overview's: just the breadcrumb.
 */
export const Floating: Story = {
  name: 'Floating — Opened',
  args: { label: undefined },
  render: (args) => <FloatingUnderTopBar key={String(args.collapsed)} {...args} />,
};

/**
 * Floating, collapsed: 36px icon squares with no captions. With the mouse over it, it opens as the full card over the page (without pushing it)
 * and closes when the mouse leaves; Expand at the top keeps it open. By keyboard, focus an icon to see its label. `expandOnHover={false}` turns the hover off.
 * Live Interviews is selected, so its group, Research Design, shows as selected; Expand opens the group again with the page still selected.
 */
export const FloatingCollapsed: Story = {
  name: 'Floating — Collapsed',
  args: { collapsed: true, label: undefined },
  render: (args) => <FloatingUnderTopBar key={String(args.collapsed)} {...args} />,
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
          <SidebarNavItem {...a}>
            {a.expandable && (
              <>
                <SidebarNavSubItem label="Live Interviews" />
                <SidebarNavSubItem label="AI Interviews" />
              </>
            )}
          </SidebarNavItem>
        </ul>
      )}
    />
  ),
};
