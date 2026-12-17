import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { describe, expect, it, vi } from 'vitest';

import { Table, TableBody, TableCell, TableCellTwoLines, TableHead, TableHeader, TableRow } from './Table';

const Example = ({ onSort = vi.fn(), sort = 'none' as const, selected = false, striped = false }) => (
  <Table aria-label="Projects" striped={striped}>
    <TableHeader>
      <TableRow>
        <TableHead>Name</TableHead>
        <TableHead sortable sort={sort} onSort={onSort}>
          Amount
        </TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow selected={selected}>
        <TableCell>Onboarding Audit</TableCell>
        <TableCell align="right">$250.00</TableCell>
      </TableRow>
    </TableBody>
  </Table>
);

describe('Table', () => {
  it('scrolls in a Radix scroll area: containerClassName and containerRef go to the scrolling element', () => {
    const containerRef = { current: null as HTMLDivElement | null };
    render(
      <Table aria-label="Scrolling" containerClassName="max-h-96" containerRef={containerRef}>
        <TableBody>
          <TableRow>
            <TableCell>One</TableCell>
          </TableRow>
        </TableBody>
      </Table>,
    );
    const viewport = screen.getByRole('table').closest('[data-radix-scroll-area-viewport]');
    expect(viewport).toBe(containerRef.current);
    expect(viewport).toHaveClass('max-h-96');
  });

  it('renders a semantic table with column headers', () => {
    render(<Example />);
    expect(screen.getByRole('table', { name: 'Projects' })).toBeInTheDocument();
    expect(screen.getAllByRole('columnheader')).toHaveLength(2);
    expect(screen.getByRole('cell', { name: 'Onboarding Audit' })).toBeInTheDocument();
  });

  it('exposes sort state with aria-sort and fires onSort', async () => {
    const user = userEvent.setup();
    const onSort = vi.fn();
    render(<Example sort="asc" onSort={onSort} />);

    expect(screen.getByRole('columnheader', { name: 'Amount' })).toHaveAttribute('aria-sort', 'ascending');
    await user.click(screen.getByRole('button', { name: 'Amount' }));
    expect(onSort).toHaveBeenCalledTimes(1);
  });

  it('marks a selected row', () => {
    render(<Example selected />);
    expect(screen.getByRole('row', { name: /Onboarding Audit/ })).toHaveAttribute('aria-selected', 'true');
  });

  it('draws its own rounded border unless bordered is false', () => {
    const { rerender } = render(<Table aria-label="T"><TableBody /></Table>);
    const scrollArea = () => screen.getByRole('table').closest('.overflow-hidden');
    expect(scrollArea()).toHaveClass('rounded-lg', 'border');
    rerender(<Table aria-label="T" bordered={false}><TableBody /></Table>);
    expect(scrollArea()).not.toHaveClass('rounded-lg');
    expect(scrollArea()).not.toHaveClass('border');
  });

  it('marks the table with data-slot="table" so its tags can style themselves', () => {
    render(<Example />);
    expect(screen.getByRole('table')).toHaveAttribute('data-slot', 'table');
  });

  it('flags striped tables', () => {
    render(<Example striped />);
    expect(screen.getByRole('table')).toHaveAttribute('data-striped');
  });

  it('renders two-line cell content', () => {
    render(<TableCellTwoLines primary="Primary text" secondary="Support text" />);
    expect(screen.getByText('Primary text')).toBeInTheDocument();
    expect(screen.getByText('Support text')).toBeInTheDocument();
  });

  it('paints each row state with its table token: selected, alternate, and hover over both', () => {
    render(<Example selected />);
    const row = screen.getByText('Onboarding Audit').closest('tr');
    expect(row).toHaveClass('bg-table-row', 'data-[state=selected]:bg-table-row-selected', 'group-data-[striped]/table:even:data-[state=selected]:bg-table-row-selected-alternate');
    expect(row).toHaveClass('hover:bg-table-row-hover', 'data-[state=selected]:hover:bg-table-row-hover');
  });

  it('marks the oat header tone on the table, and leaves it off by default', () => {
    const { rerender } = render(<Example />);
    expect(screen.getByRole('table')).not.toHaveAttribute('data-header-tone');
    rerender(
      <Table aria-label="Projects" headerTone="oat">
        <TableBody>
          <TableRow>
            <TableCell>x</TableCell>
          </TableRow>
        </TableBody>
      </Table>,
    );
    expect(screen.getByRole('table')).toHaveAttribute('data-header-tone', 'oat');
  });

  it('renders a row header with scope="row" that follows the header tone and the selected row', () => {
    render(
      <Table aria-label="Projects" headerTone="oat">
        <TableBody>
          <TableRow selected>
            <TableHead scope="row">1</TableHead>
            <TableCell>Onboarding Audit</TableCell>
          </TableRow>
        </TableBody>
      </Table>,
    );
    const header = screen.getByRole('rowheader', { name: '1' });
    expect(header).toHaveAttribute('scope', 'row');
    expect(header).toHaveClass('border-r', 'border-border');
    expect(header).toHaveClass(
      'group-data-[header-tone=oat]/table:bg-table-header',
      'group-data-[state=selected]/row:bg-table-row-header-selected',
      'group-data-[striped]/table:group-even/row:group-data-[state=selected]/row:bg-table-row-header-selected-alternate',
      'group-data-[state=selected]/row:group-hover/row:bg-table-row-hover',
      'group-data-[header-tone=oat]/table:group-hover/row:bg-table-row-hover',
    );
  });

  it('keeps column headers as scope="col"', () => {
    render(<Example />);
    expect(screen.getByRole('columnheader', { name: 'Name' })).toHaveAttribute('scope', 'col');
    expect(screen.getByRole('columnheader', { name: 'Name' })).not.toHaveClass('border-r');
  });

  it('draws the right divider on a column header with divider', () => {
    render(
      <Table aria-label="Projects">
        <TableHeader>
          <TableRow>
            <TableHead divider>Row</TableHead>
          </TableRow>
        </TableHeader>
      </Table>,
    );
    expect(screen.getByRole('columnheader', { name: 'Row' })).toHaveClass('border-r', 'border-border');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<Example />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
