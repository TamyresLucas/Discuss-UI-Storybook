import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import { VariantGrid } from '../shared/VariantGrid';
import { AskAiInput } from './ChatInput';

const meta = {
  title: 'Conversation & AI Chat/Ask AI Input',
  component: AskAiInput,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'The compact one-line pill for asking the AI to change one thing ("Ask for changes"). The send button fills once there is text; Enter or the button calls `onSubmit` with the text. Controlled with `value` / `onValueChange`, or uncontrolled with `defaultValue`. Source: Custom. Figma: Chat Input (56) › Ask AI.',
      },
    },
  },
  tags: ['autodocs', 'status:review', 'source-custom'],
  decorators: [
    (Story) => (
      <div className="w-100">
        <Story />
      </div>
    ),
  ],
  args: { 'aria-label': 'Ask AI', onSubmit: fn(), onValueChange: fn() },
} satisfies Meta<typeof AskAiInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const States: Story = {
  render: (args) => (
    <VariantGrid
      direction="column"
      args={args}
      variants={[
        { name: 'Empty', args: {} },
        { name: 'Filled', args: { defaultValue: 'Make it shorter' } },
        { name: 'Custom placeholder', args: { placeholder: 'What should change?' } },
        { name: 'Disabled', args: { disabled: true } },
      ]}
      render={(a) => <AskAiInput {...a} />}
    />
  ),
};

export const Submits: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('button', { name: 'Send' })).toBeDisabled();
    await userEvent.type(canvas.getByRole('textbox', { name: 'Ask AI' }), 'Make it shorter{Enter}');
    await expect(args.onSubmit).toHaveBeenCalledWith('Make it shorter');
  },
};
