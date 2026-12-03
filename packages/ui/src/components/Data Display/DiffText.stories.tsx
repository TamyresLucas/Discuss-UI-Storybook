import type { Meta, StoryObj } from '@storybook/react-vite';

import { DiffText } from './DiffText';

const meta = {
  title: 'Components/Data Display/Diff Text',
  component: DiffText,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A proposed change to a text, read in place. `words` (default) marks only the words that change: removed ones struck through in the destructive foreground, added ones in the success foreground. `whole` strikes the old text and shows the new one after it, in the `accent` or `success` tone. The text style comes from `className`. Source: Custom.',
      },
    },
  },
  tags: ['autodocs', 'status:review', 'source-custom'],
  decorators: [
    (Story) => (
      <div className="w-120 text-body-base text-surface-foreground">
        <Story />
      </div>
    ),
  ],
  args: {
    before: 'If you answered yes, how often do you cook dinner at home?',
    after: 'Thinking about your answer, how often do you cook dinner at home in a typical week?',
  },
} satisfies Meta<typeof DiffText>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Words: Story = {};

export const WordsInAHeading: Story = { args: { className: 'text-heading-h4' } };

export const Whole: Story = { args: { mode: 'whole' } };

export const WholeSuccess: Story = { args: { mode: 'whole', tone: 'success' } };

export const WholeNewText: Story = { args: { mode: 'whole', tone: 'success', before: '', after: 'What do you usually cook on weekdays?' } };
