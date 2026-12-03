import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import { VariantGrid } from '../shared/VariantGrid';
import { AskAiToggle } from './AskAiToggle';

const meta = {
  title: 'Conversation & AI Chat/Ask AI Toggle',
  component: AskAiToggle,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A sparkle toggle that picks an item to ask the AI about. `menu` is 40px with a subtle fill (beside a message or card); `action` is 32px and bare until hovered or pressed (in a row of actions). The sparkle fills while pressed. Labelled "Ask AI" unless you pass `aria-label`. Source: Custom. Figma: User Message Bubble (54) › Ask AI toggle.',
      },
    },
  },
  tags: ['autodocs', 'status:review', 'source-custom'],
  argTypes: {
    type: { control: 'radio', options: ['menu', 'action'] },
  },
  args: { onPressedChange: fn() },
} satisfies Meta<typeof AskAiToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: (args) => (
    <VariantGrid
      args={args}
      variants={[
        { name: 'Menu', args: { type: 'menu' } },
        { name: 'Action', args: { type: 'action' } },
        { name: 'Pressed', args: { type: 'menu', defaultPressed: true } },
        { name: 'Disabled', args: { disabled: true } },
      ]}
      render={(a) => <AskAiToggle {...a} />}
    />
  ),
};

export const Toggles: Story = {
  play: async ({ args, canvasElement }) => {
    const toggle = within(canvasElement).getByRole('button', { name: 'Ask AI' });
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await expect(args.onPressedChange).toHaveBeenCalledWith(true);
  },
};
