import type { Meta, StoryObj } from '@storybook/react-vite';
import * as React from 'react';
import { expect, userEvent, within } from 'storybook/test';

import { RadioGroup } from '../Forms & Data Entry/RadioGroup';
import { QuestionOption, QuestionOptionEditor, QuestionOtherOption } from './QuestionOption';

const roles = ['Product Designer / UI UX', 'Software Engineer', 'Product Manager', 'Other / General'];

const meta = {
  title: 'Patterns/Question Types/Question Option',
  component: QuestionOption,
  subcomponents: { QuestionOtherOption, QuestionOptionEditor },
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Answer choices for single and multiple choice questions: a full-width card with a radio or checkbox. Selected gets the accent border, hover fills `accent-soft` with a shadow. Also covers the free-text "Other" option and the editor row. Source: Custom. Figma: Question input.',
      },
    },
  },
  tags: ['autodocs', 'status:stable', 'source-custom'],
  decorators: [(Story) => <div className="w-88.5"><Story /></div>],
  args: { label: 'Radio option', value: 'a' },
} satisfies Meta<typeof QuestionOption>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SingleChoice: Story = {
  render: () => (
    <RadioGroup aria-label="Primary role" defaultValue={roles[0]} className="gap-4">
      {roles.map((role) => (
        <QuestionOption key={role} value={role} label={role} />
      ))}
    </RadioGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('radio', { name: 'Software Engineer' }));
    await expect(canvas.getByRole('radio', { name: 'Software Engineer' })).toBeChecked();
  },
};

export const MultipleChoice: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      {roles.map((role, index) => (
        <QuestionOption key={role} kind="checkbox" label={role} defaultChecked={index === 0} />
      ))}
    </div>
  ),
};

export const Other: StoryObj<typeof QuestionOtherOption> = {
  render: () => <QuestionOtherOption aria-label="Other answer" />,
};

function Editor() {
  const [labels, setLabels] = React.useState(['Radio option']);
  return (
    <div className="flex flex-col gap-2">
      {labels.map((label, index) => (
        <QuestionOptionEditor
          key={index}
          label={label}
          onLabelChange={(next) => setLabels((l) => l.map((x, i) => (i === index ? next : x)))}
          onRemove={() => setLabels((l) => l.filter((_, i) => i !== index))}
          onAdd={() => setLabels((l) => [...l, 'Radio option'])}
        />
      ))}
    </div>
  );
}

export const EditorRowPlaceholders: StoryObj<typeof QuestionOptionEditor> = {
  render: () => (
    <div className="flex flex-col gap-2">
      <QuestionOptionEditor kind="checkbox" label="" placeholder="Option 1" onRemove={() => {}} onAdd={() => {}} />
      <QuestionOptionEditor kind="checkbox" label="" placeholder="Option 2" onRemove={() => {}} onAdd={() => {}} />
    </div>
  ),
};

function GuardedEditor() {
  const [label, setLabel] = React.useState('Price');
  return <QuestionOptionEditor kind="checkbox" label={label} placeholder="Option 1" placeholderTone="regular" minLength={1} maxLength={100} onLabelChange={setLabel} onRemove={() => {}} onAdd={() => {}} />;
}

export const EditorRowGuardrail: StoryObj<typeof QuestionOptionEditor> = { render: () => <GuardedEditor /> };

export const EditorRowLimits: StoryObj<typeof QuestionOptionEditor> = {
  render: () => (
    <div className="flex flex-col gap-2">
      <QuestionOptionEditor label="At the minimum: can't remove" removeDisabled onRemove={() => {}} onAdd={() => {}} />
      <QuestionOptionEditor label="At the maximum: can't add" addDisabled onRemove={() => {}} onAdd={() => {}} />
    </div>
  ),
};

export const EditorRow: StoryObj<typeof QuestionOptionEditor> = { render: () => <Editor /> };

function RevealRows({ kind }: { kind: 'radio' | 'checkbox' | 'rank' }) {
  const [labels, setLabels] = React.useState(['Recipes', 'Delivery', 'Packaging']);
  return (
    <div className="flex w-150 flex-col gap-2">
      {labels.map((label, index) => (
        <QuestionOptionEditor
          key={index}
          kind={kind}
          rank={index + 1}
          label={label}
          onLabelChange={(next) => setLabels((l) => l.map((x, i) => (i === index ? next : x)))}
          onRemove={() => setLabels((l) => l.filter((_, i) => i !== index))}
          onAdd={() => setLabels((l) => [...l.slice(0, index + 1), 'New option', ...l.slice(index + 1)])}
        />
      ))}
    </div>
  );
}

/** Quiet at rest (radio indicator, no border); hover or focus turns a row into the editor. Same width in every state. */
export const EditorRadioOnHover: StoryObj<typeof QuestionOptionEditor> = { render: () => <RevealRows kind="radio" /> };
export const EditorCheckboxOnHover: StoryObj<typeof QuestionOptionEditor> = { render: () => <RevealRows kind="checkbox" /> };

/** Ranking question: handle and position number at rest; hover or focus turns the row into the editor. */
export const EditorRankOnHover: StoryObj<typeof QuestionOptionEditor> = { render: () => <RevealRows kind="rank" /> };

/** Pass `dragHandleProps` (here a plain button-like span; with dnd-kit spread `attributes` and `listeners`) to make the grip a reorder handle, and `lifted` for the copy that follows the pointer. */
export const DragHandleAndLifted: StoryObj<typeof QuestionOptionEditor> = {
  render: () => (
    <div className="flex w-150 flex-col gap-2">
      <QuestionOptionEditor kind="checkbox" rank={1} label="Resting row with a drag handle" dragHandleProps={{ tabIndex: 0, role: 'button' }} />
      <QuestionOptionEditor kind="checkbox" rank={2} label="Lifted: the row while it is being dragged" dragHandleProps={{ tabIndex: 0, role: 'button' }} lifted />
    </div>
  ),
};

/** `locked`: the label stays editable but the row can't be dragged, removed or added to (e.g. while editing a translation). */
export const Locked: StoryObj<typeof QuestionOptionEditor> = {
  render: () => (
    <div className="flex w-150 flex-col gap-2">
      <QuestionOptionEditor kind="checkbox" label="Recipes" locked />
      <QuestionOptionEditor kind="rank" rank={2} label="Delivery" locked />
    </div>
  ),
};

/** In a narrow card a long label is cut off at the end of the row. `wrap` shows all of it; editing goes back to one line in the same height. */
export const WrappedInANarrowCard: StoryObj<typeof QuestionOptionEditor> = {
  render: () => (
    <div className="flex w-60 flex-col gap-2">
      <QuestionOptionEditor kind="checkbox" wrap label="Flexible skipping or pausing" />
      <QuestionOptionEditor kind="checkbox" wrap label="Easy cancellation" />
      <QuestionOptionEditor kind="checkbox" label="Flexible skipping or pausing (without wrap)" />
    </div>
  ),
};
