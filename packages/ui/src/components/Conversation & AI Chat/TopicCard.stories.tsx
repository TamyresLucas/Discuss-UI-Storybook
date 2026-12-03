import type { Meta, StoryObj } from '@storybook/react-vite';
import { Clipboard, Clock, FolderOpen, Question } from '@phosphor-icons/react';
import { expect, fn, userEvent, within } from 'storybook/test';

import { Badge } from '../Tags & Badges/Badge';
import { TopicActivityRow, TopicCard, TopicCardMetaItem, TopicCardTag } from './TopicCard';

const meta = {
  title: 'Conversation & AI Chat/Topic Card',
  component: TopicCard,
  subcomponents: { TopicCardMetaItem, TopicCardTag, TopicActivityRow },
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A bordered card inside an AI reply that sums up a topic: icon, display-font title, an optional badge, a description, then optional `TopicCardTag` chips and a `TopicCardMetaItem` meta line. `TopicActivityRow` is the divider row above a card that links to the item just created. Source: Custom. Figma: AI Response Container (55) › Topic.',
      },
    },
  },
  tags: ['autodocs', 'status:review', 'source-custom'],
  decorators: [
    (Story) => (
      <div className="w-150">
        <Story />
      </div>
    ),
  ],
  args: {
    icon: <FolderOpen weight="fill" />,
    title: 'Meal kit retention',
    description:
      'Understand why subscribers choose to remain subscribed to your meal kit service rather than switching to a competitor, and which factors most influence that decision.',
  },
} satisfies Meta<typeof TopicCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** A badge beside the title and topic chips under the description (the research goal). */
export const WithBadgeAndTags: Story = {
  args: {
    badge: <Badge>English (United States)</Badge>,
    tags: (
      <>
        <TopicCardTag>Buyer Decision</TopicCardTag>
        <TopicCardTag>Competitive Analysis</TopicCardTag>
      </>
    ),
  },
};

/** A meta line of icon + text items (an activity). */
export const WithMeta: Story = {
  args: {
    icon: <Clipboard />,
    title: 'Decision Drivers',
    description: "Uncover the key moments and factors that shape a subscriber's decision to stay, leave, or consider alternatives.",
    meta: (
      <>
        <TopicCardMetaItem icon={<Question />}>7 Questions</TopicCardMetaItem>
        <TopicCardMetaItem icon={<Clock />}>30 minutes</TopicCardMetaItem>
      </>
    ),
  },
};

/** `TopicActivityRow`: the row that links to the item the AI just created, above its card. */
export const ActivityRow: StoryObj<typeof TopicActivityRow> = {
  args: { status: 'New Activity Created', children: 'Meal kit retention / Decision Drivers', onClick: fn() },
  render: (args) => <TopicActivityRow {...args} />,
  play: async ({ args, canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: /New Activity Created/ }));
    await expect(args.onClick).toHaveBeenCalled();
  },
};
