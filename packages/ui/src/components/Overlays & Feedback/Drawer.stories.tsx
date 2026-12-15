import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';

import { Button } from '../Buttons & Actions/Button';
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from './Drawer';

const meta = {
  title: 'Components/Overlays & Feedback/Drawer',
  component: Drawer,
  subcomponents: { DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription, DrawerBody, DrawerFooter, DrawerTrigger, DrawerClose },
  parameters: {
    layout: 'centered',
    viewport: { defaultViewport: 'mobile1' },
    docs: {
      description: {
        component:
          'Also called: Bottom sheet. A panel that slides up from the bottom of the screen, for phones: a list of choices, a short form, actions. On vaul (which wraps Radix Dialog): focus is trapped, Escape or a tap on the scrim closes it, and it can be swiped down. Same scrim as Dialog. Source: shadcn.',
      },
    },
  },
  tags: ['autodocs', 'status:stable', 'source-shadcn'],
} satisfies Meta<typeof Drawer>;

export default meta;
type Story = StoryObj<typeof meta>;

const PLANS = ['Weekly', 'Every two weeks', 'Monthly'];

function ChoicesExample() {
  const [plan, setPlan] = useState<string>();
  return (
      <Drawer>
        <DrawerTrigger asChild>
          <Button variant="outline">{plan ?? 'Choose a plan'}</Button>
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>How often should we deliver?</DrawerTitle>
            <DrawerDescription>You can change it later.</DrawerDescription>
          </DrawerHeader>
          <DrawerBody>
            {PLANS.map((p) => (
              <DrawerClose key={p} asChild>
                <Button variant={p === plan ? 'default' : 'outline'} onClick={() => setPlan(p)}>
                  {p}
                </Button>
              </DrawerClose>
            ))}
          </DrawerBody>
          <DrawerFooter>
            <DrawerClose asChild>
              <Button variant="ghost">Cancel</Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
  );
}

export const Choices: Story = {
  render: () => <ChoicesExample />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Choose a plan' }));
    const body = within(canvasElement.ownerDocument.body);
    await expect(await body.findByRole('dialog', { name: 'How often should we deliver?' })).toBeInTheDocument();
  },
};

export const LongContent: Story = {
  render: () => (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">Open a long list</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Pick your cities</DrawerTitle>
          <DrawerDescription>The list scrolls; the header and footer stay.</DrawerDescription>
        </DrawerHeader>
        <DrawerBody>
          {Array.from({ length: 30 }, (_, i) => (
            <Button key={i} variant="outline">
              City {i + 1}
            </Button>
          ))}
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button>Done</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
};
