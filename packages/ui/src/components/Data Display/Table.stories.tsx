import { DotsThree, ShareNetwork, Sliders, Trash, User } from '@phosphor-icons/react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import * as React from 'react';
import { expect, fn, userEvent, within } from 'storybook/test';

import { Button } from '../Buttons & Actions/Button';
import { RadioGroup, RadioGroupItem } from '../Forms & Data Entry/RadioGroup';
import { SearchBar } from '../Forms & Data Entry/SearchBar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../Forms & Data Entry/Select';
import { Checkbox } from '../Forms & Data Entry/Checkbox';
import { TabItem } from '../Navigation/TabItem';
import { TabNavigation, Tabs } from '../Navigation/TabNavigation';
import { Badge } from '../Tags & Badges/Badge';
import { Tag } from '../Tags & Badges/Tag';
import { Pagination } from '../Utility/Pagination';
import { VariantGrid } from '../shared/VariantGrid';
import {
  Table,
  TableBody,
  TableCell,
  TableCellTwoLines,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
  type TableRowProps,
} from './Table';

const projects = [
  { id: 1, name: 'User Onboarding Audit', role: 'Research', status: 'Completed', date: 'Sep 12, 2026', amount: 250 },
  { id: 2, name: 'Checkout Flow Redesign', role: 'Design', status: 'In Progress', date: 'Sep 14, 2026', amount: 1250 },
  { id: 3, name: 'Dashboard Usability Review', role: 'Research', status: 'Delayed', date: 'Sep 20, 2026', amount: 840 },
  { id: 4, name: 'Mobile App Feature Enhancement', role: 'Product', status: 'In Progress', date: 'Sep 24, 2026', amount: 3100 },
];

const statusVariant = { Completed: 'success', 'In Progress': 'neutral', Delayed: 'warning' } as const;

function ProjectsTable() {
  const [filter, setFilter] = React.useState('all');
  const [selected, setSelected] = React.useState<number[]>([]);
  const [sort, setSort] = React.useState<'none' | 'asc' | 'desc'>('none');
  const [page, setPage] = React.useState(1);

  const rows = projects
    .filter((p) => filter === 'all' || p.status.toLowerCase().replace(' ', '-') === filter)
    .sort((a, b) => (sort === 'none' ? 0 : (sort === 'asc' ? 1 : -1) * a.amount - (sort === 'asc' ? 1 : -1) * b.amount));
  const allSelected = rows.length > 0 && rows.every((r) => selected.includes(r.id));

  return (
    <div className="flex w-250 flex-col items-end gap-2">
      <div className="flex w-full items-center justify-between">
        <Tabs value={filter} onValueChange={setFilter}>
          <TabNavigation aria-label="Filter projects">
            <TabItem value="all">All</TabItem>
            <TabItem value="completed">Completed</TabItem>
            <TabItem value="in-progress">In Progress</TabItem>
            <TabItem value="delayed">Delayed</TabItem>
          </TabNavigation>
        </Tabs>
        <div className="flex gap-2">
          <SearchBar aria-label="Search projects" placeholder="Search..." className="w-90" />
          <Button variant="outline" size="icon" aria-label="Filters">
            <Sliders size={16} aria-hidden />
          </Button>
        </div>
      </div>
      <Table aria-label="Projects" striped>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead checkbox>
              <Checkbox
                aria-label="Select all"
                checked={allSelected ? true : selected.length ? 'indeterminate' : false}
                onCheckedChange={(checked) => setSelected(checked ? rows.map((r) => r.id) : [])}
              />
            </TableHead>
            <TableHead>Project Name</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Due</TableHead>
            <TableHead
              align="right"
              sortable
              sort={sort}
              onSort={() => setSort((s) => (s === 'none' ? 'asc' : s === 'asc' ? 'desc' : 'none'))}
            >
              Amount
            </TableHead>
            <TableHead className="w-34">
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.id} selected={selected.includes(row.id)}>
              <TableCell checkbox>
                <Checkbox
                  aria-label={`Select ${row.name}`}
                  checked={selected.includes(row.id)}
                  onCheckedChange={(checked) =>
                    setSelected((s) => (checked ? [...s, row.id] : s.filter((id) => id !== row.id)))
                  }
                />
              </TableCell>
              <TableCell className="max-w-50 truncate">{row.name}</TableCell>
              <TableCell>
                <Badge>{row.role}</Badge>
              </TableCell>
              <TableCell>
                <Tag variant={statusVariant[row.status as keyof typeof statusVariant]}>{row.status}</Tag>
              </TableCell>
              <TableCell muted>{row.date}</TableCell>
              <TableCell align="right">${row.amount.toFixed(2)}</TableCell>
              <TableCell actions>
                <Button variant="ghost" size="icon-sm" aria-label={`Share ${row.name}`}>
                  <ShareNetwork size={16} aria-hidden />
                </Button>
                <Button variant="destructive" size="icon-sm" aria-label={`Delete ${row.name}`}>
                  <Trash size={16} aria-hidden />
                </Button>
                <Button variant="ghost" size="icon-sm" aria-label={`More actions for ${row.name}`}>
                  <DotsThree size={16} aria-hidden />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Pagination page={page} pageCount={5} onPageChange={setPage} />
    </div>
  );
}

