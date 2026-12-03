import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';

import { VariantGrid } from '../shared/VariantGrid';
import { Input } from './Input';

const meta = {
  title: 'Components/Forms/Input',
  component: Input,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Also called: Text Input. Standard single-line input field. Pass `label`, `description` and `message` to render the full field with helper text and success / error states. Source: shadcn. Figma: Text Input (19).',
      },
    },
  },
  tags: ['autodocs', 'status:review', 'source-shadcn'],
  argTypes: {
    status: { control: 'inline-radio', options: ['default', 'success', 'error'] },
    disabled: { control: 'boolean' },
  },
  args: { placeholder: 'you@example.com', 'aria-label': 'Email' },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', { name: 'Email' });
    await userEvent.type(input, 'hello@discuss.io');
    await expect(input).toHaveValue('hello@discuss.io');
  },
};
const field = { label: 'Email', description: 'Enter your email address', 'aria-label': undefined, placeholder: 'Email address' };
export const States: Story = {
  render: (args) => (
    <VariantGrid
      direction="column"
      args={args}
      variants={[
        { name: 'Disabled', args: { disabled: true } },
        { name: 'With label', args: field },
        { name: 'Filled', args: { ...field, defaultValue: 'pietro@email.com' } },
        { name: 'Success', args: { ...field, defaultValue: 'pietro@email.com', status: 'success', message: 'Enter your email address' } },
        { name: 'Error', args: { ...field, defaultValue: 'pietro@email', status: 'error', message: 'Enter your email address' } },
      ]}
      render={(a) => (
        <div className="self-stretch">
          <Input {...a} />
        </div>
      )}
    />
  ),
};
