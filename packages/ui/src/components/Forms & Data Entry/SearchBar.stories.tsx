import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';

import { Button } from '../Buttons & Actions/Button';
import { SearchBar } from './SearchBar';

const meta = {
  title: 'Components/Forms/Search Bar',
  component: SearchBar,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Search field with a magnifying glass and a clear (×) button once there is text. Source: Custom. Figma: Search Bar (18).',
      },
    },
  },
  tags: ['autodocs', 'status:stable', 'source-custom'],
  args: { placeholder: 'Search...', 'aria-label': 'Search' },
} satisfies Meta<typeof SearchBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('searchbox', { name: 'Search' });
    await userEvent.type(input, 'onboarding');
    await expect(input).toHaveValue('onboarding');
  },
};

export const Filled: Story = {
  args: { defaultValue: 'Design systems' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('searchbox', { name: 'Search' });
    await userEvent.click(canvas.getByRole('button', { name: 'Clear search' }));
    await expect(input).toHaveValue('');
  },
};

/** `size="sm"` is the small button's height (32px) with 14px text. Use it inside table rows and other dense UI. */
export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <SearchBar {...args} aria-label="Search (medium)" />
        <Button variant="outline">Filters</Button>
      </div>
      <div className="flex items-center gap-2">
        <SearchBar {...args} size="sm" aria-label="Search (small)" />
        <Button variant="outline" size="sm">
          Filters
        </Button>
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const small = canvas.getByRole('searchbox', { name: 'Search (small)' }).parentElement!;
    await expect(small.getBoundingClientRect().height).toBe(canvas.getAllByRole('button', { name: 'Filters' })[1]!.getBoundingClientRect().height);
  },
};
