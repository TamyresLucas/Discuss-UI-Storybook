import type { Meta, StoryObj } from '@storybook/react-vite';

import { QuestionTypeIcon, type QuestionType } from './QuestionTypeIcon';

const types: QuestionType[] = ['select-one', 'select-multiple', 'ranking', 'upload', 'upload-video', 'upload-photo', 'upload-document', 'rating', 'open-end', 'screen-recording'];

const meta = {
  title: 'Patterns/Question Types/Question Type Icon',
  component: QuestionTypeIcon,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Duotone glyphs that identify each question type, in the accent colour. Source: Custom. Figma: Question type icons.',
      },
    },
  },
  tags: ['autodocs', 'status:review', 'source-custom'],
  argTypes: { type: { control: 'select', options: types } },
  args: { type: 'select-one' },
} satisfies Meta<typeof QuestionTypeIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const AllTypes: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      {types.map((type) => (
        <QuestionTypeIcon key={type} type={type} />
      ))}
    </div>
  ),
};
