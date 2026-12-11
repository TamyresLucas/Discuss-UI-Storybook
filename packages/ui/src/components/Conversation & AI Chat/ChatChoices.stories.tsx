import type { Meta, StoryObj } from '@storybook/react-vite';
import * as React from 'react';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { RadioGroup } from '../Forms & Data Entry/RadioGroup';
import { ChatCheckboxOptions, ChatChoices, ChatOption } from './ChatChoices';

const meta = {
  title: 'Patterns/AI Chat/Chat Choices',
  component: ChatChoices,
  subcomponents: { ChatOption, ChatCheckboxOptions },
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A question from the assistant over a list of `ChatOption` rows, shown above the chat input. An option is a quick reply (`kind="action"`, the default, a button), a single choice (`kind="radio"`, inside a `RadioGroup`) or a multiple choice (`ChatCheckboxOptions`, which always ends with "All of the above": checking it checks every option and submits after 2 seconds); each can have a description. The last option has no bottom line. Source: Custom. Figma: Chat Input (56) › Choices.',
      },
    },
  },
  tags: ['autodocs', 'status:stable', 'source-custom'],
  decorators: [
    (Story) => (
      <div className="w-150 rounded-xl border border-border bg-surface">
        <Story />
      </div>
    ),
  ],
  args: { title: 'Which research method would you like to use?' },
} satisfies Meta<typeof ChatChoices>;

export default meta;
type Story = StoryObj<typeof meta>;

const onPick = fn();

/** Quick replies: each option is a button that answers at once. */
export const QuickReplies: Story = {
  render: (args) => (
    <ChatChoices {...args}>
      <ChatOption title="In-depth interviews" description="One participant at a time, 30 to 60 minutes" onClick={() => onPick('interviews')} />
      <ChatOption title="Concept test" description="React to an idea, an ad or a package" onClick={() => onPick('concept')} />
      <ChatOption title="Not sure, help me choose" onClick={() => onPick('help')} />
    </ChatChoices>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: /Concept test/ }));
    await expect(onPick).toHaveBeenCalledWith('concept');
  },
};

function SingleChoice(args: React.ComponentProps<typeof ChatChoices>) {
  const [value, setValue] = React.useState('interviews');
  return (
    <RadioGroup value={value} onValueChange={setValue}>
      <ChatChoices {...args}>
        <ChatOption kind="radio" value="interviews" title="In-depth interviews" description="One participant at a time, 30 to 60 minutes" />
        <ChatOption kind="radio" value="concept" title="Concept test" description="React to an idea, an ad or a package" />
        <ChatOption kind="radio" value="usability" title="Usability test" description="Watch participants use a site or app" />
      </ChatChoices>
    </RadioGroup>
  );
}

/** One answer: radio options inside a `RadioGroup`. */
export const SingleChoiceRadio: Story = {
  render: (args) => <SingleChoice {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByLabelText('Usability test'));
    await expect(canvas.getByRole('radio', { name: 'Usability test' })).toBeChecked();
  },
};

const onSubmitAll = fn();

/** Several answers: `ChatCheckboxOptions`, always ending with "All of the above". Checking it checks every option, then submits after 2 seconds. */
export const MultipleChoiceCheckbox: Story = {
  args: { title: 'Which research methods would you like to use?' },
  render: (args) => (
    <ChatChoices {...args}>
      <ChatCheckboxOptions
        aria-label="Research methods"
        defaultValue={['interviews']}
        onSubmit={onSubmitAll}
        options={[
          { value: 'interviews', title: 'In-depth interviews' },
          { value: 'concept', title: 'Concept test', description: 'React to an idea, an ad or a package' },
          { value: 'usability', title: 'Usability test' },
        ]}
      />
    </ChatChoices>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const box = canvas.getByRole('checkbox', { name: 'Concept test' });
    await userEvent.click(box);
    await expect(box).toBeChecked();
    await userEvent.click(canvas.getByRole('checkbox', { name: 'All of the above' }));
    await expect(canvas.getByRole('checkbox', { name: 'Usability test' })).toBeChecked();
    await waitFor(() => expect(onSubmitAll).toHaveBeenCalledWith(['interviews', 'concept', 'usability']), { timeout: 3000 });
  },
};
