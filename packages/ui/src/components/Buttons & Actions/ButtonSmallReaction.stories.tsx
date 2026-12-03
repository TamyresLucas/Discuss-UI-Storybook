import { Plus } from '@phosphor-icons/react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import { VariantGrid } from '../shared/VariantGrid';
import { Button } from './Button';

const meta = {
  title: 'Buttons & Actions/Button (Small – Reaction)',
  component: Button,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Compact 32px action buttons (thumbs up/down, copy): `size="sm"` with a label, `size="icon-sm"` icon-only. Source: shadcn. Figma: Button (Small/Reaction) (16).',
      },
    },
  },
  tags: ['autodocs', 'status:review', 'source-shadcn'],
  argTypes: {
    variant: { control: 'select', options: ['outline', 'subtle', 'ghost', 'default', 'destructive'] },
    disabled: { control: 'boolean' },
  },
  args: { variant: 'outline', size: 'sm', onClick: fn() },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

const renderWithLabel: Story['render'] = ({ children, ...args }) => (
  <Button {...args}>
    <Plus size={16} aria-hidden />
    {children}
  </Button>
);

export const Default: Story = { args: { children: 'Outline' }, render: renderWithLabel };
export const Variants: Story = {
  args: { children: 'Outline' },
  render: ({ children, ...args }) => (
    <VariantGrid
      args={args}
      variants={[
        { name: 'With label', args: {} },
        { name: 'Icon-only', args: { size: 'icon-sm', variant: 'ghost', 'aria-label': 'Add' } },
        { name: 'Disabled', args: { disabled: true } },
      ]}
      render={(a) => (
        <Button {...a}>
          <Plus size={16} aria-hidden />
          {a.size === 'icon-sm' ? null : children}
        </Button>
      )}
    />
  ),
};
