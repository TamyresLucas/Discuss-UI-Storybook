import type { Meta, StoryObj } from '@storybook/react-vite';

import { Avatar } from './Avatar';

const meta = {
  title: 'Components/Identity/Avatar',
  component: Avatar,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: "A person's picture: a 40px rounded square, or a 24px circle to sit beside a name (`size=\"sm\"`), on orchid-200, the photo covering it, or their initials when there is none (or it fails to load). Figma: \"Avatar\". Source: Custom.",
      },
    },
  },
  tags: ['autodocs', 'status:stable', 'source-custom'],
  args: { name: 'Tamyres Lucas' },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Initials: Story = {};
export const Photo: Story = { args: { src: 'https://picsum.photos/seed/avatar/80' } };
export const Small: Story = { args: { size: 'sm' } };
export const SmallPhoto: Story = { args: { size: 'sm', src: 'https://picsum.photos/seed/avatar/80' } };
/** Beside the name, in a table cell or a list. The name is right there, so the avatar is hidden from screen readers. */
export const SmallWithName: Story = {
  render: () => (
    <span className="flex items-center gap-2 text-body-small text-surface-foreground">
      <Avatar size="sm" name="Tamyres Lucas" aria-hidden="true" />
      Tamyres Lucas
    </span>
  ),
};
