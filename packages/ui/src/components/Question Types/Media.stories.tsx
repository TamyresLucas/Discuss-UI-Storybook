import type { Meta, StoryObj } from '@storybook/react-vite';
import * as React from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { ImagePreview, ImageThumbnails, MediaInfo, VIDEO_CONTROLS_IDLE_MS, VideoPlayer, VolumeControl } from './Media';

const meta = {
  title: 'Patterns/Question Types/Media',
  component: VideoPlayer,
  subcomponents: { ImagePreview, ImageThumbnails, MediaInfo, VolumeControl },
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Previews for video and photo answers: `VideoPlayer` (play, seek, time, volume, full screen), `ImagePreview` and selectable `ImageThumbnails`. Source: Custom. Figma: File upload.',
      },
    },
  },
  tags: ['autodocs', 'status:stable', 'source-custom'],
  decorators: [(Story) => <div className="w-107.5"><Story /></div>],
} satisfies Meta<typeof VideoPlayer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Video: Story = {
  args: { name: 'video_response.mp4', details: ['443KB'], onRemove: () => {}, onMore: () => {}, initialTime: 84, initialDuration: 225 },
};

const area = (canvasElement: HTMLElement) => canvasElement.querySelector('[data-slot="video-area"]') as HTMLElement;
const idle = () => new Promise((resolve) => setTimeout(resolve, VIDEO_CONTROLS_IDLE_MS + 300));

/**
 * `controls="auto"`, not playing (before it starts, paused or ended) with the viewer idle: the bar is hidden and only the large centre play button
 * shows. Moving the pointer over the video brings the bar back and hides the centre button, so play never shows twice.
 */
export const VideoAutoControlsPaused: Story = {
  args: { name: 'stimulus.mp4', details: ['2.1MB'], initialDuration: 95, controls: 'auto', aspect: 'video', compactInfo: true },
  play: async ({ canvasElement }) => {
    await idle();
    await expect(area(canvasElement)).toHaveAttribute('data-controls', 'hidden');
    await expect(canvasElement.querySelector('[data-slot="video-big-play"]')).not.toBeNull();
  },
};

/**
 * `controls="auto"`, playing: the bar fades out 2.5 s after the last pointer movement, tap or key, so the whole picture shows; moving the pointer
 * over the video brings it back. A click on the video plays or pauses (on touch, the first tap brings the bar back), and Space or K too.
 */
export const VideoAutoControlsPlaying: Story = {
  args: { name: 'stimulus.mp4', details: ['2.1MB'], initialDuration: 95, controls: 'auto', aspect: 'video', compactInfo: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // The bar is hidden until the pointer moves over the video.
    await userEvent.hover(area(canvasElement));
    await userEvent.click(canvas.getByRole('button', { name: 'Play' }));
    await userEvent.unhover(area(canvasElement));
    (document.activeElement as HTMLElement | null)?.blur();
    await waitFor(() => expect(area(canvasElement)).toHaveAttribute('data-controls', 'hidden'), { timeout: VIDEO_CONTROLS_IDLE_MS + 1500 });
  },
};

/** `controls="auto"`, playing with the bar hidden: a slim progress line (accent fill on the muted track) along the bottom edge keeps showing how much has played. */
export const VideoAutoControlsProgressLine: Story = {
  args: { name: 'stimulus.mp4', details: ['2.1MB'], initialTime: 38, initialDuration: 95, controls: 'auto', aspect: 'video', compactInfo: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // The bar is hidden until the pointer moves over the video.
    await userEvent.hover(area(canvasElement));
    await userEvent.click(canvas.getByRole('button', { name: 'Play' }));
    await userEvent.unhover(area(canvasElement));
    (document.activeElement as HTMLElement | null)?.blur();
    const line = canvasElement.querySelector('[data-slot="video-progress"]') as HTMLElement;
    await waitFor(() => expect(line).toHaveClass('opacity-100'), { timeout: VIDEO_CONTROLS_IDLE_MS + 1500 });
    await expect((line.firstElementChild as HTMLElement).style.width).toBe('40%');
  },
};

