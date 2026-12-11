import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { VariantGrid } from '../shared/VariantGrid';
import { InlineEdit } from './InlineEdit';

const meta = {
  title: 'Components/Forms/Inline Edit',
  component: InlineEdit,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Text that turns into a field on click. Enter or blur saves, Escape cancels. A short single-line label hugs its text and shows a pencil on hover. `multiline` (longer text) swaps in a textarea (Cmd/Ctrl+Enter saves), hides the pencil, fills the width and uses the body text style (16px, 28px line height). `variant="question"` is for question text: full width, no pencil, square corners, and a bottom border that uses the input border colour on hover and turns accent while `selected`; Enter saves and Shift+Enter adds a line break. There is no shadcn or Figma original, so this is built from the Input tokens. Source: Custom.',
      },
    },
  },
  tags: ['autodocs', 'status:stable', 'source-custom'],
  args: { 'aria-label': 'Activity name', defaultValue: 'Meal kit retention study', onValueChange: fn() },
} satisfies Meta<typeof InlineEdit>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button'));
    const field = canvas.getByRole('textbox', { name: 'Activity name' });
    await userEvent.clear(field);
    await userEvent.type(field, 'Renamed{enter}');
    await expect(args.onValueChange).toHaveBeenCalledWith('Renamed');
    await expect(canvas.getByRole('button')).toHaveTextContent('Renamed');
  },
};
/** Empty, heading-sized and disabled fields side by side. */
export const States: Story = {
  render: (args) => (
    <VariantGrid
      direction="column"
      args={args}
      variants={[
        { name: 'Empty', args: { defaultValue: '', placeholder: 'Add a title' } },
        { name: 'Heading', args: { textClassName: 'text-heading-h4', 'aria-label': 'Section title', defaultValue: 'Target Audience' } },
        { name: 'Disabled', args: { disabled: true } },
      ]}
      render={(a) => <InlineEdit {...a} />}
    />
  ),
};
/** Longer text: no pencil, and the text fills the full width of the box. */
/** Longer text wraps in the body style: 16px with a 28px line height, while showing and while editing. */
export const Multiline: Story = {
  args: {
    multiline: true,
    'aria-label': 'Research goal',
    defaultValue: 'Understand why subscribers stay subscribed rather than switching to a competitor, and which factors (price, recipe variety, ingredient quality, convenience) matter most to that decision.',
    className: 'w-96',
  },
};
const questionText = 'Which of the following best describes your primary role?';
const questionArgs = {
  variant: 'question',
  multiline: true,
  'aria-label': 'Question title',
  defaultValue: questionText,
  textClassName: 'text-heading-h4',
  className: 'w-120',
} satisfies Story['args'];
/** `labelledLines`: text written as labelled lines reads as bullets with bold labels; marks keep their card, and clicking elsewhere edits the plain lines. */
export const LabelledLines: Story = {
  // Same known nested-interactive issue as WarningMark (a mark is clickable inside the read button).
  parameters: { a11y: { test: 'todo' } },
  args: {
    multiline: true,
    labelledLines: true,
    'aria-label': 'Background notes',
    defaultValue: 'Goal: Learn waht keeps subscribers and what makes them leave.\nListen for: Price, recipe variety and delivery, as possible probes, not a checklist.\nTone: Warm and neutral; people can skip a detail.',
    marks: [{ start: 12, end: 16, suggestions: ['what'] }],
    onMarkApply: fn(),
    onMarkDismiss: fn(),
    className: 'w-96',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvasElement.querySelectorAll('[data-labelled-line]')).toHaveLength(3);
    await userEvent.click(canvas.getByRole('button', { name: /Background notes/ }));
    await expect(canvas.getByRole('textbox')).toBeInTheDocument();
  },
};
/** Question text: square corners and a bottom border on hover; the border stays while the question is selected. */
export const Question: Story = {
  args: questionArgs,
  render: (args) => (
    <VariantGrid
      direction="column"
      args={args}
      variants={[
        { name: 'Default', args: {} },
        { name: 'Selected', args: { selected: true } },
        { name: 'Empty', args: { defaultValue: '', placeholder: 'Click to write the question text' } },
      ]}
      render={(a) => <InlineEdit {...a} />}
    />
  ),
};
/** A recommendation about specific words (wording that could be clearer): a warning underline, and a card that says why above Dismiss and Apply. A typo mark keeps the destructive underline and a card without a message. */
export const WarningMark: Story = {
  // Known accessibility issue (nested-interactive): fails the a11y check; listed in ACCESSIBILITY_GUIDELINES.md › Known issues. Remove this line when fixed.
  parameters: { a11y: { test: 'todo' } },
  args: {
    ...questionArgs,
    defaultValue: 'Overall, how satisfied are you with our product/service?',
    marks: [{ start: 36, end: 55, tone: 'warning', message: 'Asks about two things at once, so answers can’t be told apart. Name the one you mean.', suggestions: ['our subscription box'] }],
    onMarkApply: fn(),
    onMarkDismiss: fn(),
  },
};
/** `editing` opens the field from outside, as when a question card is selected: the text is ready to edit without a second click. */
export const OpenedByParent: Story = {
  args: { ...questionArgs, selected: true, editing: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('textbox')).toHaveFocus();
  },
};
/** A longer text with a length range: leaving it too short (or empty) is refused with a message instead of saved. The allowed length and the live count show only while the text is too short or too long. */
export const Validated: Story = {
  args: {
    multiline: true,
    minLength: 20,
    maxLength: 120,
    showLimits: true,
    submitOnEnter: true,
    'aria-label': 'Research goal',
    defaultValue: 'Understand why subscribers stay with the service.',
  },
};
function ControlledExample(args: React.ComponentProps<typeof InlineEdit>) {
  const [value, setValue] = React.useState('Controlled value');
  return (
    <div className="flex flex-col gap-2">
      <InlineEdit {...args} value={value} onValueChange={setValue} />
      <p className="text-ui-caption text-secondary-muted-foreground">Saved: {value}</p>
    </div>
  );
}

export const Controlled: Story = {
  render: (args) => <ControlledExample {...args} />,
};

function ChangedWhileOpenExample(args: React.ComponentProps<typeof InlineEdit>) {
  const [value, setValue] = React.useState('The value when the field was opened');
  return (
    <div className="flex flex-col gap-2">
      <InlineEdit {...args} value={value} onValueChange={setValue} />
      <button type="button" className="self-start text-ui-caption text-primary underline" onClick={() => setValue('A value set from outside the field')}>
        Change the value from outside
      </button>
      <p className="text-ui-caption text-secondary-muted-foreground">Saved: {value}</p>
    </div>
  );
}

/**
 * The value changes from outside while the field is open (another editor, an assistant): an untouched field shows the new value and leaving it keeps it; text the person typed is
 * kept and saved when they leave. The play function opens the field and changes the value from outside.
 */
export const ChangedWhileOpen: Story = {
  render: (args) => <ChangedWhileOpenExample {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: /value when the field was opened/ }));
    // A plain .click() keeps focus in the field (userEvent.click would leave it and save). The open field takes the new value in an effect, a render
    // later, so wait for it rather than asserting at once (that raced, and failed in CI).
    canvas.getByRole('button', { name: 'Change the value from outside' }).click();
    await waitFor(() => expect(canvas.getByRole('textbox')).toHaveValue('A value set from outside the field'));
  },
};
