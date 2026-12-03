import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';

import { OpenEndAnswer } from './OpenEndAnswer';

const meta = {
  title: 'Question Types/Open End Answer',
  component: OpenEndAnswer,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'The answer field of an open-end question: a multi-line `Textarea` with a live "0/1000 characters" counter under it. `maxLength` sets the limit (default 1000); the placeholder defaults to "Write your answer". Source: Custom. Figma: Question input › Open end.',
      },
    },
  },
  tags: ['autodocs', 'status:review', 'source-custom'],
  decorators: [
    (Story) => (
      <div className="w-120">
        <Story />
      </div>
    ),
  ],
  args: { 'aria-label': 'Your answer' },
} satisfies Meta<typeof OpenEndAnswer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};

export const Filled: Story = {
  args: { defaultValue: 'I stay because the recipes change every week and I never have to plan dinner.' },
};

export const ShortLimit: Story = { args: { maxLength: 140 } };

export const Disabled: Story = { args: { disabled: true } };

export const CountsCharacters: Story = {
  args: { maxLength: 200 },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('0/200 characters')).toBeInTheDocument();
    await userEvent.type(canvas.getByRole('textbox', { name: 'Your answer' }), 'Hello');
    await expect(canvas.getByText('5/200 characters')).toBeInTheDocument();
  },
};