/** `controls="auto"`, playing with keyboard focus inside the player: the bar stays on screen for as long as focus is there. */
export const VideoAutoControlsFocusInside: Story = {
  args: { name: 'stimulus.mp4', details: ['2.1MB'], initialDuration: 95, controls: 'auto', aspect: 'video', compactInfo: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // Tab past the seek slider to Play, then play from the keyboard.
    await userEvent.tab();
    await userEvent.tab();
    await expect(canvas.getByRole('button', { name: 'Play' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(canvas.getByRole('button', { name: 'Pause' })).toHaveFocus();
    await idle();
    await expect(area(canvasElement)).toHaveAttribute('data-controls', 'shown');
  },
};

/** `seek="back"`: the viewer can go back but never past the furthest point watched (here 0:30): End, the arrow keys and a drag stop there. */
export const VideoSeekBack: Story = {
  args: { name: 'stimulus.mp4', details: ['2.1MB'], initialTime: 30, initialDuration: 120, seek: 'back', controls: 'auto', aspect: 'video', compactInfo: true },
  play: async ({ canvasElement }) => {
    const slider = within(canvasElement).getByRole('slider', { name: 'Seek' });
    slider.focus();
    await userEvent.keyboard('{End}');
    await expect(slider).toHaveAttribute('aria-valuenow', '30');
    await userEvent.keyboard('{Home}');
    await expect(slider).toHaveAttribute('aria-valuenow', '0');
  },
};

/**
 * On a phone (375px): the large centred play button (56px, over the 44px touch minimum) shows whenever the video isn't playing, including when the
 * browser blocked autoplay. The video plays inline (`playsInline`) instead of jumping to full screen; the full-screen button still opens it.
 */
export const VideoOnPhone: Story = {
  args: { name: 'stimulus.mp4', details: ['2.1MB'], initialDuration: 95, controls: 'auto', seek: 'back', aspect: 'video', compactInfo: true },
  decorators: [(Story) => <div className="w-93.75"><Story /></div>],
  parameters: { viewport: { defaultViewport: 'mobile1' } },
  play: async ({ canvasElement }) => {
    const big = canvasElement.querySelector('[data-slot="video-big-play"]') as HTMLElement;
    await expect(big.getBoundingClientRect().width).toBeGreaterThanOrEqual(44);
    await userEvent.click(big);
    await expect(canvasElement.querySelector('[data-slot="video-big-play"]')).toBeNull();
  },
};

/** `labels` names the controls in the respondent's language; each one left out stays in English. */
export const VideoTranslatedLabels: Story = {
  args: {
    initialDuration: 95,
    aspect: 'video',
    labels: { play: 'Reproduzir', pause: 'Pausar', seek: 'Posição do vídeo', mute: 'Silenciar', unmute: 'Ativar som', volume: 'Volume', fullScreen: 'Tela cheia' },
  },
};

/** The control bar shows only while the pointer is over the video (or a control has keyboard focus); "more" sits beside the name. */
export const VideoControlsOnHover: Story = {
  args: { name: 'Highlight Reel Test', details: ['No Tags Added'], onMore: () => {}, initialDuration: 52, controls: 'hover', moreIn: 'info', aspect: 'video', compactInfo: true },
};

function Photos() {
  const [selected, setSelected] = React.useState('1');
  const images = [
    { id: '1', alt: 'Image 1' },
    { id: '2', alt: 'Image 2' },
    { id: '3', alt: 'Image 3' },
  ];
  return (
    <div className="flex flex-col gap-4">
      <ImagePreview name="image_uploaded.png" details={['443KB', `${selected}/5`]} onRemove={() => {}} />
      <div className="flex flex-col gap-2">
        <ImageThumbnails aria-label="Uploaded images" max={5} images={images} value={selected} onValueChange={setSelected} />
        <p className="text-ui-caption text-secondary-muted-foreground">3/5 images uploaded</p>
      </div>
    </div>
  );
}

export const Photo: StoryObj<typeof ImagePreview> = { render: () => <Photos /> };

// A 16x10 PNG, so the story works offline: the preview area takes the image's own proportions.
const wideImage = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAKCAIAAAAy3EnLAAAAFElEQVR4nGPodblJEmIY1TA0NQAAsIwKUAgH120AAAAASUVORK5CYII=';

/** With an image, the preview area hugs it: full width, its own height (up to 336px). The empty one above keeps the fixed height. */
export const PhotoHugsImage: StoryObj<typeof ImagePreview> = {
  render: () => (
    <div className="w-107.5">
      <ImagePreview name="wide_photo.png" details={['10KB']} onRemove={() => {}}>
        <img alt="A wide sample" src={wideImage} />
      </ImagePreview>
    </div>
  ),
};
