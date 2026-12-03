import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import { FileAttachment } from './FileAttachment';

const meta = {
  title: 'Conversation & AI Chat/File Attachment',
  component: FileAttachment,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A 128px file card: the name (up to two lines) and a file-type badge. With `onRemove` it is the composer card, whose round remove button shows on hover or keyboard focus; without it, the card in a sent message. Source: Custom. Figma: User Message Bubble (54) › File attached.',
      },
    },
  },
  tags: ['autodocs', 'status:review', 'source-custom'],
  args: { name: 'Meal kit discussion guide.pdf', type: 'PDF' },
} satisfies Meta<typeof FileAttachment>;

export default meta;
type Story = StoryObj<typeof meta>;

/** In a sent message: no remove button. */
export const Sent: Story = {};

/** In the composer: hover or tab to it to show the remove button. */
export const Removable: Story = {
  args: { onRemove: fn() },
  play: async ({ args, canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Remove Meal kit discussion guide.pdf' }));
    await expect(args.onRemove).toHaveBeenCalled();
  },
};

export const LongNameClamps: Story = {
  args: { name: '_712020a30cd77748de4da1bbf42cf9fbf1d622-Design MD Research-110826-200546 (1).pdf', onRemove: fn() },
};

export const WithoutType: Story = { args: { name: 'notes', type: undefined } };
