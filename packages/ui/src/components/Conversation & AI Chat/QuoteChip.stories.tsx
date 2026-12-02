import type { Meta, StoryObj } from '@storybook/react-vite';
import * as React from 'react';
import { expect, fn, userEvent, within } from 'storybook/test';

import { ChatInput } from './ChatInput';
import { QuoteChip } from './QuoteChip';

const meta = {
  title: 'Conversation & AI Chat/Quote Chip',
  component: QuoteChip,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A quoted reference above the `ChatInput` text: reply arrow, the quoted item or selected text (one line, cut with an ellipsis), an optional "With reply" tag when the user wrote a comment, and a remove button. Pass several to `ChatInput`\'s `quotes` slot; they stack. Source: Custom.',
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
  args: { quote: 'How often do you cook dinner at home during a typical week?', onRemove: fn() },
} satisfies Meta<typeof QuoteChip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithReply: Story = { args: { hasComment: true } };

export const LongQuoteTruncates: Story = {
  args: {
    quote:
      'Thinking about the last time you chose a meal kit over cooking from scratch, walk me through what was going on that day and what made the kit feel like the better option',
    hasComment: true,
  },
};

export const Removes: Story = {
  play: async ({ args, canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Remove quote' }));
    await expect(args.onRemove).toHaveBeenCalled();
  },
};

const initialQuotes = [
  { id: 'q1', quote: 'Q3. How often do you cook dinner at home?', hasComment: true },
  { id: 'q2', quote: 'Study plan › Step 2: Warm-up questions', hasComment: false },
  { id: 'q3', quote: 'what made the kit feel like the better option', hasComment: true },
];

function ComposerWithQuotes() {
  const [quotes, setQuotes] = React.useState(initialQuotes);
  return (
    <ChatInput
      quotes={quotes.map((q) => (
        <QuoteChip key={q.id} quote={q.quote} hasComment={q.hasComment} onRemove={() => setQuotes((all) => all.filter((x) => x.id !== q.id))} />
      ))}
    />
  );
}

/** Stacked in `ChatInput`: the placeholder hides and send is enabled while any quote is attached. */
export const InChatInput: Story = {
  decorators: [(Story) => <div className="w-250"><Story /></div>],
  render: () => <ComposerWithQuotes />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('textbox', { name: 'Message' })).not.toHaveAttribute('placeholder');
    await expect(canvas.getByRole('button', { name: 'Send' })).toBeEnabled();
    for (const button of canvas.getAllByRole('button', { name: 'Remove quote' })) await userEvent.click(button);
    await expect(canvas.getByRole('textbox', { name: 'Message' })).toHaveAttribute('placeholder');
    await expect(canvas.getByRole('button', { name: 'Send' })).toBeDisabled();
  },
};
