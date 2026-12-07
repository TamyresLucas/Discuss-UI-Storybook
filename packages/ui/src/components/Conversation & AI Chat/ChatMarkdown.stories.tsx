import type { Meta, StoryObj } from '@storybook/react-vite';

import { ChatMarkdown } from './ChatMarkdown';

const meta = {
  title: 'Patterns/AI Chat/Chat Markdown',
  component: ChatMarkdown,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Renders an assistant reply written in markdown: every heading level becomes one semibold chat heading, bullets and numbered steps get 16px between items, bold, italics, inline code and links (opened in a new tab). Only these elements render: raw HTML and images never do. Source: Custom.',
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
} satisfies Meta<typeof ChatMarkdown>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Plain: Story = { args: { text: 'Done. I removed question 4.' } };

export const Structured: Story = {
  args: {
    text: 'I checked your study.\n\n### Questions\n\n- **Question 3** repeats question 1\n- Question 7 is blank\n\n### Next steps\n\n1. Remove question 7\n2. Merge 1 and 3\n\nSee [the guide](https://example.com) for more.',
  },
};

export const IgnoresRawHtmlAndImages: Story = {
  args: { text: 'Raw HTML such as <b>this</b> and images are not rendered.\n\n![an image](https://example.com/a.png)' },
};
