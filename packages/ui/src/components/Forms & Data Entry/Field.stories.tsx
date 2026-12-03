import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';

import { Field } from './Field';
import { Input } from './Input';
import { NumberInput } from './NumberInput';

const meta = {
  title: 'Forms & Data Entry/Field',
  component: Field,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Label + control + helper or status message, wired with `htmlFor`, `aria-describedby` and `aria-invalid`. `children` is a function that gets those props to spread on the control, so any control works (Select, NumberInput, a custom one). `Input` and `Textarea` take `label` / `description` / `message` directly and render a Field for you. Source: Custom.',
      },
    },
  },
  tags: ['autodocs', 'status:review', 'source-custom'],
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    status: { control: 'radio', options: ['default', 'success', 'error'] },
  },
  args: {
    label: 'Activity name',
    description: 'Participants see this name.',
    children: (control) => <Input {...control} defaultValue="Meal kit retention" />,
  },
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox', { name: 'Activity name' });
    await expect(input).toHaveAccessibleDescription('Participants see this name.');
  },
};

export const Success: Story = { args: { status: 'success', message: 'Name is available.' } };

/** The message replaces the description, and the control is marked invalid. */
export const Error: Story = {
  args: { status: 'error', message: 'Enter a name.', children: (control) => <Input {...control} status="error" /> },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('textbox', { name: 'Activity name' })).toHaveAttribute('aria-invalid', 'true');
  },
};

/** Any control: here a `NumberInput`. */
export const WithNumberInput: Story = {
  args: {
    label: 'Length (minutes)',
    description: undefined,
    children: (control) => <NumberInput {...control} defaultValue={30} min={5} max={90} />,
  },
};
