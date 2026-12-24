import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { describe, expect, it, vi } from 'vitest';

import { DataTable, type DataTableColumnDef } from './DataTable';

interface Person {
  id: string;
  name: string;
  age: number;
}

const data: Person[] = [
  { id: 'a', name: 'Ada', age: 36 },
  { id: 'b', name: 'Grace', age: 85 },
  { id: 'c', name: 'Linus', age: 54 },
];

const columns: DataTableColumnDef<Person>[] = [
  { accessorKey: 'name', header: 'Name', meta: { label: 'Name' } },
  { accessorKey: 'age', header: 'Age', meta: { align: 'right', label: 'Age' } },
];

const rowNames = () =>
  screen
    .getAllByRole('row')
    .slice(1)
    .map((row) => within(row).getAllByRole('cell').at(-1)?.textContent ?? '');

describe('DataTable', () => {
  it('renders a header and one row per item', () => {
    render(<DataTable aria-label="People" columns={columns} data={data} />);
    expect(screen.getByRole('table', { name: 'People' })).toBeInTheDocument();
    expect(screen.getAllByRole('columnheader').map((h) => h.textContent)).toEqual(['Name', 'Age']);
    expect(screen.getByText('Grace')).toBeInTheDocument();
    expect(screen.getAllByRole('row')).toHaveLength(4);
  });

  it('uses small toolbar controls in a card, and regular ones outside it', () => {
    const toolbar = { enableGlobalFilter: true, enableColumnVisibility: true, enableDensityToggle: true };
    const { rerender } = render(<DataTable aria-label="People" columns={columns} data={data} variant="card" {...toolbar} />);
    expect(screen.getByRole('button', { name: 'Columns' })).toHaveClass('h-8');
    expect(screen.getByRole('button', { name: 'Compact' })).toHaveClass('h-8');
    expect(screen.getByRole('searchbox').parentElement).toHaveClass('h-8');
    rerender(<DataTable aria-label="People" columns={columns} data={data} {...toolbar} />);
    expect(screen.getByRole('button', { name: 'Columns' })).toHaveClass('h-10');
    expect(screen.getByRole('searchbox').parentElement).toHaveClass('h-10');
  });

  it('puts everything in one card with variant="card", and shows footerContent in the bottom bar', () => {
    const { container } = render(
      <DataTable aria-label="People" columns={columns} data={data} variant="card" enableGlobalFilter footerContent="People: 3" />,
    );
    expect(container.firstElementChild).toHaveClass('rounded-lg', 'border');
    expect(screen.getByRole('table').closest('.overflow-hidden')).not.toHaveClass('rounded-lg');
    expect(screen.getByText('People: 3')).toBeInTheDocument();
  });

  it('sorts by a column and reflects it in aria-sort', async () => {
    const user = userEvent.setup();
    render(<DataTable aria-label="People" columns={columns} data={data} enableSorting />);
    const age = screen.getByRole('columnheader', { name: 'Age' });
    expect(age).toHaveAttribute('aria-sort', 'none');
    await user.click(within(age).getByRole('button'));
    expect(age).toHaveAttribute('aria-sort', 'ascending');
    expect(rowNames()).toEqual(['36', '54', '85']);
    await user.click(within(age).getByRole('button'));
    expect(age).toHaveAttribute('aria-sort', 'descending');
    expect(rowNames()).toEqual(['85', '54', '36']);
  });

  it('does not make columns sortable unless sorting is enabled', () => {
    render(<DataTable aria-label="People" columns={columns} data={data} />);
    expect(screen.queryAllByRole('button')).toHaveLength(0);
  });

  it('selects rows and supports select-all with an indeterminate header', async () => {
    const user = userEvent.setup();
    const onRowSelectionChange = vi.fn();
    render(
      <DataTable
        aria-label="People"
        columns={columns}
        data={data}
        getRowId={(row) => row.id}
        enableRowSelection
        onRowSelectionChange={onRowSelectionChange}
      />,
    );
    const all = screen.getByRole('checkbox', { name: 'Select all rows' });
    await user.click(screen.getAllByRole('checkbox', { name: 'Select row' })[0]!);
    expect(onRowSelectionChange).toHaveBeenLastCalledWith({ a: true });
    expect(all).toHaveAttribute('aria-checked', 'mixed');
    expect(screen.getByText('1 of 3 row(s) selected')).toBeInTheDocument();
    await user.click(all);
    expect(screen.getByText('3 of 3 row(s) selected')).toBeInTheDocument();
    await user.click(all);
    expect(screen.getByText('0 of 3 row(s) selected')).toBeInTheDocument();
  });

  it('paginates and hides the pagination bar when everything fits', async () => {
    const user = userEvent.setup();
    const { rerender } = render(<DataTable aria-label="People" columns={columns} data={data} pageSize={2} />);
    expect(screen.getByText('Ada')).toBeInTheDocument();
    expect(screen.queryByText('Linus')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Next page' }));
    expect(screen.getByText('Linus')).toBeInTheDocument();
    rerender(<DataTable aria-label="People" columns={columns} data={data} pageSize={10} />);
    expect(screen.queryByRole('navigation', { name: 'Pagination' })).not.toBeInTheDocument();
  });

  it('shows its toolbar buttons at the regular size, the search bar\'s 40px height', () => {
    render(
      <DataTable aria-label="People" columns={columns} data={data} enableColumnVisibility enableDensityToggle enableGlobalFilter />,
    );
    for (const name of [/columns/i, /compact/i]) {
      const button = screen.getByRole('button', { name });
      expect(button).toHaveClass('h-10');
      expect(button).not.toHaveClass('h-8');
    }
  });

  it('keeps sized columns at the same width while loading, with a number placeholder on the right', () => {
    const sizedColumns: DataTableColumnDef<Person>[] = [
      { accessorKey: 'name', header: 'Name', size: 240 },
      { accessorKey: 'age', header: 'Age', size: 80, meta: { align: 'right' } },
    ];
    const { container, rerender } = render(<DataTable aria-label="People" columns={sizedColumns} data={data} loading />);
    const widths = () => [...container.querySelectorAll('thead th')].map((th) => (th as HTMLElement).style.width);
    expect(container.querySelector('table')).toHaveStyle({ tableLayout: 'fixed' });
    // The last column has no set width, so it takes any extra room; the table's width still adds up to the sizes.
    expect(widths()).toEqual(['240px', '']);
    expect(container.querySelector('table')?.getAttribute('style')).toContain('320px');
    const placeholders = container.querySelectorAll('tbody tr:first-child span[aria-hidden]');
    expect(placeholders[0]).not.toHaveClass('ml-auto');
    expect(placeholders[1]).toHaveClass('ml-auto');
    rerender(<DataTable aria-label="People" columns={sizedColumns} data={data} />);
    expect(widths()).toEqual(['240px', '']);
  });

  it('keeps the header in view by default when it loads more rows on scroll', () => {
    const { rerender } = render(<DataTable aria-label="People" columns={columns} data={data} onLoadMore={() => {}} hasMore />);
    expect(screen.getByRole('columnheader', { name: /Name/ })).toHaveClass('sticky', 'top-0');
    rerender(<DataTable aria-label="People" columns={columns} data={data} onLoadMore={() => {}} hasMore stickyHeader={false} />);
    expect(screen.getByRole('columnheader', { name: /Name/ })).not.toHaveClass('sticky');
  });

  it('toggles column visibility from the Columns menu', async () => {
    const user = userEvent.setup();
    render(<DataTable aria-label="People" columns={columns} data={data} enableColumnVisibility />);
    await user.click(screen.getByRole('button', { name: /columns/i }));
    await user.click(await screen.findByRole('menuitemcheckbox', { name: 'Age' }));
    expect(screen.queryByRole('columnheader', { name: 'Age' })).not.toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: 'Name' })).toBeInTheDocument();
  });

  it('shows the empty state and the loading state', () => {
    const { rerender } = render(<DataTable aria-label="People" columns={columns} data={[]} emptyState="Nobody here" />);
    expect(screen.getByText('Nobody here')).toBeInTheDocument();
    rerender(<DataTable aria-label="People" columns={columns} data={data} loading pageSize={3} />);
    expect(screen.getByRole('table', { name: 'People' })).toHaveAttribute('aria-busy', 'true');
    expect(screen.queryByText('Ada')).not.toBeInTheDocument();
  });

  it('calls onRowClick with the row data but not when the checkbox is used', async () => {
    const user = userEvent.setup();
    const onRowClick = vi.fn();
    render(<DataTable aria-label="People" columns={columns} data={data} enableRowSelection onRowClick={onRowClick} />);
    await user.click(screen.getByText('Grace'));
    expect(onRowClick).toHaveBeenCalledWith(data[1]);
    onRowClick.mockClear();
    await user.click(screen.getAllByRole('checkbox', { name: 'Select row' })[0]!);
    expect(onRowClick).not.toHaveBeenCalled();
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <DataTable aria-label="People" columns={columns} data={data} enableSorting enableRowSelection />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

interface Employee {
  id: string;
  name: string;
  team: string;
  salary: number;
  reports?: Employee[];
}

const employees: Employee[] = [
  { id: 'e1', name: 'Ada', team: 'Eng', salary: 100 },
  { id: 'e2', name: 'Grace', team: 'Eng', salary: 200 },
  { id: 'e3', name: 'Linus', team: 'Ops', salary: 300 },
  { id: 'e4', name: 'Margaret', team: 'Ops', salary: 400 },
  { id: 'e5', name: 'Alan', team: 'Sales', salary: 50 },
];

const employeeColumns: DataTableColumnDef<Employee>[] = [
  { accessorKey: 'name', header: 'Name', size: 120, meta: { label: 'Name', filterVariant: 'text' } },
  { accessorKey: 'team', header: 'Team', size: 100, meta: { label: 'Team', filterVariant: 'select' } },
  {
    accessorKey: 'salary',
    header: 'Salary',
    size: 100,
    filterFn: 'inNumberRange',
    aggregationFn: 'sum',
    aggregatedCell: ({ getValue }) => `Σ ${getValue<number>()}`,
    footer: ({ table }) => `Total ${table.getCoreRowModel().rows.reduce((sum, row) => sum + row.original.salary, 0)}`,
    meta: { label: 'Salary', filterVariant: 'range', align: 'right' },
  },
];

const bodyRowCount = () => screen.getAllByRole('row').length;

describe('DataTable features', () => {
  it('pins columns with sticky offsets', () => {
    render(
      <DataTable
        aria-label="Staff"
        columns={employeeColumns}
        data={employees}
        enableColumnPinning
        initialState={{ columnPinning: { start: ['name'], end: ['salary'] } }}
      />,
    );
    const name = screen.getByRole('columnheader', { name: 'Name' });
    const salary = screen.getByRole('columnheader', { name: 'Salary' });
    expect(name).toHaveStyle({ position: 'sticky', insetInlineStart: '0px' });
    expect(salary).toHaveStyle({ position: 'sticky', insetInlineEnd: '0px' });
    expect(screen.getByRole('columnheader', { name: 'Team' })).not.toHaveStyle({ position: 'sticky' });
    // The pinned edges are 1px lines that travel with the sticky cell (a collapsed border would stay at the column's place in the grid).
    expect(name).toHaveClass('after:right-0', 'after:w-px', 'after:bg-border');
    expect(salary).toHaveClass('before:left-0', 'before:w-px', 'before:bg-border');
    expect(screen.getByText('Ada').closest('td')).toHaveClass('after:bg-border');
    expect(salary).not.toHaveClass('border-l');
  });

  it('applies column sizes and offers resize handles', () => {
    render(<DataTable aria-label="Staff" columns={employeeColumns} data={employees} enableColumnResizing />);
    expect(screen.getByRole('columnheader', { name: /Name/ })).toHaveStyle({ width: '120px' });
    expect(screen.getByRole('separator', { name: 'Resize Name' })).toBeInTheDocument();
  });

  it('reorders columns with Alt + arrow keys', async () => {
    const user = userEvent.setup();
    render(<DataTable aria-label="Staff" columns={employeeColumns} data={employees} enableColumnOrdering />);
    expect(screen.getAllByRole('columnheader').map((h) => h.textContent)).toEqual(['Name', 'Team', 'Salary']);
    screen.getByRole('columnheader', { name: 'Name' }).focus();
    await user.keyboard('{Alt>}{ArrowRight}{/Alt}');
    expect(screen.getAllByRole('columnheader').map((h) => h.textContent)).toEqual(['Team', 'Name', 'Salary']);
  });

  it('filters by column text, select (with counts) and number range', async () => {
    const user = userEvent.setup();
    render(<DataTable aria-label="Staff" columns={employeeColumns} data={employees} enableColumnFilters pageSize={20} />);
    await user.type(screen.getByRole('textbox', { name: 'Filter Name' }), 'a');
    expect(screen.queryByText('Linus')).not.toBeInTheDocument();
    expect(screen.getByText('Ada')).toBeInTheDocument();
    await user.clear(screen.getByRole('textbox', { name: 'Filter Name' }));

    await user.click(screen.getByRole('combobox', { name: 'Filter Team' }));
    expect(await screen.findByRole('option', { name: 'Eng (2)' })).toBeInTheDocument();
    await user.click(screen.getByRole('option', { name: 'Ops (2)' }));
    expect(screen.queryByText('Ada')).not.toBeInTheDocument();
    expect(screen.getByText('Margaret')).toBeInTheDocument();

    await user.type(screen.getByRole('spinbutton', { name: 'Salary minimum' }), '350');
    expect(screen.queryByText('Linus')).not.toBeInTheDocument();
    expect(screen.getByText('Margaret')).toBeInTheDocument();
  });

  it('filters across all columns with the global search', async () => {
    const user = userEvent.setup();
    render(<DataTable aria-label="Staff" columns={employeeColumns} data={employees} enableGlobalFilter pageSize={20} />);
    await user.type(screen.getByRole('searchbox', { name: 'Search table' }), 'sales');
    expect(screen.getByText('Alan')).toBeInTheDocument();
    expect(screen.queryByText('Ada')).not.toBeInTheDocument();
  });

  it('groups rows, aggregates, and expands groups', async () => {
    const user = userEvent.setup();
    render(
      <DataTable
        aria-label="Staff"
        columns={employeeColumns}
        data={employees}
        enableGrouping
        showFooter
        pageSize={20}
        initialState={{ grouping: ['team'] }}
      />,
    );
    // The group label is a block-level flex button, so it sits in the middle of the row with no baseline gap under it.
    expect(screen.getByRole('button', { name: /Eng.*\(2\)/ })).toHaveClass('flex', 'w-fit', 'items-center');
    expect(screen.getByRole('button', { name: /Eng.*\(2\)/ })).not.toHaveClass('inline-flex');
    expect(screen.getByText('Σ 300')).toBeInTheDocument();
    expect(screen.getByText('Σ 700')).toBeInTheDocument();
    expect(screen.getByText('Total 1050')).toBeInTheDocument();
    expect(screen.queryByText('Ada')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Eng.*\(2\)/ }));
    expect(screen.getByText('Ada')).toBeInTheDocument();
  });

  it('expands tree rows and detail panels', async () => {
    const user = userEvent.setup();
    const tree: Employee[] = [{ ...employees[0]!, reports: [{ id: 'e1a', name: 'Report One', team: 'Eng', salary: 10 }] }];
    const { rerender } = render(
      <DataTable
        aria-label="Staff"
        columns={employeeColumns}
        data={tree}
        getRowId={(row) => row.id}
        getSubRows={(row) => row.reports}
        enableExpanding
      />,
    );
    expect(screen.queryByText('Report One')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Expand row' }));
    expect(screen.getByText('Report One')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Collapse row' })).toHaveAttribute('aria-expanded', 'true');

    rerender(
      <DataTable
        aria-label="Staff"
        columns={employeeColumns}
        data={employees}
        enableExpanding
        renderSubComponent={(row) => <p>Details for {row.name}</p>}
      />,
    );
    await user.click(screen.getAllByRole('button', { name: 'Expand row' })[1]!);
    expect(screen.getByText('Details for Grace')).toBeInTheDocument();
  });

  it('pins a row to the top', async () => {
    const user = userEvent.setup();
    render(<DataTable aria-label="Staff" columns={employeeColumns} data={employees} getRowId={(r) => r.id} enableRowPinning />);
    const firstCell = () => within(screen.getAllByRole('row')[1]!).getAllByRole('cell')[1]!.textContent;
    expect(firstCell()).toBe('Ada');
    await user.click(screen.getAllByRole('button', { name: 'Pin row to top' })[3]!);
    expect(firstCell()).toBe('Margaret');
    expect(screen.getByRole('button', { name: 'Unpin row' })).toHaveAttribute('aria-pressed', 'true');
    // Pinned shows the filled pin, not pinned the regular one: the same icon in two weights, so two different shapes.
    const iconOf = (button: HTMLElement) => button.querySelector('svg path')?.getAttribute('d');
    expect(iconOf(screen.getByRole('button', { name: 'Unpin row' }))).not.toBe(iconOf(screen.getAllByRole('button', { name: 'Pin row to top' })[0]!));
  });

  it('sticks pinned rows at measured offsets: under the header and the pinned rows above', async () => {
    const user = userEvent.setup();
    // jsdom has no layout: give the header and every row a height so the offsets can be measured.
    const heights = vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockImplementation(function (this: HTMLElement) {
      return this.tagName === 'THEAD' ? 50 : this.tagName === 'TR' ? 44 : 0;
    });
    render(<DataTable aria-label="Staff" columns={employeeColumns} data={employees} getRowId={(r) => r.id} enableRowPinning />);
    await user.click(screen.getAllByRole('button', { name: 'Pin row to top' })[3]!);
    await user.click(screen.getAllByRole('button', { name: 'Pin row to top' })[0]!);
    const pinned = screen.getAllByRole('button', { name: 'Unpin row' }).map((button) => button.closest('tr')!);
    expect(pinned[0]).toHaveStyle({ position: 'sticky', top: '50px' });
    expect(pinned[1]).toHaveStyle({ position: 'sticky', top: '94px' });
    heights.mockRestore();
  });

  it('keeps the header and pinned-row lines on the sticky cells, and shows an unpinned pin only on hover or focus', async () => {
    const user = userEvent.setup();
    render(<DataTable aria-label="Staff" columns={employeeColumns} data={employees} getRowId={(r) => r.id} enableRowPinning />);
    // Lines drawn inside the cells travel with them while they stick; a collapsed border would stay behind.
    expect(screen.getByRole('columnheader', { name: 'Name' })).toHaveClass('line-b', 'border-b-0');
    const unpinned = screen.getAllByRole('button', { name: 'Pin row to top' })[3]!;
    expect(unpinned).toHaveClass('opacity-0', 'group-hover/row:opacity-100', 'focus-visible:opacity-100');
    await user.click(unpinned);
    const pinned = screen.getByRole('button', { name: 'Unpin row' });
    expect(pinned).not.toHaveClass('opacity-0');
    expect(pinned.closest('tr')).toHaveClass('*:line-b', 'border-b-0');
  });

  it('gives a pinned row the alternate background and never stripes a table with row pinning', async () => {
    const user = userEvent.setup();
    render(<DataTable aria-label="Staff" columns={employeeColumns} data={employees} getRowId={(r) => r.id} enableRowPinning striped />);
    expect(screen.getByRole('table')).not.toHaveAttribute('data-striped');
    await user.click(screen.getAllByRole('button', { name: 'Pin row to top' })[3]!);
    expect(screen.getByRole('button', { name: 'Unpin row' }).closest('tr')).toHaveClass('bg-background');
    expect(screen.getAllByRole('button', { name: 'Pin row to top' })[0]!.closest('tr')).not.toHaveClass('bg-background');
  });

  it('selects ranges of cells', async () => {
    const onCellSelectionChange = vi.fn();
    render(
      <DataTable
        aria-label="Staff"
        columns={employeeColumns}
        data={employees}
        getRowId={(r) => r.id}
        enableCellSelection
        onCellSelectionChange={onCellSelectionChange}
      />,
    );
    const ada = screen.getByText('Ada').closest('td')!;
    const eng = screen.getAllByText('Eng')[0]!.closest('td')!;
    fireEvent.mouseDown(ada);
    fireEvent.mouseEnter(eng);
    fireEvent.mouseUp(document);
    expect(onCellSelectionChange).toHaveBeenCalled();
    expect(ada).toHaveAttribute('data-selected');
    expect(eng).toHaveAttribute('data-selected');
    expect(screen.getByText('Linus').closest('td')).not.toHaveAttribute('data-selected');
  });

  it('merges adjacent cells with spanRows', () => {
    const spanning: DataTableColumnDef<Employee>[] = [{ ...employeeColumns[1]!, spanRows: true }, employeeColumns[0]!];
    render(<DataTable aria-label="Staff" columns={spanning} data={employees} pageSize={20} />);
    const eng = screen.getAllByText('Eng');
    expect(eng).toHaveLength(1);
    expect(eng[0]!.closest('td')).toHaveAttribute('rowspan', '2');
    // Every cell in the merging column has a right border, merged or not, so the line runs unbroken; other columns' cells don't.
    expect(eng[0]!.closest('td')).toHaveClass('border-r', 'border-r-border');
    for (const cell of screen.getAllByRole('row').slice(1).map((row) => row.querySelector('td[rowspan]') ?? null)) {
      if (cell) expect(cell).toHaveClass('border-r');
    }
    expect(screen.getByText('Ada').closest('td')).not.toHaveClass('border-r');
  });

  it('puts no right border on a cell spanning rows in the last column', () => {
    const spanning: DataTableColumnDef<Employee>[] = [employeeColumns[0]!, { ...employeeColumns[1]!, spanRows: true }];
    render(<DataTable aria-label="Staff" columns={spanning} data={employees} pageSize={20} />);
    expect(screen.getAllByText('Eng')[0]!.closest('td')).not.toHaveClass('border-r');
  });

  it('renders grouped headers with colSpan', () => {
    const grouped: DataTableColumnDef<Employee>[] = [
      { id: 'who', header: 'Who', columns: [employeeColumns[0]!, employeeColumns[1]!] },
      employeeColumns[2]!,
    ];
    render(<DataTable aria-label="Staff" columns={grouped} data={employees} />);
    expect(screen.getByRole('columnheader', { name: 'Who' })).toHaveAttribute('colspan', '2');
    expect(screen.getByRole('columnheader', { name: 'Name' })).toBeInTheDocument();
  });

  it('marks a header group with a left and right border down every row', () => {
    // Name | [Details: Team, Salary] | the group sits between two plain columns, so it gets both edges.
    const grouped: DataTableColumnDef<Employee>[] = [
      employeeColumns[0]!,
      { id: 'details', header: 'Details', columns: [employeeColumns[1]!, employeeColumns[2]!] },
      { id: 'note', header: 'Note', accessorFn: () => '' },
    ];
    render(<DataTable aria-label="Staff" columns={grouped} data={employees} pageSize={20} />);
    expect(screen.getByRole('columnheader', { name: 'Details' })).toHaveClass('border-l', 'border-r');
    expect(screen.getByRole('columnheader', { name: /^Team/ })).toHaveClass('border-l');
    expect(screen.getByRole('columnheader', { name: /^Team/ })).not.toHaveClass('border-r');
    expect(screen.getByRole('columnheader', { name: /^Salary/ })).toHaveClass('border-r');
    const adaRow = screen.getByText('Ada').closest('tr')!;
    const [name, team, salary] = [...adaRow.querySelectorAll('td')];
    expect(name).not.toHaveClass('border-l', 'border-r');
    expect(team).toHaveClass('border-l', 'border-l-border');
    expect(salary).toHaveClass('border-r', 'border-r-border');
  });

  it('leaves sorting, filtering and paging to the server', async () => {
    const user = userEvent.setup();
    const onSortingChange = vi.fn();
    render(
      <DataTable
        aria-label="Staff"
        columns={employeeColumns}
        data={[employees[2]!, employees[0]!]}
        enableSorting
        serverSide
        rowCount={50}
        pageSize={2}
        onSortingChange={onSortingChange}
      />,
    );
    await user.click(within(screen.getByRole('columnheader', { name: 'Name' })).getByRole('button'));
    expect(onSortingChange).toHaveBeenCalledWith([{ id: 'name', desc: false }]);
    // Rows stay in the order the server returned them.
    expect(within(screen.getAllByRole('row')[1]!).getAllByRole('cell')[0]!.textContent).toBe('Linus');
    expect(screen.getByRole('button', { name: 'Page 25' })).toBeInTheDocument();
  });

  it('renders only the visible rows when virtualized', () => {
    // jsdom has no layout, so give the scroll container a height for the virtualizer to measure.
    const height = vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(400);
    const width = vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(800);
    const rowHeight = vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(40);
    const many = Array.from({ length: 1000 }, (_, i) => ({ id: `r${i}`, name: `Person ${i}`, team: 'Eng', salary: i }));
    render(<DataTable aria-label="Staff" columns={employeeColumns} data={many} virtualized />);
    expect(bodyRowCount()).toBeLessThan(60);
    expect(screen.getByText('Person 0')).toBeInTheDocument();
    expect(screen.queryByText('Person 900')).not.toBeInTheDocument();
    height.mockRestore();
    width.mockRestore();
    rowHeight.mockRestore();
  });

  it('loads more when the end scrolls into view', () => {
    let trigger: (() => void) | undefined;
    class IntersectionObserverStub {
      constructor(callback: IntersectionObserverCallback) {
        trigger = () => callback([{ isIntersecting: true } as IntersectionObserverEntry], this as unknown as IntersectionObserver);
      }
      observe() {}
      unobserve() {}
      disconnect() {}
    }
    vi.stubGlobal('IntersectionObserver', IntersectionObserverStub);
    const onLoadMore = vi.fn();
    const { rerender } = render(
      <DataTable aria-label="Staff" columns={employeeColumns} data={employees} onLoadMore={onLoadMore} hasMore />,
    );
    trigger?.();
    expect(onLoadMore).toHaveBeenCalledTimes(1);
    rerender(<DataTable aria-label="Staff" columns={employeeColumns} data={employees} onLoadMore={onLoadMore} hasMore loadingMore />);
    expect(screen.getByRole('table', { name: 'Staff' })).toHaveAttribute('aria-busy', 'true');
    vi.unstubAllGlobals();
  });

  it('edits cells and commits with Enter, reverting with Escape', async () => {
    const user = userEvent.setup();
    const onCellEdit = vi.fn();
    const editable: DataTableColumnDef<Employee>[] = [
      { accessorKey: 'name', header: 'Name', meta: { label: 'Name', editable: true } },
    ];
    render(<DataTable aria-label="Staff" columns={editable} data={employees} getRowId={(r) => r.id} onCellEdit={onCellEdit} />);
    const first = screen.getByRole('textbox', { name: 'Name, row 1' });
    await user.clear(first);
    await user.type(first, 'Ada L.{Enter}');
    expect(onCellEdit).toHaveBeenCalledWith({ row: employees[0], rowId: 'e1', columnId: 'name', value: 'Ada L.' });
    onCellEdit.mockClear();
    await user.type(screen.getByRole('textbox', { name: 'Name, row 2' }), 'x{Escape}');
    expect(onCellEdit).not.toHaveBeenCalled();
    expect(screen.getByRole('textbox', { name: 'Name, row 2' })).toHaveValue('Grace');
  });

  it('switches row density', async () => {
    const user = userEvent.setup();
    render(<DataTable aria-label="Staff" columns={employeeColumns} data={employees} enableDensityToggle />);
    const cell = () => screen.getByText('Ada').closest('td')!;
    expect(cell()).not.toHaveClass('h-8');
    await user.click(screen.getByRole('button', { name: 'Compact' }));
    expect(cell()).toHaveClass('h-8');
  });

  it('has no axe violations with the feature-rich configuration', async () => {
    const { container } = render(
      <DataTable
        aria-label="Staff"
        columns={employeeColumns}
        data={employees}
        enableSorting
        enableRowSelection
        enableColumnFilters
        enableGlobalFilter
        enableExpanding
        enableRowPinning
        enableColumnVisibility
        showFooter
        renderSubComponent={(row) => <p>{row.name}</p>}
      />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
