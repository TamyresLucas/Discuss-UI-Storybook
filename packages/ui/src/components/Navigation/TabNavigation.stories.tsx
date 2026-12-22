import { ChatsCircle, Code } from '@phosphor-icons/react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { TabItem } from './TabItem';
import { TabNavigation, Tabs, TabsContent } from './TabNavigation';

const meta = {
  title: 'Components/Navigation/Tab Navigation',
  component: TabNavigation,
  subcomponents: { Tabs, TabItem, TabsContent },
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Container for a set of tabs, built on Radix Tabs. `filter` is the pill-shaped table filter; `toggle` is the icon-only mode switch. Source: shadcn. Figma: Tab Navigation (07).',
      },
    },
  },
  tags: ['autodocs', 'status:stable', 'source-shadcn'],
  argTypes: { variant: { control: 'inline-radio', options: ['filter', 'toggle'] } },
} satisfies Meta<typeof TabNavigation>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Click a tab: the selected background slides to it (the same in the toggle). It is a single element measured from the selected tab; with reduced motion it jumps. A click shows only the selected state; the focus ring appears with the keyboard (Tab, then the arrow keys). */
export const TableFilter: Story = {
  // Known accessibility issue (aria-valid-attr-value): fails the a11y check; listed in ACCESSIBILITY_GUIDELINES.md › Known issues. Remove this line when fixed.
  parameters: { a11y: { test: 'todo' } },
  args: { variant: 'filter', 'aria-label': 'Table filter' },
  render: (args) => (
    <Tabs defaultValue="1">
      <TabNavigation {...args}>
        <TabItem value="1">Tab</TabItem>
        <TabItem value="2">Tab</TabItem>
        <TabItem value="3">Tab</TabItem>
        <TabItem value="4">Tab</TabItem>
      </TabNavigation>
    </Tabs>
  ),
};

/** Icon-only tabs: each names itself in a tooltip on hover (`tooltip`). On hover an unselected icon goes from the lighter grey to the regular text colour. A selected tab shows its icon filled (`selectedIcon`) where the icon has a filled version; Code has none, so it stays the same. */
export const ModeToggle: Story = {
  // Known accessibility issue (aria-valid-attr-value): fails the a11y check; listed in ACCESSIBILITY_GUIDELINES.md › Known issues. Remove this line when fixed.
  parameters: { a11y: { test: 'todo' } },
  args: { variant: 'toggle', 'aria-label': 'Mode' },
  render: (args) => (
    <Tabs defaultValue="code">
      <TabNavigation {...args}>
        <TabItem value="code" aria-label="Code" tooltip="Code" icon={<Code size={16} aria-hidden />} />
        <TabItem
          value="chat"
          aria-label="Chat"
          tooltip="Chat"
          icon={<ChatsCircle size={16} aria-hidden />}
          selectedIcon={<ChatsCircle size={16} weight="fill" aria-hidden />}
        />
      </TabNavigation>
    </Tabs>
  ),
};

/** The page-level tab bar: the tab fills the bar's height and the active one gets an accent underline. */
export const Underline: Story = {
  // Known accessibility issue (aria-valid-attr-value): fails the a11y check; listed in ACCESSIBILITY_GUIDELINES.md › Known issues. Remove this line when fixed.
  parameters: { a11y: { test: 'todo' } },
  render: () => (
    <Tabs defaultValue="design">
      <TabNavigation variant="underline" aria-label="Sections" className="h-16 border-b border-border">
        <TabItem value="design">Design</TabItem>
        <TabItem value="launch">Launch</TabItem>
      </TabNavigation>
    </Tabs>
  ),
};

/** A `TabItem` on its own: selected, unselected and disabled in one tab list (the shape follows the parent's variant). Figma: Tab Item (08). */
export const ItemStates: Story = {
  // Known accessibility issue (aria-valid-attr-value): fails the a11y check; listed in ACCESSIBILITY_GUIDELINES.md › Known issues. Remove this line when fixed.
  parameters: { a11y: { test: 'todo' } },
  render: () => (
    <Tabs defaultValue="tab">
      <TabNavigation aria-label="Example">
        <TabItem value="tab">Selected</TabItem>
        <TabItem value="other">Unselected</TabItem>
        <TabItem value="off" disabled>
          Disabled
        </TabItem>
      </TabNavigation>
    </Tabs>
  ),
};
