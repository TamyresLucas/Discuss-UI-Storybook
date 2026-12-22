import { Plus } from '@phosphor-icons/react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import { VariantGrid } from '../shared/VariantGrid';
import { Button } from './Button';

const meta = {
  title: 'Components/Actions/Button',
  component: Button,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'The system button. **Primary** (`default`) is the filled call to action (New activity, Join Meeting); `subtle`, `outline` and `ghost` are the secondary types (Upload, Filter); `destructive` and `link` complete the set. A `link` has no box of its own at any size (no height or padding), so it sits inline in a sentence. Sizes: `md` (40px), `sm` (32px, the compact reaction buttons: thumbs up/down, copy), `lg`, and the square icon-only `icon` (40px; a circle for primary) and `icon-sm` (32px). Icon-only destructive tints the icon with no fill; add `filled` to keep the red fill for an action that must read as the strongest on screen, such as ending a call (a circle at 40px). An icon-only button always needs an `aria-label`. **Cancel is always `ghost`**: any button that dismisses without acting (Cancel, Not now, Keep editing) uses the ghost variant, beside the action it declines, which is `default`, or `destructive` for a deletion. Source: shadcn. Figma: Buttons (13), Button (Small/Reaction) (16).',
      },
    },
  },
  tags: ['autodocs', 'status:stable', 'source-shadcn'],
  argTypes: {
    variant: { control: 'select', options: ['default', 'subtle', 'outline', 'ghost', 'destructive', 'link'] },
    size: { control: 'select', options: ['md', 'sm', 'lg', 'icon', 'icon-sm'] },
    disabled: { control: 'boolean' },
  },
  args: { variant: 'default', children: 'New activity', onClick: fn() },
  render: ({ children, ...args }) => {
    const iconOnly = args.size === 'icon' || args.size === 'icon-sm';
    return (
      <Button {...args} aria-label={iconOnly ? (args['aria-label'] ?? String(children)) : args['aria-label']}>
        {args.variant !== 'link' && <Plus size={16} aria-hidden />}
        {iconOnly ? null : children}
      </Button>
    );
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: 'New activity' });
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Variants: Story = {
  args: { children: 'Label' },
  render: (args, context) => (
    <VariantGrid
      args={args}
      variants={[
        { name: 'Primary', args: { variant: 'default' } },
        { name: 'Subtle', args: { variant: 'subtle' } },
        { name: 'Outline', args: { variant: 'outline' } },
        { name: 'Ghost', args: { variant: 'ghost' } },
        { name: 'Destructive', args: { variant: 'destructive' } },
        { name: 'Link', args: { variant: 'link' } },
      ]}
      render={(a) => meta.render(a, context)}
    />
  ),
};

/** `sm` is the compact reaction size; `icon` / `icon-sm` are icon-only (the label becomes the `aria-label`). */
export const Sizes: Story = {
  args: { variant: 'outline', children: 'Add' },
  render: (args, context) => (
    <VariantGrid
      args={args}
      variants={[
        { name: 'md', args: { size: 'md' } },
        { name: 'sm (reaction)', args: { size: 'sm' } },
        { name: 'lg', args: { size: 'lg' } },
        { name: 'icon', args: { size: 'icon' } },
        { name: 'icon-sm', args: { size: 'icon-sm' } },
        { name: 'icon (primary)', args: { size: 'icon', variant: 'default' } },
        { name: 'icon-sm (ghost)', args: { size: 'icon-sm', variant: 'ghost' } },
        { name: 'icon (destructive)', args: { size: 'icon', variant: 'destructive' } },
        { name: 'icon (destructive, filled)', args: { size: 'icon', variant: 'destructive', filled: true } },
        { name: 'icon-sm (destructive, filled)', args: { size: 'icon-sm', variant: 'destructive', filled: true } },
      ]}
      render={(a) => meta.render(a, context)}
    />
  ),
};

/**
 * Icon-only buttons (`icon` 40px, `icon-sm` 32px) are under the 44px minimum touch target. On a touch screen
 * (`pointer: coarse`) each gets an invisible 44px square, centred on it, that also takes the tap; the button looks the
 * same and a mouse sees no change. The dashed outlines here draw that 44px area (open the story with touch emulation
 * in the browser's device toolbar to see it take effect). Keep at least 4px between icon buttons so the areas don't overlap.
 */
export const TouchTarget: Story = {
  args: { variant: 'outline', children: 'Add' },
  render: (args, context) => (
    <div className="flex items-center gap-6">
      {(['icon', 'icon-sm'] as const).map((size) => (
        <div key={size} className="flex flex-col items-center gap-2">
          <div className="flex size-11 items-center justify-center rounded-sm border border-dashed border-border">
            {meta.render({ ...args, size }, context)}
          </div>
          <span className="text-ui-caption text-secondary-muted-foreground">{size}</span>
        </div>
      ))}
    </div>
  ),
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ args, canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: 'New activity' });
    await expect(button).toBeDisabled();
    // A disabled button has `pointer-events: none`; skip user-event's check so the click is attempted and ignored.
    await userEvent.click(button, { pointerEventsCheck: 0 });
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const DisabledStates: Story = {
  args: { disabled: true, children: 'Label' },
  render: (args, context) => (
    <VariantGrid
      args={args}
      variants={[
        { name: 'Primary', args: { variant: 'default' } },
        { name: 'Outline', args: { variant: 'outline' } },
        { name: 'Ghost', args: { variant: 'ghost' } },
        { name: 'Icon (primary)', args: { variant: 'default', size: 'icon' } },
        { name: 'Icon (outline)', args: { variant: 'outline', size: 'icon' } },
      ]}
      render={(a) => meta.render(a, context)}
    />
  ),
};

/** A link has no box: it lines up with the text around it, inside a sentence or on its own line. */
export const LinkInText: Story = {
  args: { variant: 'link', size: 'sm', children: 'View supported formats.' },
  render: (args) => (
    <p className="text-body-small text-surface-foreground">
      10 GB max per file. <Button {...args} />
    </p>
  ),
};
