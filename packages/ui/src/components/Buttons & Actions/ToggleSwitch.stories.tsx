import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import { VariantGrid } from '../shared/VariantGrid';
import { Switch } from './Switch';

const meta = {
  title: 'Components/Actions/Switch',
  component: Switch,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Also called: Toggle (Switch). On/off toggle with label (Translate, Autotranslate). 44×24 track. Off, the track is `input`, so it keeps 3:1 against the surface in light and dark. Source: shadcn. Figma: Toggle / Switch (17).',
      },
    },
  },
  tags: ['autodocs', 'status:stable', 'source-shadcn'],
  args: { 'aria-label': 'Autotranslate', onCheckedChange: fn() },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const toggle = canvas.getByRole('switch', { name: 'Autotranslate' });
    await expect(toggle).not.toBeChecked();
    await userEvent.click(toggle);
    await expect(toggle).toBeChecked();
    await expect(args.onCheckedChange).toHaveBeenCalledWith(true);
  },
};
export const States: Story = {
  render: (args) => (
    <VariantGrid
      args={args}
      variants={[
        { name: 'Unchecked', args: {} },
        { name: 'Checked', args: { defaultChecked: true } },
        { name: 'Disabled', args: { disabled: true } },
        { name: 'Checked disabled', args: { defaultChecked: true, disabled: true } },
      ]}
      render={(a) => <Switch {...a} />}
    />
  ),
};
