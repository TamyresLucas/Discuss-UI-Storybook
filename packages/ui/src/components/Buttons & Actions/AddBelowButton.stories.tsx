import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import { AddBelowButton } from './AddBelowButton';

const meta = {
  title: 'Components/Actions/Add Below Button',
  component: AddBelowButton,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'An "add below" button centred in the gap under a card, shown while the card is hovered or focused. Put it inside a `relative` wrapper with the `group/editor` class (what `QuestionEditorCard` uses); it takes no clicks while hidden and showing it moves nothing. Source: Custom.',
      },
    },
  },
  tags: ['autodocs', 'status:stable', 'source-custom'],
  args: { label: 'Add question below question 1', children: 'Add question', onAdd: fn() },
  decorators: [
    (Story) => (
      <div className="flex flex-col gap-10">
        <div className="group/editor relative w-120 rounded-xl border border-border bg-surface p-6 text-body-base">
          Hover this card
          <Story />
        </div>
        <div className="w-120 rounded-xl border border-border bg-surface p-6 text-body-base">The next card</div>
      </div>
    ),
  ],
} satisfies Meta<typeof AddBelowButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

// A scripted hover does not set CSS :hover, so the play reaches the button the keyboard way: focus inside the card shows it and lets it take clicks.
export const ShowsOnFocusAndCallsOnAdd: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: args.label });
    await expect(button).toHaveClass('opacity-0');
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(args.onAdd).toHaveBeenCalledOnce();
  },
};
