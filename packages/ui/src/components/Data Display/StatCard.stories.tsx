import { Warning } from '@phosphor-icons/react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { VariantGrid } from '../shared/VariantGrid';
import { StatCard } from './StatCard';

const meta = {
  title: 'Components/Data Display/Stat Card',
  component: StatCard,
  parameters: {
    layout: 'centered',
    docs: { description: { component: 'A small label/value tile; `warning` tints it yellow. Source: Custom. Figma: Activity control › stat-card.' } },
  },
  tags: ['autodocs', 'status:review', 'source-custom'],
  args: { label: 'Total questions', value: '3', className: 'w-40.75' },
} satisfies Meta<typeof StatCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** `warning` tints the card yellow; `success` / `destructive` / `subtle` are tinted cards with no border, for stats on a white panel; `caption` adds small text under the value saying what it refers to. */
export const Variants: Story = {
  render: (args) => (
    <VariantGrid
      args={args}
      variants={[
        { name: 'Warning', args: { variant: 'warning', value: '38', icon: <Warning size={24} className="text-warning-soft-foreground" /> } },
        { name: 'Success', args: { variant: 'success', label: 'Issues', value: 'None' } },
        { name: 'Destructive', args: { variant: 'destructive', label: 'Issues', value: '3' } },
        { name: 'Subtle', args: { variant: 'subtle' } },
        { name: 'With caption', args: { variant: 'subtle', label: 'Questions', value: '16', caption: '11 open-ended · 5 closed-ended' } },
      ]}
      render={(a) => <StatCard {...a} />}
    />
  ),
};
