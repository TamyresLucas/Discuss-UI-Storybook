import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import { VariantGrid } from '../shared/VariantGrid';
import { EditableTag } from './EditableTag';

const meta = {
  title: 'Components/Tags & Badges/Editable Tag',
  component: EditableTag,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Also called: Removable Tag, Chip. Compact chip for removable / addable values (Feedlot Operator ×, + Recommendation, +3 more). Source: Custom. Figma: Editable tags (41).',
      },
    },
  },
  tags: ['autodocs', 'status:review', 'source-custom'],
  argTypes: { type: { control: 'select', options: ['default', 'editable', 'add', 'multiple'] } },
  args: { children: 'Label', onRemove: fn(), onClick: fn() },
} satisfies Meta<typeof EditableTag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { type: 'default', onRemove: undefined } };
export const Editable: Story = {
  args: { type: 'editable', children: 'Feedlot Operator' },
  play: async ({ args, canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Remove Feedlot Operator' }));
    await expect(args.onRemove).toHaveBeenCalledTimes(1);
  },
};
export const Types: Story = {
  render: (args) => (
    <VariantGrid
      args={args}
      variants={[
        { name: 'Default', args: { type: 'default', onRemove: undefined } },
        { name: 'Editable', args: { type: 'editable', children: 'Feedlot Operator' } },
        { name: 'Add', args: { type: 'add', children: 'Recommendation' } },
        { name: 'Multiple', args: { type: 'multiple', children: '+3 more' } },
      ]}
      render={(a) => <EditableTag {...a} />}
    />
  ),
};
