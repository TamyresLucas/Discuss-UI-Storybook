import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';

import { Button } from '../Buttons & Actions/Button';
import { Sheet, SheetBody, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from './Sheet';

const meta = {
  title: 'Components/Overlays & Feedback/Sheet',
  component: Sheet,
  subcomponents: { SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetBody, SheetFooter, SheetTrigger, SheetClose },
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Also called: Side drawer, Side panel. A panel that slides in from the left or right edge, the full height of the screen: navigation, a list to pick from, details or settings beside the page. On Radix Dialog: focus is trapped, Escape or a click on the scrim closes it. Same scrim as Dialog. Source: shadcn.',
      },
    },
  },
  tags: ['autodocs', 'status:review', 'source-shadcn'],
} satisfies Meta<typeof Sheet>;

export default meta;
type Story = StoryObj<typeof meta>;

const items = ['Think about the last week you cooked at home.', 'Which of these meals do you cook?', 'How likely are you to try a meal kit?'];

/** From the left: a list to pick from, here a study's questions. */
export const Left: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open questions</Button>
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>Questions</SheetTitle>
          <SheetDescription>Pick a question to open it.</SheetDescription>
        </SheetHeader>
        <SheetBody>
          {items.map((text, i) => (
            <SheetClose key={text} asChild>
              <Button variant="ghost" className="h-auto justify-start py-2 text-left whitespace-normal">
                {i + 1}. {text}
              </Button>
            </SheetClose>
          ))}
        </SheetBody>
      </SheetContent>
    </Sheet>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Open questions' }));
    const sheet = await within(document.body).findByRole('dialog', { name: 'Questions' });
    await expect(sheet.getBoundingClientRect().left).toBe(0);
    await userEvent.keyboard('{Escape}');
    await expect(within(document.body).queryByRole('dialog')).not.toBeInTheDocument();
  },
};

/** From the right, the default: details or settings, with actions in the footer. */
export const Right: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open settings</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Settings</SheetTitle>
          <SheetDescription>Changes apply to this study only.</SheetDescription>
        </SheetHeader>
        <SheetBody className="p-4">
          <p className="text-body-base text-surface-foreground">Settings go here.</p>
        </SheetBody>
        <SheetFooter>
          <SheetClose asChild>
            <Button variant="ghost">Cancel</Button>
          </SheetClose>
          <Button>Save</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
};
