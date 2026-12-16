import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';

import { ColumnsPanel, type ColumnsPanelColumn } from './ColumnsPanel';

const columns: ColumnsPanelColumn[] = [
  { id: 'name', label: 'Name', visible: true, locked: true },
  { id: 'email', label: 'Email', visible: true },
  { id: 'phone', label: 'Phone', visible: false },
  { id: 'country', label: 'Country', visible: true, badge: <span>Segment</span> },
];

function setup(overrides: Partial<React.ComponentProps<typeof ColumnsPanel>> = {}) {
  const onVisibilityChange = vi.fn();
  const onOrderChange = vi.fn();
  const onClose = vi.fn();
  const utils = render(
    <ColumnsPanel
      columns={columns}
      onVisibilityChange={onVisibilityChange}
      onOrderChange={onOrderChange}
      onClose={onClose}
      {...overrides}
    />,
  );
  return { ...utils, onVisibilityChange, onOrderChange, onClose };
}

describe('ColumnsPanel', () => {
  it('is a complementary region named by its heading', () => {
    setup();
    expect(screen.getByRole('complementary', { name: 'Columns' })).toBeInTheDocument();
    expect(screen.getByText('Tick to show a column; drag to move it.')).toBeInTheDocument();
  });

  it('ticks each column by its visibility and shows badges', () => {
    setup();
    expect(screen.getByRole('checkbox', { name: 'Email' })).toBeChecked();
    expect(screen.getByRole('checkbox', { name: 'Phone' })).not.toBeChecked();
    expect(screen.getByText('Segment')).toBeInTheDocument();
  });

  it('reports a checkbox change with the column id', async () => {
    const { onVisibilityChange } = setup();
    await userEvent.click(screen.getByRole('checkbox', { name: 'Phone' }));
    expect(onVisibilityChange).toHaveBeenCalledWith('phone', true);
    await userEvent.click(screen.getByText('Email'));
    expect(onVisibilityChange).toHaveBeenCalledWith('email', false);
  });

  it('keeps a locked column shown and without a handle', () => {
    setup();
    expect(screen.getByRole('checkbox', { name: 'Name' })).toBeChecked();
    expect(screen.getByRole('checkbox', { name: 'Name' })).toBeDisabled();
    expect(screen.queryByRole('button', { name: /^Move Name/ })).not.toBeInTheDocument();
    expect(screen.getByLabelText('Locked')).toBeInTheDocument();
  });

  it('moves a column with the arrow keys and announces it', async () => {
    const { onOrderChange } = setup();
    screen.getByRole('button', { name: /^Move Phone/ }).focus();
    await userEvent.keyboard('{ArrowUp}');
    expect(onOrderChange).toHaveBeenCalledWith(['name', 'phone', 'email', 'country']);
    expect(screen.getByRole('status')).toHaveTextContent('Phone moved to position 2 of 4');
    await userEvent.keyboard('{ArrowDown}');
    expect(onOrderChange).toHaveBeenLastCalledWith(['name', 'email', 'country', 'phone']);
  });

  it('never moves a column past a locked one or out of the list', async () => {
    const { onOrderChange } = setup();
    screen.getByRole('button', { name: /^Move Email/ }).focus();
    await userEvent.keyboard('{ArrowUp}');
    screen.getByRole('button', { name: /^Move Country/ }).focus();
    await userEvent.keyboard('{ArrowDown}');
    expect(onOrderChange).not.toHaveBeenCalled();
  });

  it('moves a column by dragging it onto another row', () => {
    const { onOrderChange } = setup();
    const rows = screen.getAllByRole('listitem');
    fireEvent.dragStart(rows[3] as HTMLElement);
    fireEvent.drop(rows[1] as HTMLElement);
    expect(onOrderChange).toHaveBeenCalledWith(['name', 'country', 'email', 'phone']);
  });

  it('closes from the header button, and has no close button without onClose', async () => {
    const { onClose, unmount } = setup();
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalled();
    unmount();
    setup({ onClose: undefined });
    expect(screen.queryByRole('button', { name: 'Close' })).not.toBeInTheDocument();
  });

  it('forwards its ref to the aside', () => {
    const ref = React.createRef<HTMLElement>();
    render(<ColumnsPanel ref={ref} columns={columns} onVisibilityChange={() => {}} onOrderChange={() => {}} />);
    expect(ref.current?.tagName).toBe('ASIDE');
  });

  it('has no accessibility violations', async () => {
    const { container } = setup();
    expect(await axe(container)).toHaveNoViolations();
  });
});
