import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import { VariantGrid } from '../shared/VariantGrid';
import { Checkbox, CheckboxField } from './Checkbox';

const meta = {
  title: 'Components/Forms/Checkbox',
  component: Checkbox,
  subcomponents: { CheckboxField },
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Checkbox, plus `CheckboxField` for the label + description layout. Supports the indeterminate state. Source: shadcn. Figma: Checkbox (21).',
      },
    },
  },
  tags: ['autodocs', 'status:stable', 'source-shadcn'],
  args: { 'aria-label': 'Accept terms', onCheckedChange: fn() },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const checkbox = canvas.getByRole('checkbox', { name: 'Accept terms' });
    await expect(checkbox).not.toBeChecked();
    await userEvent.click(checkbox);
    await expect(checkbox).toBeChecked();
    await expect(args.onCheckedChange).toHaveBeenCalledWith(true);
  },
};
export const States: Story = {
  render: (args) => (
    <VariantGrid
      args={args}
      variants={[
        { name: 'Checked', args: { defaultChecked: true } },
        { name: 'Disabled', args: { disabled: true } },
        { name: 'Indeterminate', args: { checked: 'indeterminate' } },
        { name: 'Disabled checked', args: { disabled: true, defaultChecked: true } },
        { name: 'Disabled indeterminate', args: { disabled: true, checked: 'indeterminate' } },
      ]}
      render={(a) => <Checkbox {...a} />}
    />
  ),
};
export const WithLabel: Story = {
  render: () => <CheckboxField label="Accept terms and conditions" />,
};
/** A label too long for its width wraps, and the box stays centred on its first line, at the default size and at body size (`labelClassName`). */
export const WithWrappingLabel: Story = {
  render: () => (
    <div className="flex w-48 flex-col gap-4">
      <CheckboxField label="I agree to the Discuss terms and conditions" />
      <CheckboxField label="I agree to the Discuss terms and conditions" labelClassName="text-body-base" />
    </div>
  ),
};
export const WithDescription: Story = {
  render: () => (
    <CheckboxField label="Accept terms and conditions" description="You agree to our Terms of Service and Privacy Policy." />
  ),
};
export const IndeterminateWithDescription: Story = {
  render: () => <CheckboxField checked="indeterminate" label="Select all" description="Some items are selected." />,
};
export const DisabledWithDescription: Story = {
  // Known accessibility issue (color-contrast): fails the a11y check; listed in ACCESSIBILITY_GUIDELINES.md › Known issues. Remove this line when fixed.
  parameters: { a11y: { test: 'todo' } },
  render: () => (
    <CheckboxField disabled defaultChecked label="Accept terms and conditions" description="You agree to our Terms of Service and Privacy Policy." />
  ),
};
