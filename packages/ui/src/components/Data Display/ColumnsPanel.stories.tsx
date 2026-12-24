import type { Meta, StoryObj } from '@storybook/react-vite';
import * as React from 'react';
import { expect, fn, userEvent, within } from 'storybook/test';

import { Tag } from '../Tags & Badges/Tag';
import { ColumnsPanel, type ColumnsPanelColumn } from './ColumnsPanel';
import { DataTable, type DataTableColumnDef } from './DataTable';

const segment = <Tag variant="default">Segment</Tag>;

const respondentColumns: ColumnsPanelColumn[] = [
  { id: 'respondent', label: 'Respondent', visible: true, locked: true },
  { id: 'qualification', label: 'Qualification', visible: true },
  { id: 'audience', label: 'Audience', visible: true },
  { id: 'role', label: 'Role', visible: true },
  { id: 'email', label: 'Email', visible: true },
  { id: 'phone', label: 'Phone', visible: false },
  { id: 'timezone', label: 'Timezone', visible: true },
  { id: 'gender', label: 'Gender', visible: true, badge: segment },
  { id: 'country', label: 'Country', visible: true, badge: segment },
  { id: 'sel', label: 'Social Economic Level (SEL) / Income', visible: true, badge: segment },
  { id: 'consumption', label: 'Consumption Recency', visible: false, badge: segment },
];

/** Keeps the panel's state in the story, as a consumer would. */
function useColumns(initial: ColumnsPanelColumn[]) {
  const [columns, setColumns] = React.useState(initial);
  const onVisibilityChange = (id: string, visible: boolean) =>
    setColumns((current) => current.map((column) => (column.id === id ? { ...column, visible } : column)));
  const onOrderChange = (order: string[]) =>
    setColumns((current) => order.map((id) => current.find((column) => column.id === id) as ColumnsPanelColumn));
  return { columns, onVisibilityChange, onOrderChange };
}

const meta = {
  title: 'Components/Data Display/Columns Panel',
  component: ColumnsPanel,
  tags: ['autodocs', 'status:stable', 'source-custom'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'A side panel that chooses which of a table\'s columns are shown and in what order: tick a column to show it, drag a row (or focus its handle and press the up and down arrows) to move it. A `locked` column is always shown and never moves. The panel owns no state: pass `columns` in their current order and update them from `onVisibilityChange` and `onOrderChange`, for example from a controlled `DataTable`\'s `columnVisibility` and `columnOrder`. Figma: "Respondents — Columns panel open".',
      },
    },
  },
  args: {
    columns: respondentColumns,
    onVisibilityChange: fn(),
    onOrderChange: fn(),
    onClose: fn(),
  },
  argTypes: {
    columns: { control: false },
  },
  decorators: [
    (Story) => (
      <div className="flex h-160 justify-end bg-background">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ColumnsPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: function Render(args) {
    const state = useColumns(args.columns);
    return (
      <ColumnsPanel
        {...args}
        {...state}
        onVisibilityChange={(id, visible) => {
          args.onVisibilityChange(id, visible);
          state.onVisibilityChange(id, visible);
        }}
        onOrderChange={(order) => {
          args.onOrderChange(order);
          state.onOrderChange(order);
        }}
      />
    );
  },
};

/** Ticking a column and moving one with the keyboard; the locked column can't be cleared or passed. */
export const KeyboardReorder: Story = {
  ...Default,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('checkbox', { name: 'Respondent' })).toBeDisabled();

    await userEvent.click(canvas.getByRole('checkbox', { name: 'Phone' }));
    await expect(args.onVisibilityChange).toHaveBeenCalledWith('phone', true);
    await expect(canvas.getByRole('checkbox', { name: 'Phone' })).toBeChecked();

    const handle = canvas.getByRole('button', { name: /^Move Audience/ });
    handle.focus();
    await userEvent.keyboard('{ArrowUp}');
    const [respondent, qualification, audience, ...rest] = respondentColumns.map((column) => column.id);
    await expect(args.onOrderChange).toHaveBeenLastCalledWith([respondent, audience, qualification, ...rest]);
    await expect(canvas.getByRole('button', { name: /^Move Audience, position 2/ })).toHaveFocus();

    // The locked Respondent column sits above it: one more step up is refused.
    await userEvent.keyboard('{ArrowUp}');
    await expect(args.onOrderChange).toHaveBeenCalledTimes(1);
  },
};

