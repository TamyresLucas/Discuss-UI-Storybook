import { VideoCamera } from '@phosphor-icons/react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import * as React from 'react';

import { VariantGrid } from '../shared/VariantGrid';
import { StimulusCard } from './StimulusCard';

// A 1x1 PNG so the "with image" story works offline; the thumbnail crops any image to fill.
const sampleImage =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';

const meta = {
  title: 'Patterns/Question Types/Stimulus Card',
  component: StimulusCard,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'The image or video attached to a question, as it appears in the question card: a square thumbnail that grows with the caption (92-240px), the "AI Moderator" label over what the moderator says about it (the caption), and a trash button. Pass `onCaptionChange` to make the caption editable in place; `status="error"` (or a thumbnail that fails to load) shows the broken-image state. Source: Custom. Figma: Stimulus card.',
      },
    },
  },
  tags: ['autodocs', 'status:stable', 'source-custom'],
  argTypes: {
    status: { control: 'radio', options: ['default', 'error'] },
  },
  decorators: [
    (Story) => (
      <div className="w-100">
        <Story />
      </div>
    ),
  ],
  args: { caption: 'Look at this image', onRemove: () => {} },
} satisfies Meta<typeof StimulusCard>;

export default meta;
type Story = StoryObj<typeof meta>;

/** No thumbnail yet: the image icon on a neutral fill. */
export const Default: Story = {};

/** With an image; a video passes its own icon (or a frame as `thumbnail`); `status="error"` (could not load) shows the broken-image icon on the destructive soft fill; without `onRemove` there is no trash button. */
export const States: Story = {
  render: (args) => (
    <VariantGrid
      args={args}
      direction="column"
      variants={[
        { name: 'With image', args: { thumbnail: sampleImage, thumbnailAlt: 'Meal kit box' } },
        { name: 'Video', args: { icon: <VideoCamera size={24} aria-hidden />, caption: 'Watch this video' } },
        { name: 'Error', args: { status: 'error' } },
        { name: 'Read-only', args: { onRemove: undefined } },
      ]}
      render={(a) => (
        <div className="w-full">
          <StimulusCard {...a} />
        </div>
      )}
    />
  ),
};

function Editable() {
  const [caption, setCaption] = React.useState('Look at this image');
  return <StimulusCard caption={caption} onCaptionChange={setCaption} maxLength={2000} onRemove={() => {}} />;
}

/** `onCaptionChange` turns the caption into an inline editor: click it, type, Enter saves. `maxLength` adds the limit; the "n/2000 characters" counter shows only when the caption is over it (turn it off with `showCounter={false}`). */
export const EditableCaption: Story = { render: () => <Editable /> };

/** Under 400px the thumbnail goes on top, whole, with the text and the remove button under it. */
export const Narrow: Story = {
  render: (args) => (
    <div className="w-65">
      <StimulusCard {...args} />
    </div>
  ),
};
