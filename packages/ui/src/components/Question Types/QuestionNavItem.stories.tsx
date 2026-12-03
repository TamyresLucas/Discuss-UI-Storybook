import type { Meta, StoryObj } from '@storybook/react-vite';

import { VariantGrid } from '../shared/VariantGrid';
import { QuestionNavItem } from './QuestionNavItem';

const label = 'What do you enjoy most about our coffee?';

const meta = {
  title: 'Patterns/Question Types/Question Nav Item',
  component: QuestionNavItem,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'One row of the activity builder\'s question list. Leading icon is the question type, muted by default and accent when `selected`; hover swaps it for a drag handle; `error` shows the exclamation circle in the destructive colour and `warning` the exclamation triangle in the warning colour (`error` wins when both are set); `selected` marks the open question. Source: Custom. Figma: Question navigation.',
      },
    },
  },
  tags: ['autodocs', 'status:review', 'source-custom'],
  args: { children: label },
} satisfies Meta<typeof QuestionNavItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const States: Story = {
  render: (args) => (
    <VariantGrid
      args={args}
      direction="column"
      variants={[
        { name: 'Open end', args: { questionType: 'open-end' } },
        { name: 'Screen recording', args: { questionType: 'screen-recording', children: 'Show us how you usually plan your week' } },
        { name: 'Selected', args: { selected: true } },
        { name: 'Error', args: { error: true } },
        { name: 'Selected with error', args: { selected: true, error: true } },
        { name: 'Warning', args: { warning: true } },
        { name: 'Selected with warning', args: { selected: true, warning: true } },
      ]}
      render={(a) => <QuestionNavItem {...a} />}
    />
  ),
};

export const List: Story = {
  render: () => (
    <nav aria-label="Questions" className="flex w-106.5 flex-col gap-3">
      <QuestionNavItem questionType="open-end" selected>{label}</QuestionNavItem>
      <QuestionNavItem questionType="rating">How often do you visit?</QuestionNavItem>
      <QuestionNavItem error>Which drinks do you order?</QuestionNavItem>
      <QuestionNavItem warning>Why do you visit, and how often?</QuestionNavItem>
    </nav>
  ),
};

/** `showDragHandle={false}`: the type icon stays on hover, for a row that can't be moved (e.g. while editing a translation). */
export const NotDraggable: Story = { args: { children: 'Which of the following best describes your primary role?', questionType: 'select-one', showDragHandle: false } };
