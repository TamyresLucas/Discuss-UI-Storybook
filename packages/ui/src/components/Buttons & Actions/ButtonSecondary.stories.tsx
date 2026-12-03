import { Plus } from '@phosphor-icons/react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import { VariantGrid } from '../shared/VariantGrid';
import { Button } from './Button';

const meta = {
  title: 'Buttons & Actions/Button (Secondary)',
  component: Button,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Outline / subtle / ghost buttons with icon + label (Upload, Filter). Source: shadcn. Figma: Buttons (13).',
      },
    },
  },
  tags: ['autodocs', 'status:review', 'source-shadcn'],
  argTypes: {
    variant: { control: 'select', options: ['subtle', 'outline', 'ghost'] },
    size: { control: 'select', options: ['md', 'sm'] },
    disabled: { control: 'boolean' },
  },
  args: { variant: 'subtle', onClick: fn() },
  render: ({ children, ...args }) => (
    <Button {...args}>
      <Plus size={16} aria-hidden />
      {children}
    </Button>
  ),
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { children: 'Subtle' } };
export const Variants: Story = {
  args: { children: 'Label' },
  render: ({ children, ...args }) => (
    <VariantGrid
      args={args}
      variants={[
        { name: 'Subtle', args: { variant: 'subtle' } },
        { name: 'Outline', args: { variant: 'outline' } },
        { name: 'Ghost', args: { variant: 'ghost' } },
        { name: 'Outline disabled', args: { variant: 'outline', disabled: true } },
      ]}
      render={(a) => (
        <Button {...a}>
          <Plus size={16} aria-hidden />
          {children}
        </Button>
      )}
    />
  ),
};
