import type { Meta, StoryObj } from '@storybook/react-vite';

import { Card } from './Card';

const meta = {
  title: 'Components/Data Display/Card',
  component: Card,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A full-width white card with a 1px border and 16px corners (`rounded-xl`). It has no padding by default, so its sections (a header row, a body) bring their own; `padding` adds 16px (`md`) or 24px (`lg`). `tone` colours the border: `selected` (accent) for a selected, focused or proposed card, `error` (destructive) when something in it blocks the user. `interactive` adds a shadow while it is hovered or something inside has focus. Use `QuestionCard` for a respondent-facing question. Source: shadcn (Card, cut down to one container).',
      },
    },
  },
  tags: ['autodocs', 'status:stable', 'source-shadcn'],
  decorators: [
    (Story) => (
      <div className="w-120">
        <Story />
      </div>
    ),
  ],
  args: { padding: 'lg', children: 'Understand why subscribers choose to remain subscribed to your meal kit service.' },
  argTypes: {
    padding: { control: 'inline-radio', options: ['none', 'md', 'lg'] },
    tone: { control: 'inline-radio', options: ['default', 'selected', 'error'] },
    interactive: { control: 'boolean' },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Selected: Story = { args: { tone: 'selected' } };

export const Blocking: Story = { args: { tone: 'error' } };

export const Interactive: Story = { args: { interactive: true, children: 'Hover me' } };

export const WithSections: Story = {
  args: {
    padding: 'none',
    children: (
      <>
        <div className="flex items-center justify-between gap-2 border-b border-border p-4 text-ui-label text-surface-foreground">Research goal</div>
        <div className="p-4 text-body-base text-surface-foreground">What you want to learn, and why.</div>
      </>
    ),
  },
};
