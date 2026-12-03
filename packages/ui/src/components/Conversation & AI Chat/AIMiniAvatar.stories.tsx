import type { Meta, StoryObj } from '@storybook/react-vite';

import { VariantGrid } from '../shared/VariantGrid';
import { AIMiniAvatar } from './AIMiniAvatar';

const meta = {
  title: 'Conversation & AI Chat/AI Mini Avatar',
  component: AIMiniAvatar,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'The AI mark with an optional status line (Thinking, Executing, Working on it + elapsed time). Draws itself on, left to right, in a loop while busy, unless the user prefers reduced motion. Announced politely to screen readers. Source: Custom. Figma: AI Mini Avatar (57).',
      },
    },
  },
  tags: ['autodocs', 'status:review', 'source-custom'],
  argTypes: { status: { control: 'select', options: ['idle', 'thinking', 'executing', 'working'] } },
} satisfies Meta<typeof AIMiniAvatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const States: Story = {
  render: (args) => (
    <VariantGrid
      args={args}
      variants={[
        { name: 'Idle', args: { status: 'idle' } },
        { name: 'Thinking', args: { status: 'thinking' } },
        { name: 'Executing', args: { status: 'executing' } },
        { name: 'Working on it', args: { status: 'working', elapsed: '45 s' } },
      ]}
      render={(a) => <AIMiniAvatar {...a} />}
    />
  ),
};
