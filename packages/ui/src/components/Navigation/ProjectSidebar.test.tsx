import { fireEvent, render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { describe, expect, it, vi } from 'vitest';

import { ProjectSidebar } from './ProjectSidebar';
import { SidebarNavItem } from './SidebarNavItem';

function Sidebar(props: { onPick?: () => void }) {
  return (
    <ProjectSidebar aria-label="Project">
      <SidebarNavItem icon={<svg />} label="Overview" selected />
      <SidebarNavItem icon={<svg />} label="Insights" expandable onClick={props.onPick} />
      <SidebarNavItem icon={<svg />} label="Calendar" />
    </ProjectSidebar>
  );
}

describe('ProjectSidebar', () => {
  it('is a named navigation whose items start at the top, with no header (the project is in the top bar)', () => {
    render(<Sidebar />);
    const nav = screen.getByRole('navigation', { name: 'Project' });
    expect(nav.querySelector('.h-16')).toBeNull();
    expect(nav.firstElementChild).toHaveClass('overflow-y-auto');
  });

  it('collapsed, becomes the secondary rail: icon squares with captions, no section label, no carets', () => {
    const onPick = vi.fn();
    render(
      <ProjectSidebar aria-label="Project" label="Project" collapsed>
        <SidebarNavItem icon={<svg />} label="Overview" selected />
        <SidebarNavItem icon={<svg />} label="Insights" expandable onClick={onPick} />
      </ProjectSidebar>,
    );
    const nav = screen.getByRole('navigation', { name: 'Project' });
    expect(nav).toHaveClass('w-16', 'from-overlay-oat-5');
    expect(screen.queryByText('Project')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Overview' })).toHaveAttribute('aria-current', 'page');
    const insights = screen.getByRole('button', { name: 'Insights' });
    expect(insights).not.toHaveAttribute('aria-expanded');
    expect(insights.querySelectorAll('svg')).toHaveLength(1);
    fireEvent.click(insights);
    expect(onPick).toHaveBeenCalledOnce();
  });

  it('has no accessibility violations when collapsed', async () => {
    const { container } = render(
      <ProjectSidebar aria-label="Project" collapsed>
        <SidebarNavItem icon={<svg />} label="Overview" selected />
        <SidebarNavItem icon={<svg />} label="Settings" />
      </ProjectSidebar>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('shows the section label above the items and names the list with it', () => {
    render(
      <ProjectSidebar aria-label="Project navigation" label="Project">
        <SidebarNavItem icon={<svg />} label="Overview" />
      </ProjectSidebar>,
    );
    expect(screen.getByRole('list', { name: 'Project' })).toBeInTheDocument();
  });

  it('marks the selected item current and fills it', () => {
    render(<Sidebar />);
    const overview = screen.getByRole('button', { name: 'Overview' });
    expect(overview).toHaveAttribute('aria-current', 'page');
    expect(overview).toHaveClass('bg-secondary');
    expect(screen.getByRole('button', { name: 'Calendar' })).not.toHaveAttribute('aria-current');
  });

  it('shows the selected item in semibold regular text and the others in the support-text colour, with the orchid hover on both', () => {
    render(<Sidebar />);
    const overview = screen.getByRole('button', { name: 'Overview' });
    expect(overview).toHaveClass('font-semibold', 'text-surface-foreground', 'hover:bg-accent-soft', 'hover:bg-none', 'hover:text-accent-soft-foreground');
    const calendar = screen.getByRole('button', { name: 'Calendar' });
    expect(calendar).toHaveClass('text-secondary-muted-foreground', 'hover:bg-accent-soft', 'hover:text-accent-soft-foreground');
    expect(calendar).not.toHaveClass('font-semibold');
  });

  it('shows a caret and aria-expanded only on expandable items', () => {
    render(<Sidebar />);
    const insights = screen.getByRole('button', { name: 'Insights' });
    expect(insights).toHaveAttribute('aria-expanded', 'false');
    expect(insights.querySelectorAll('svg')).toHaveLength(2);
    expect(screen.getByRole('button', { name: 'Calendar' })).not.toHaveAttribute('aria-expanded');
  });

  it('calls onClick when an item is picked', () => {
    const onPick = vi.fn();
    render(<Sidebar onPick={onPick} />);
    fireEvent.click(screen.getByRole('button', { name: 'Insights' }));
    expect(onPick).toHaveBeenCalledOnce();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<Sidebar onCollapse={() => {}} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
