import type { Meta, StoryObj } from '@storybook/react-vite';
import { Clock } from '@phosphor-icons/react';
import { expect, userEvent, within } from 'storybook/test';

import { Tag } from '../Tags & Badges/Tag';
import { InlineNumberEdit } from './InlineNumberEdit';

const meta = {
  title: 'Forms & Data Entry/Inline Number Edit',
  component: InlineNumberEdit,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          "A number edited in place: `InlineEdit`'s read state (grey fill and a pencil on hover) showing the value and a short unit, which opens a `NumberInput` stepper. Changes save as they are made; Enter, Escape or leaving the stepper closes it. `size=\"sm\"` is 24px tall to sit beside a tag. Source: Custom.",
      },
    },
  },
  tags: ['autodocs', 'status:review', 'source-custom'],
  args: { 'aria-label': 'Question 2', defaultValue: 3, unit: 'minutes', readUnit: 'min', min: 1, max: 120 },
} satisfies Meta<typeof InlineNumberEdit>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: /Question 2/ }));
    await expect(canvas.getByRole('spinbutton', { name: 'Question 2' })).toBeInTheDocument();
  },
};

export const SmallBesideATag: Story = {
  args: { size: 'sm', icon: <Clock size={14} aria-hidden /> },
  render: (args) => (
    <div className="flex items-center gap-2">
      <Tag>Open-end</Tag>
      <InlineNumberEdit {...args} />
    </div>
  ),
};

export const Disabled: Story = { args: { disabled: true } };
