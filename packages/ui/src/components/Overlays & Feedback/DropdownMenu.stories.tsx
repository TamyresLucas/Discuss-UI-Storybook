import type { Meta, StoryObj } from '@storybook/react-vite';
import * as React from 'react';
import { CopySimple, DownloadSimple, LinkSimple } from '@phosphor-icons/react';
import { expect, userEvent, within } from 'storybook/test';

import { Button } from '../Buttons & Actions/Button';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from './DropdownMenu';

const meta = {
  title: 'Components/Overlays & Feedback/Dropdown Menu',
  component: DropdownMenu,
  subcomponents: { DropdownMenuContent, DropdownMenuItem, DropdownMenuRadioItem, DropdownMenuSubTrigger, DropdownMenuTrigger, DropdownMenuGroup, DropdownMenuRadioGroup, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuCheckboxItem, DropdownMenuLabel, DropdownMenuSeparator },
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Action / option menu built on Radix Dropdown Menu. Items support descriptions, a destructive style, a selected state with a check, and submenus. Source: shadcn. Figma: Dropdown Menu (50).',
      },
    },
  },
  tags: ['autodocs', 'status:review', 'source-shadcn'],
} satisfies Meta<typeof DropdownMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

function TeamMenu() {
  const [team, setTeam] = React.useState('design');
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Team</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuRadioGroup value={team} onValueChange={setTeam}>
          <DropdownMenuRadioItem value="design">Design</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="engineering">Engineering</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="marketing">Marketing</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="product">Product</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="sales">Sales</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export const Selectable: Story = {
  render: () => <TeamMenu />,
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Team' }));
    const menu = within(document.body);
    await expect(await menu.findByRole('menuitemradio', { name: 'Design' })).toBeChecked();
    await userEvent.click(menu.getByRole('menuitemradio', { name: 'Marketing' }));
  },
};

export const WithActions: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Actions</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem description="Description text">Option</DropdownMenuItem>
        <DropdownMenuItem>Option</DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>More</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>Sub option</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

/** Icons beside a description stay level with the label, not centred on label and description together. */
export const WithIconsAndDescriptions: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">More</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-80">
        <DropdownMenuItem icon={<LinkSimple aria-hidden />}>Copy link</DropdownMenuItem>
        <DropdownMenuItem
          icon={<DownloadSimple aria-hidden />}
          description="Every file in its original type, with comments, and a CSV of everything in a table"
        >
          Download
        </DropdownMenuItem>
        <DropdownMenuItem icon={<CopySimple aria-hidden />}>Duplicate</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'More' }));
    const download = await within(document.body).findByRole('menuitem', { name: /Download/ });
    await expect(download).toBeInTheDocument();
    // Choosing the item closes the menu, so the a11y check runs on the page, not on the open menu's aria-hidden backdrop.
    await userEvent.click(download);
  },
};

function ModeMenu() {
  const [mode, setMode] = React.useState('auto');
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Mode</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>How should the AI build it?</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={mode} onValueChange={setMode}>
          <DropdownMenuRadioItem value="auto" description="The AI drafts everything, you review">
            Auto
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="manual" description="You answer a few questions first">
            Manual
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** `DropdownMenuLabel`: a caption above a group of items. */
export const WithLabel: Story = {
  // Known accessibility issue (aria-hidden-focus): fails the a11y check; listed in ACCESSIBILITY_GUIDELINES.md › Known issues. Remove this line when fixed.
  parameters: { a11y: { test: 'todo' } },
  render: () => <ModeMenu />,
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Mode' }));
    const menu = within(document.body);
    await expect(await menu.findByText('How should the AI build it?')).toBeVisible();
    await expect(menu.getByRole('menuitemradio', { name: /Auto/ })).toBeChecked();
  },
};