interface Respondent {
  id: string;
  respondent: string;
  qualification: 'Qualified' | 'Disqualified';
  audience: string;
  email: string;
  country: string;
}

const respondents: Respondent[] = [
  { id: 'r1', respondent: 'Amelia Vaughan', qualification: 'Qualified', audience: 'Suburban adults, 25 to 44', email: 'amelia.vaughan@example.co.uk', country: 'United Kingdom' },
  { id: 'r2', respondent: 'Ana Costa', qualification: 'Qualified', audience: 'Latin American women', email: 'ana.costa@example.com', country: 'Brazil' },
  { id: 'r3', respondent: 'Benjamin Hart', qualification: 'Qualified', audience: '—', email: 'benjamin.hart@example.com', country: 'United States' },
  { id: 'r4', respondent: 'Chloe Dubois', qualification: 'Disqualified', audience: 'Suburban adults, 25 to 44', email: 'chloe.dubois@example.com', country: 'France' },
  { id: 'r5', respondent: 'Daniel Park', qualification: 'Qualified', audience: '—', email: 'daniel.park@example.com', country: 'Canada' },
];

const tableColumns: DataTableColumnDef<Respondent>[] = [
  { accessorKey: 'respondent', header: 'Respondent', enableHiding: false, meta: { label: 'Respondent' } },
  {
    accessorKey: 'qualification',
    header: 'Qualification',
    meta: { label: 'Qualification' },
    cell: ({ row }) => (
      <Tag variant={row.original.qualification === 'Qualified' ? 'success' : 'destructive'}>{row.original.qualification}</Tag>
    ),
  },
  { accessorKey: 'audience', header: 'Audience', meta: { label: 'Audience' } },
  { accessorKey: 'email', header: 'Email', meta: { label: 'Email' } },
  { accessorKey: 'country', header: 'Country', meta: { label: 'Country' } },
];

const tableLabels: Record<string, string> = {
  respondent: 'Respondent',
  qualification: 'Qualification',
  audience: 'Audience',
  email: 'Email',
  country: 'Country',
};

/** The panel driving a controlled `DataTable`: its `columns` come from the table's `columnVisibility` and `columnOrder`. */
export const WithDataTable: Story = {
  // Known accessibility issue (scrollable-region-focusable): fails the a11y check; listed in ACCESSIBILITY_GUIDELINES.md › Known issues. Remove this line when fixed.
  parameters: { a11y: { test: 'todo' } },
  render: function Render(args) {
    const [visibility, setVisibility] = React.useState<Record<string, boolean>>({ country: false });
    const [order, setOrder] = React.useState(Object.keys(tableLabels));
    const panelColumns: ColumnsPanelColumn[] = order.map((id) => ({
      id,
      label: tableLabels[id] ?? id,
      visible: visibility[id] !== false,
      locked: id === 'respondent',
      badge: id === 'country' ? segment : undefined,
    }));
    return (
      <div className="flex h-full w-full">
        <div className="min-w-0 flex-1 p-6">
          <DataTable
            aria-label="Respondents"
            columns={tableColumns}
            data={respondents}
            getRowId={(row) => row.id}
            columnVisibility={visibility}
            onColumnVisibilityChange={setVisibility}
            columnOrder={order}
            onColumnOrderChange={setOrder}
          />
        </div>
        <ColumnsPanel
          {...args}
          columns={panelColumns}
          onVisibilityChange={(id, visible) => setVisibility((current) => ({ ...current, [id]: visible }))}
          onOrderChange={setOrder}
        />
      </div>
    );
  },
};
