import type { Meta, StoryObj } from '@storybook/react-vite';
import * as React from 'react';
import { ChatCircleDots } from '@phosphor-icons/react';
import { expect, fn, userEvent, within } from 'storybook/test';

import { Button } from '../Buttons & Actions/Button';
import { SelectionComment } from './SelectionComment';

const meta = {
  title: 'Conversation & AI Chat/Selection Comment',
  component: SelectionComment,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Popover with a one-line "Add a comment" field and a send button. Anchors to a trigger element (an "Ask AI" button) or to a rectangle (a text selection, via `anchorRect`). `onSubmit(comment)` fires with an empty or filled comment and the popover closes; Escape or a click outside closes it without submitting. Pure: the app decides where to offer it. Source: Custom (Radix Popover).',
      },
    },
  },
  tags: ['autodocs', 'status:review', 'source-custom'],
  args: { onSubmit: fn() },
} satisfies Meta<typeof SelectionComment>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Anchored to an "Ask AI" button on an item. */
export const FromTrigger: Story = {
  render: (args) => (
    <SelectionComment {...args}>
      <Button variant="outline" size="sm">
        <ChatCircleDots size={16} aria-hidden />
        Ask AI
      </Button>
    </SelectionComment>
  ),
  play: async ({ args, canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Ask AI' }));
    const page = within(document.body);
    await userEvent.type(await page.findByRole('textbox', { name: 'Comment' }), 'Make this less leading{enter}');
    await expect(args.onSubmit).toHaveBeenCalledWith('Make this less leading');
  },
};

function SelectionDemo({ onSubmit }: { onSubmit: (comment: string) => void }) {
  const [rect, setRect] = React.useState<DOMRect | null>(null);
  const [last, setLast] = React.useState<string | null>(null);
  return (
    <div className="flex w-120 flex-col gap-4">
      <p
        className="text-body-base text-surface-foreground"
        onMouseUp={() => {
          const selection = window.getSelection();
          if (!selection || selection.isCollapsed) return;
          setRect(selection.getRangeAt(0).getBoundingClientRect());
        }}
      >
        Select any words in this paragraph. We want to understand why subscribers stay with a meal kit service instead of
        switching to a competitor, and what would make them leave.
      </p>
      <SelectionComment
        open={rect != null}
        anchorRect={rect}
        onOpenChange={(open) => !open && setRect(null)}
        onSubmit={(comment) => {
          setLast(comment);
          onSubmit(comment);
        }}
      />
      {last != null && <p className="text-body-small text-muted-foreground">Submitted: “{last}”</p>}
    </div>
  );
}

/** Anchored to a text selection: select words in the paragraph. */
export const FromTextSelection: Story = {
  render: (args) => <SelectionDemo onSubmit={args.onSubmit} />,
};

/** Open, anchored to a fixed rectangle, to show the resting look. */
export const Open: Story = {
  args: { open: true, anchorRect: { x: 200, y: 120, top: 120, left: 200, right: 320, bottom: 140, width: 120, height: 20 } },
  render: (args) => <div className="h-40 w-120"><SelectionComment {...args} /></div>,
};

/** `requireComment`: Send stays disabled (outlined) until a comment is typed, and the comment is sent trimmed. */
export const RequireComment: Story = {
  args: { open: true, requireComment: true, anchorRect: { x: 200, y: 120, top: 120, left: 200, right: 320, bottom: 140, width: 120, height: 20 } },
  render: (args) => <div className="h-40 w-120"><SelectionComment {...args} /></div>,
};