// --- Row, header row and column examples (Figma: Table Row (29), Table Header Row (28), Table column) ---

interface RowExampleProps extends Pick<TableRowProps, 'selected' | 'className'> {
  withCheckbox?: boolean;
  striped?: boolean;
  /** Makes the checkbox cell the row header (`TableHead scope="row" checkbox`), on the oat header tone. Needs `withCheckbox`. */
  rowHeader?: boolean;
}

function RowExample({ withCheckbox, striped, rowHeader, selected, className }: RowExampleProps) {
  return (
    <Table aria-label="Row example" className="w-240" striped={striped} headerTone={rowHeader ? 'oat' : 'default'}>
      <TableBody>
        {/* Striping targets even rows, so a throwaway first row keeps the example row striped. */}
        {striped && <TableRow aria-hidden="true" className="h-0 border-0" />}
        <TableRow selected={selected} className={className}>
          {withCheckbox &&
            (rowHeader ? (
              <TableHead scope="row" checkbox>
                <Checkbox aria-label="Select row" defaultChecked={selected} />
              </TableHead>
            ) : (
              <TableCell checkbox>
                <Checkbox aria-label="Select row" defaultChecked={selected} />
              </TableCell>
            ))}
          <TableCell>Cell value</TableCell>
          <TableCell>Cell value</TableCell>
          <TableCell muted>Secondary</TableCell>
          <TableCell align="right">$250.00</TableCell>
          <TableCell actions>
            <Button variant="ghost" size="icon-sm" aria-label="Share">
              <ShareNetwork size={16} aria-hidden />
            </Button>
            <Button variant="destructive" size="icon-sm" aria-label="Delete">
              <Trash size={16} aria-hidden />
            </Button>
            <Button variant="ghost" size="icon-sm" aria-label="More actions">
              <DotsThree size={16} aria-hidden />
            </Button>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}

interface HeaderRowProps {
  checkbox?: boolean;
  sortable?: boolean;
  /** Sort direction of the "Status" column. */
  sort?: 'none' | 'asc' | 'desc';
  onSort?: () => void;
}

function HeaderRow({ checkbox, sortable, sort = 'none', onSort }: HeaderRowProps) {
  return (
    <Table aria-label="Header row example" className="w-240">
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          {checkbox && (
            <TableHead checkbox>
              <Checkbox aria-label="Select all" />
            </TableHead>
          )}
          <TableHead>Header</TableHead>
          <TableHead sortable={sortable} sort={sort} onSort={onSort}>
            Status
          </TableHead>
          <TableHead sortable={sortable} onSort={onSort}>
            Status
          </TableHead>
          <TableHead align="right">Amount</TableHead>
        </TableRow>
      </TableHeader>
    </Table>
  );
}

const AvatarSquare = () => (
  <div className="flex size-10 items-center justify-center rounded-md border border-secondary bg-oat-200 text-secondary-muted-foreground">
    <User size={20} aria-hidden />
  </div>
);

interface Column {
  name: string;
  head: React.ReactNode;
  cell: React.ReactNode;
  headProps?: React.ComponentProps<typeof TableHead>;
  cellProps?: React.ComponentProps<typeof TableCell>;
}

const columns: Column[] = [
  { name: 'Text', head: 'Header', cell: 'Cell value' },
  { name: 'Text (right)', head: 'Amount', cell: '$250.00', headProps: { align: 'right' }, cellProps: { align: 'right' } },
  { name: 'Muted', head: 'Header', cell: 'Secondary', cellProps: { muted: true } },
  { name: 'Sortable', head: 'Status', cell: 'Cell value', headProps: { sortable: true } },
  {
    name: 'Checkbox',
    head: <Checkbox aria-label="Select all" />,
    cell: <Checkbox aria-label="Select row" />,
    headProps: { checkbox: true },
    cellProps: { checkbox: true },
  },
  { name: 'Badge', head: 'Role', cell: <Badge>Role</Badge> },
  { name: 'Status Tag', head: 'Status', cell: <Tag variant="success">Active</Tag> },
  {
    name: 'Two Lines',
    head: 'Name',
    cell: <TableCellTwoLines primary="Primary text" secondary="Support text" />,
    cellProps: { className: 'h-14' },
  },
  {
    name: 'Two Lines Avatar',
    head: 'Name',
    cell: <TableCellTwoLines avatar={<AvatarSquare />} primary="Primary text" secondary="Support text" />,
    cellProps: { className: 'h-14' },
  },
  {
    name: 'Option',
    head: 'Option',
    cell: <TableCellTwoLines primary="Option label" secondary="Sep 17, 2026 · 3:00 PM" />,
    cellProps: { className: 'h-14' },
  },
  {
    name: 'Actions',
    head: <span className="sr-only">Actions</span>,
    cell: (
      <>
        <Button variant="ghost" size="icon-sm" aria-label="Share">
          <ShareNetwork size={16} aria-hidden />
        </Button>
        <Button variant="destructive" size="icon-sm" aria-label="Delete">
          <Trash size={16} aria-hidden />
        </Button>
        <Button variant="ghost" size="icon-sm" aria-label="More actions">
          <DotsThree size={16} aria-hidden />
        </Button>
      </>
    ),
    cellProps: { actions: true },
  },
  {
    name: 'Select',
    head: 'Assignee',
    cell: (
      <Select>
        <SelectTrigger size="sm" aria-label="Assignee">
          <SelectValue placeholder="Select" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="a">Tamyres</SelectItem>
          <SelectItem value="b">Murilo</SelectItem>
        </SelectContent>
      </Select>
    ),
    cellProps: { className: 'h-12 py-1' },
  },
  {
    name: 'Radio Button',
    head: 'Primary',
    cell: (
      <RadioGroup aria-label="Primary row">
        <RadioGroupItem value="a" aria-label="Make primary" />
      </RadioGroup>
    ),
    headProps: { checkbox: true },
    cellProps: { checkbox: true },
  },
];

function ColumnExample({ column }: { column: Column }) {
  return (
    <Table aria-label={column.name} className="w-50" striped>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead {...column.headProps}>{column.head}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {[0, 1, 2].map((row) => (
          <TableRow key={row}>
            <TableCell {...column.cellProps}>{column.cell}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

function Columns() {
  return (
    <div className="flex max-w-300 flex-wrap items-start gap-4">
      {columns.map((column) => (
        <div key={column.name} className="flex flex-col gap-2">
          <span className="text-ui-caption text-secondary-muted-foreground">{column.name}</span>
          <ColumnExample column={column} />
        </div>
      ))}
    </div>
  );
}

const meta = {
  title: 'Components/Data Display/Table',
  component: Table,
  subcomponents: { TableHeader, TableBody, TableRow, TableHead, TableCell, TableFooter, TableCellTwoLines },
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Semantic table built from `Table`, `TableHeader`, `TableBody`, `TableRow`, `TableHead` and `TableCell`, with sorting, selection, striping and a filter / search toolbar. The Row, Header Row and Column Types stories show the parts on their own. Controls inside a row are always the small size: `Button size="sm"` / `"icon-sm"`, and `size="sm"` on `Input`, `SearchBar` and `SelectTrigger` (32px). Source: shadcn. Figma: Tables (27).',
      },
    },
  },
  tags: ['autodocs', 'status:stable', 'source-shadcn'],
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  // Known accessibility issue (aria-valid-attr-value): fails the a11y check; listed in ACCESSIBILITY_GUIDELINES.md › Known issues. Remove this line when fixed.
  parameters: { a11y: { test: 'todo' } },
  render: () => <ProjectsTable />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Select User Onboarding Audit' }));
    await expect(canvas.getByRole('checkbox', { name: 'Select all' })).toBePartiallyChecked();
    await userEvent.click(canvas.getByRole('tab', { name: 'Delayed' }));
    await expect(canvas.queryByText('User Onboarding Audit')).not.toBeInTheDocument();
  },
};

/**
 * Every row state, each a `table-*` token. Selected is `table-row-selected` (orchid-50; `table-row-selected-alternate`, accent-soft on a
 * stripe) and hover is orchid (`table-row-hover`), so they never read alike. A selected row also has the accent edge, the ticked checkbox
 * Hover wins over selected. Figma: Table Row (29).
 */
export const RowStates: Story = {
  render: () => (
    <VariantGrid
      args={{} as RowExampleProps}
      direction="column"
      variants={[
        { name: 'Default', args: { withCheckbox: true } },
        { name: 'Hover', args: { withCheckbox: true, className: 'bg-table-row-hover' } },
        { name: 'Selected', args: { withCheckbox: true, selected: true } },
        { name: 'Selected, hover', args: { withCheckbox: true, selected: true, className: 'data-[state=selected]:bg-table-row-hover' } },
        { name: 'Striped (alternate)', args: { striped: true, withCheckbox: true } },
        { name: 'Striped, selected', args: { striped: true, withCheckbox: true, selected: true } },
        { name: 'Row header (oat)', args: { rowHeader: true, withCheckbox: true } },
        { name: 'Row header (oat), selected', args: { rowHeader: true, withCheckbox: true, selected: true } },
        { name: 'Without checkbox, selected', args: { selected: true } },
      ]}
      render={(a) => <RowExample {...a} />}
    />
  ),
};

/**
 * `headerTone="oat"` gives the column header row and every row header (`TableHead scope="row"`) the oat `table-header` background,
 * setting the headers apart from the data. A selected row's header takes `table-row-header-selected`: its row's colour with `accent-soft-foreground` mixed in (5%). Figma: Respondents table.
 */
export const OatHeaders: Story = {
  args: { striped: false },
  argTypes: { striped: { control: 'boolean' } },
  render: function Render({ striped }) {
    const [selected, setSelected] = React.useState<number[]>([3]);
    const toggle = (id: number) => setSelected((current) => (current.includes(id) ? current.filter((x) => x !== id) : [...current, id]));
    return (
      <Table aria-label="Projects" headerTone="oat" striped={striped}>
        <TableHeader>
          <TableRow>
            {/* `divider` carries the row headers' right edge up through the header row. */}
            <TableHead checkbox divider>
              <Checkbox
                aria-label="Select all"
                checked={selected.length === projects.length ? true : selected.length ? 'indeterminate' : false}
                onCheckedChange={(checked) => setSelected(checked === true ? projects.map((p) => p.id) : [])}
              />
            </TableHead>
            <TableHead>Project</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Status</TableHead>
            <TableHead align="right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {projects.map((row) => (
            <TableRow key={row.id} selected={selected.includes(row.id)}>
              {/* The checkbox column holds the row headers. */}
              <TableHead scope="row" checkbox>
                <Checkbox aria-label={`Select ${row.name}`} checked={selected.includes(row.id)} onCheckedChange={() => toggle(row.id)} />
              </TableHead>
              <TableCell>{row.name}</TableCell>
              <TableCell muted>{row.role}</TableCell>
              <TableCell>
                <Tag variant={statusVariant[row.status as keyof typeof statusVariant]}>{row.status}</Tag>
              </TableCell>
              <TableCell align="right">{row.amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const first = canvas.getByRole('checkbox', { name: `Select ${projects[0]?.name}` });
    await userEvent.click(first);
    await expect(first.closest('tr')).toHaveAttribute('aria-selected', 'true');
    await expect(canvas.getAllByRole('rowheader')).toHaveLength(projects.length);
  },
};

/** The header row: plain, with a select-all checkbox, and sortable columns with `aria-sort`. Figma: Table Header Row (28). */
export const HeaderRowStates: Story = {
  // Known accessibility issue (scrollable-region-focusable): fails the a11y check; listed in ACCESSIBILITY_GUIDELINES.md › Known issues. Remove this line when fixed.
  parameters: { a11y: { test: 'todo' } },
  render: () => (
    <VariantGrid
      args={{} as HeaderRowProps}
      direction="column"
      variants={[
        { name: 'Default', args: {} },
        { name: 'With checkbox', args: { checkbox: true } },
        { name: 'Sortable', args: { sortable: true } },
        { name: 'Sortable with checkbox (ascending)', args: { checkbox: true, sortable: true, sort: 'asc' } },
      ]}
      render={(a) => <HeaderRow {...a} />}
    />
  ),
};

const onSort = fn();
export const HeaderRowSortable: Story = {
  render: () => <HeaderRow sortable onSort={onSort} />,
  play: async ({ canvasElement }) => {
    onSort.mockClear();
    await userEvent.click(within(canvasElement).getAllByRole('button', { name: 'Status' })[0]!);
    await expect(onSort).toHaveBeenCalledTimes(1);
  },
};

/** The cell types a column can hold: text, muted, sortable, checkbox, role / status tags, two-line (with avatar), option, actions, select and radio. Figma: Table column. */
export const ColumnTypes: Story = {
  render: () => <Columns />,
};
