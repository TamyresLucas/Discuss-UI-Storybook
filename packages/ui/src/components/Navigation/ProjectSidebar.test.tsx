import { fireEvent, render, screen, within, waitFor } from '@testing-library/react';
import { axe } from 'jest-axe';
import { describe, expect, it, vi } from 'vitest';

import { ProjectSidebar } from './ProjectSidebar';
import { SidebarNavItem, SidebarNavSubItem } from './SidebarNavItem';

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

  it('floating, is a rounded card as tall as its items, with 36px rows', () => {
    render(
      <ProjectSidebar aria-label="Project" variant="floating">
        <SidebarNavItem icon={<svg />} label="Overview" selected />
      </ProjectSidebar>,
    );
    const nav = screen.getByRole('navigation', { name: 'Project' });
    expect(nav).toHaveClass('w-60', 'rounded-lg', 'border', 'self-start', 'bg-surface');
    expect(nav).not.toHaveClass('h-full', 'border-r', 'from-overlay-oat-5');
    expect(screen.getByRole('button', { name: 'Overview' })).toHaveClass('h-9');
  });

  it('floating and collapsed, shows icon squares with no captions, named by their labels', () => {
    const onPick = vi.fn();
    render(
      <ProjectSidebar aria-label="Project" label="Project" variant="floating" collapsed>
        <SidebarNavItem icon={<svg />} label="Overview" selected />
        <SidebarNavItem icon={<svg />} label="Insights" expandable onClick={onPick} />
      </ProjectSidebar>,
    );
    const nav = screen.getByRole('navigation', { name: 'Project' });
    expect(nav).toHaveClass('rounded-lg', 'p-1', 'border');
    expect(screen.queryByText('Project')).not.toBeInTheDocument();
    const overview = screen.getByRole('button', { name: 'Overview' });
    expect(overview).toHaveAttribute('aria-current', 'page');
    expect(overview).toHaveClass('size-9');
    expect(screen.getByText('Overview')).toHaveClass('sr-only');
    const insights = screen.getByRole('button', { name: 'Insights' });
    expect(insights).not.toHaveAttribute('aria-expanded');
    expect(insights.querySelectorAll('svg')).toHaveLength(1);
    fireEvent.click(insights);
    expect(onPick).toHaveBeenCalledOnce();
  });

  it('has no accessibility violations when floating and collapsed', async () => {
    const { container } = render(
      <ProjectSidebar aria-label="Project" variant="floating" collapsed>
        <SidebarNavItem icon={<svg />} label="Overview" selected />
        <SidebarNavItem icon={<svg />} label="Settings" />
      </ProjectSidebar>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('opens and closes a group when its row is clicked, showing its pages under it', () => {
    const onPage = vi.fn();
    render(
      <ProjectSidebar aria-label="Project" variant="floating">
        <SidebarNavItem icon={<svg />} label="Research Design" expandable>
          <SidebarNavSubItem label="Live Interviews" />
          <SidebarNavSubItem label="AI Interviews" onClick={onPage} />
        </SidebarNavItem>
      </ProjectSidebar>,
    );
    const group = screen.getByRole('button', { name: 'Research Design' });
    expect(group).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('button', { name: 'Live Interviews' })).not.toBeInTheDocument();
    fireEvent.click(group);
    expect(group).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('button', { name: 'Live Interviews' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'AI Interviews' }));
    expect(onPage).toHaveBeenCalledOnce();
    fireEvent.click(group);
    expect(group).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('button', { name: 'Live Interviews' })).not.toBeInTheDocument();
  });

  it.each([['floating', 'floating'], ['docked', 'docked']] as const)('collapsed (%s), shows a group as selected while one of its pages is, and only then', async (_, variant) => {
    const group = (pageSelected: boolean) => (
      <ProjectSidebar aria-label="Project" variant={variant} collapsed>
        <SidebarNavItem icon={<svg />} label="Research Design" expandable>
          <SidebarNavSubItem label="Live Interviews" selected={pageSelected} />
          <SidebarNavSubItem label="AI Interviews" />
        </SidebarNavItem>
      </ProjectSidebar>
    );
    // Floating, the selected fill is the rail's sliding indicator; docked, the item's own.
    const filled = () =>
      variant === 'floating'
        ? document.querySelector('[data-slot="selected-indicator"]') !== null
        : screen.getByRole('button', { name: 'Research Design' }).outerHTML.includes('from-overlay-dark-5');
    const { rerender } = render(group(true));
    expect(screen.getByRole('button', { name: 'Research Design' })).toHaveAttribute('aria-current', 'true');
    expect(filled()).toBe(true);
    rerender(group(false));
    expect(screen.getByRole('button', { name: 'Research Design' })).not.toHaveAttribute('aria-current');
    // The rail re-measures when aria-current changes (a MutationObserver, after the render).
    await waitFor(() => expect(filled()).toBe(false));
  });

  it('expanded, leaves a group row unselected while one of its pages is selected', () => {
    render(
      <ProjectSidebar aria-label="Project" variant="floating">
        <SidebarNavItem icon={<svg />} label="Research Design" expandable defaultExpanded>
          <SidebarNavSubItem label="Live Interviews" selected />
        </SidebarNavItem>
      </ProjectSidebar>,
    );
    expect(screen.getByRole('button', { name: 'Research Design' })).not.toHaveAttribute('aria-current');
  });

  it('opens a group holding the selected page when a collapsed sidebar expands, with that page still selected', () => {
    const sidebar = (collapsed: boolean) => (
      <ProjectSidebar aria-label="Project" variant="floating" collapsed={collapsed}>
        <SidebarNavItem icon={<svg />} label="Research Design" expandable>
          <SidebarNavSubItem label="Live Interviews" selected />
        </SidebarNavItem>
        <SidebarNavItem icon={<svg />} label="Fielding" expandable>
          <SidebarNavSubItem label="Schedule" />
        </SidebarNavItem>
      </ProjectSidebar>
    );
    const { rerender } = render(sidebar(true));
    rerender(sidebar(false));
    expect(screen.getByRole('button', { name: 'Research Design' })).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('button', { name: 'Live Interviews' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('button', { name: 'Fielding' })).toHaveAttribute('aria-expanded', 'false');
  });

  it('has no accessibility violations for an open group with no pages', async () => {
    const { container } = render(
      <ProjectSidebar aria-label="Project">
        <SidebarNavItem icon={<svg />} label="Research Design" expandable expanded />
      </ProjectSidebar>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('follows a controlled expanded and reports clicks through onExpandedChange', () => {
    const onExpandedChange = vi.fn();
    render(
      <ProjectSidebar aria-label="Project">
        <SidebarNavItem icon={<svg />} label="Research Design" expandable expanded onExpandedChange={onExpandedChange}>
          <SidebarNavSubItem label="Live Interviews" />
        </SidebarNavItem>
      </ProjectSidebar>,
    );
    expect(screen.getByRole('button', { name: 'Live Interviews' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Research Design' }));
    expect(onExpandedChange).toHaveBeenCalledWith(false);
    expect(screen.getByRole('button', { name: 'Live Interviews' })).toBeInTheDocument();
  });

  it('has no accessibility violations with a group open', async () => {
    const { container } = render(
      <ProjectSidebar aria-label="Project" variant="floating">
        <SidebarNavItem icon={<svg />} label="Research Design" expandable defaultExpanded>
          <SidebarNavSubItem label="Live Interviews" selected />
          <SidebarNavSubItem label="AI Interviews" />
        </SidebarNavItem>
      </ProjectSidebar>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('with onCollapsedChange, shows a Collapse row at the top above a separator, and Expand once collapsed', () => {
    const onCollapsedChange = vi.fn();
    const { rerender } = render(
      <ProjectSidebar aria-label="Project" variant="floating" onCollapsedChange={onCollapsedChange}>
        <SidebarNavItem icon={<svg />} label="Overview" selected />
      </ProjectSidebar>,
    );
    const collapse = screen.getByRole('button', { name: 'Collapse' });
    expect(collapse.closest('ul')).toHaveClass('border-b');
    // Above the items.
    expect(collapse.compareDocumentPosition(screen.getByRole('button', { name: 'Overview' })) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    fireEvent.click(collapse);
    expect(onCollapsedChange).toHaveBeenCalledWith(true);
    rerender(
      <ProjectSidebar aria-label="Project" variant="floating" collapsed onCollapsedChange={onCollapsedChange}>
        <SidebarNavItem icon={<svg />} label="Overview" selected />
      </ProjectSidebar>,
    );
    const expand = screen.getByRole('button', { name: 'Expand' });
    expect(expand).toHaveClass('size-9');
    fireEvent.click(expand);
    expect(onCollapsedChange).toHaveBeenLastCalledWith(false);
  });

  it('floating and collapsed, opens as the full card over the page while the mouse is over it', () => {
    const onCollapsedChange = vi.fn();
    const { container } = render(
      <ProjectSidebar aria-label="Project" variant="floating" collapsed onCollapsedChange={onCollapsedChange}>
        <SidebarNavItem icon={<svg />} label="Overview" selected />
      </ProjectSidebar>,
    );
    const wrapper = container.firstElementChild as HTMLElement;
    expect(screen.getAllByRole('navigation')).toHaveLength(1);
    // Touch does not open it.
    fireEvent.pointerEnter(wrapper, { pointerType: 'touch' });
    expect(screen.getAllByRole('navigation')).toHaveLength(1);
    fireEvent.pointerEnter(wrapper, { pointerType: 'mouse' });
    // The open card is the one navigation; the rail stays in place, hidden and inert.
    const open = screen.getByRole('navigation', { name: 'Project' });
    expect(open).toHaveClass('absolute');
    expect(within(open).getByRole('button', { name: 'Overview' })).toHaveTextContent('Overview');
    fireEvent.click(within(open).getByRole('button', { name: 'Expand' }));
    expect(onCollapsedChange).toHaveBeenCalledWith(false);
    fireEvent.pointerLeave(wrapper);
    // It shrinks back, then closes when the width transition ends (at once with reduced motion).
    const closing = screen.queryByRole('navigation', { name: 'Project' });
    if (closing?.classList.contains('absolute')) fireEvent.transitionEnd(closing, { propertyName: 'width' });
    expect(screen.getByRole('navigation', { name: 'Project' })).not.toHaveClass('absolute');
  });

  it('floating and collapsed, draws one selected indicator that moves to the newly selected item', () => {
    const rail = (selected: 'a' | 'b') => (
      <ProjectSidebar aria-label="Project" variant="floating" collapsed>
        <SidebarNavItem icon={<svg />} label="Overview" selected={selected === 'a'} />
        <SidebarNavItem icon={<svg />} label="Settings" selected={selected === 'b'} />
      </ProjectSidebar>
    );
    const { rerender } = render(rail('a'));
    expect(document.querySelectorAll('[data-slot="selected-indicator"]')).toHaveLength(1);
    // The items don't draw the fill themselves.
    expect(screen.getByRole('button', { name: 'Overview' }).outerHTML).not.toContain('from-overlay-dark-5');
    rerender(rail('b'));
    expect(screen.getByRole('button', { name: 'Settings' })).toHaveAttribute('aria-current', 'page');
    expect(document.querySelectorAll('[data-slot="selected-indicator"]')).toHaveLength(1);
  });

  it('with expandOnHover={false}, stays collapsed under the mouse', () => {
    const { container } = render(
      <ProjectSidebar aria-label="Project" variant="floating" collapsed expandOnHover={false}>
        <SidebarNavItem icon={<svg />} label="Overview" />
      </ProjectSidebar>,
    );
    fireEvent.pointerEnter(container.firstElementChild as HTMLElement, { pointerType: 'mouse' });
    expect(screen.getByRole('navigation', { name: 'Project' })).not.toHaveClass('absolute');
  });

  it('without onCollapsedChange, has no collapse control', () => {
    render(<Sidebar />);
    expect(screen.queryByRole('button', { name: 'Collapse' })).not.toBeInTheDocument();
  });
});
