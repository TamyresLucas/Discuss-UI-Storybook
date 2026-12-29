import type { Meta, StoryObj } from '@storybook/react-vite';
import * as React from 'react';

import { Tag } from '../Tags & Badges/Tag';
import { AskAiToggle } from '../Conversation & AI Chat/AskAiToggle';
import { OpenEndAnswer } from './OpenEndAnswer';
import { QuestionEditorCard } from './QuestionEditorCard';
import { QuestionOption } from './QuestionOption';
import { RankList, type RankItemData } from './RankList';
import { RatingScale } from './RatingScale';
import { RadioGroup } from '../Forms & Data Entry/RadioGroup';

const title = 'Which of the following best describes your primary role?';

function Editable(props: Partial<React.ComponentProps<typeof QuestionEditorCard>>) {
  const [text, setText] = React.useState(props.title ?? title);
  return <QuestionEditorCard number={1} {...props} title={text} onTitleChange={setText} />;
}

const choices = ['Choice 1', 'Choice 2', 'Choice 3', 'Choice 4'];

const meta = {
  title: 'Patterns/Question Types/Question Editor Card',
  component: QuestionEditorCard,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'The authoring card for each question type. Idle is a flat card; hover (or focus) lifts it and reveals the header actions; `active` adds the accent border and a footer with the choice count, add and paste buttons. Source: Custom. Figma: Question editor.',
      },
    },
  },
  tags: ['autodocs', 'status:stable', 'source-custom'],
  args: { number: 1, title },
} satisfies Meta<typeof QuestionEditorCard>;

export default meta;
type Story = StoryObj<typeof meta>;

const singleChoice = (
  <RadioGroup aria-label="Choices" className="gap-4">
    {choices.map((c) => (
      <QuestionOption key={c} value={c} label={c} />
    ))}
  </RadioGroup>
);

export const SelectOne: Story = {
  render: () => <Editable>{singleChoice}</Editable>,
};

export const SelectOneActive: Story = {
  render: () => (
    <Editable active countLabel="4/20 choices" onAdd={() => {}} onPaste={() => {}}>
      {singleChoice}
    </Editable>
  ),
};

export const SelectMultiple: Story = {
  render: () => (
    <Editable active countLabel="4/20 choices" onAdd={() => {}} onPaste={() => {}}>
      <div className="flex flex-col gap-4">
        {choices.map((c) => (
          <QuestionOption key={c} kind="checkbox" label="Checkbox option" />
        ))}
      </div>
    </Editable>
  ),
};

function RankingExample() {
  const [items, setItems] = React.useState<RankItemData[]>(
    ['Product Quality', 'Customer Service', 'Price', 'Brand Reputation'].map((label) => ({ id: label, label })),
  );
  return (
    <Editable active countLabel="4/15 choices" onAdd={() => {}} onPaste={() => {}}>
      <RankList items={items} onItemsChange={setItems} />
    </Editable>
  );
}
export const Ranking: Story = { render: () => <RankingExample /> };

export const Rate: Story = {
  render: () => (
    <Editable active>
      <RatingScale max={5} defaultValue={4} lowLabel="Not likely" highLabel="Very likely" />
    </Editable>
  ),
};

export const OpenEnd: Story = {
  // Known accessibility issue (label-title-only): fails the a11y check; listed in ACCESSIBILITY_GUIDELINES.md › Known issues. Remove this line when fixed.
  parameters: { a11y: { test: 'todo' } },
  render: () => (
    <Editable
      active
      note={
        <div className="flex flex-col items-start gap-1">
          <Tag>Inferred</Tag>
          <span>Assumes the respondent has purchased from Dana more than once.</span>
        </div>
      }
    >
      <OpenEndAnswer className="max-w-150" />
    </Editable>
  ),
};

export const WithError: Story = {
  render: () => <Editable error="Not available in Self-Paced" />,
};

/** A toggle among the header actions that is on (here Ask AI) keeps the actions showing when the card is not hovered, so its state stays visible. */
export const WithPressedAction: Story = {
  render: () => <Editable actions={<AskAiToggle type="action" defaultPressed />} />,
};

export const WithMeta: Story = {
  render: () => <Editable meta={<span className="text-ui-caption text-secondary-muted-foreground">5 min</span>} />,
};

export const LongTitle: Story = {
  args: {
    number: 1,
    title: 'Thinking about everything you have ever received from us, including the boxes, the recipe cards, the packaging, the delivery windows, the app, the emails and the support team, walk me through what you remember about each of them and how it made you feel.',
    titleRecommendedMax: 200,
    titleRecommendedNote: 'Avoid anything longer than 200 characters: it causes cognitive fatigue, so respondents speed through or abandon the survey.',
  },
};

/** In a narrow card the tags and the actions wrap onto more lines instead of running off it. */
export const Narrow: Story = {
  render: () => (
    <div className="w-70">
      <Editable hovered meta={<Tag>Select multiple</Tag>} onDuplicate={() => {}} onDelete={() => {}} onPreview={() => {}} actions={<AskAiToggle type="action" aria-label="Edit with AI" />} />
    </div>
  ),
};
