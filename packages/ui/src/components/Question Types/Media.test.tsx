import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { VIDEO_CONTROLS_IDLE_MS, VideoPlayer, VolumeControl } from './Media';

const bar = () => document.querySelector('[data-slot="video-controls"]');
const area = () => document.querySelector('[data-slot="video-area"]') as HTMLElement;
const videoEl = () => document.querySelector('video') as HTMLVideoElement;

// jsdom has no media playback: play()/pause() flip `paused` and fire the events a browser would.
function stubMedia() {
  let paused = true;
  vi.spyOn(HTMLMediaElement.prototype, 'paused', 'get').mockImplementation(() => paused);
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(function (this: HTMLMediaElement) {
    paused = false;
    this.dispatchEvent(new Event('play'));
    return Promise.resolve();
  });
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(function (this: HTMLMediaElement) {
    paused = true;
    this.dispatchEvent(new Event('pause'));
  });
}

// Moves playback to `seconds` the way a playing video does (time update, no seek).
function playTo(seconds: number) {
  const el = videoEl();
  el.currentTime = seconds;
  fireEvent.timeUpdate(el);
}

describe('VideoPlayer controls', () => {
  it('fills the area behind the video with the page background', () => {
    render(<VideoPlayer name="Clip" />);
    expect(area()).toHaveClass('bg-background');
    expect(area()).not.toHaveClass('bg-accent-soft');
  });

  it('gives the large play button a near-black fill dense enough for its icon on any frame, and an edge for dark ones', () => {
    render(<VideoPlayer name="Clip" controls="hover" />);
    expect(document.querySelector('[data-slot="video-big-play"]')).toHaveClass('border', 'border-media-border', 'bg-media-control/80', 'text-media-foreground');
  });

  it.each(['hover', 'auto'] as const)('plays from the large button with one tap (controls="%s"): the press neither hides it nor takes the focus', (controls) => {
    render(<VideoPlayer name="Clip" controls={controls} initialDuration={10} />);
    const big = () => document.querySelector('[data-slot="video-big-play"]') as HTMLElement | null;
    fireEvent.pointerDown(big()!, { pointerType: 'touch' });
    // False: the default (moving the focus) was prevented.
    expect(fireEvent.mouseDown(big()!)).toBe(false);
    expect(big()).not.toBeNull();
    fireEvent.click(big()!);
    expect(screen.getByRole('button', { name: 'Pause' })).toBeInTheDocument();
  });

  it('keeps the control bar on screen by default, laid over the video on a scrim', () => {
    render(<VideoPlayer name="Clip" />);
    expect(bar()).not.toHaveClass('opacity-0');
    expect(bar()).toHaveClass('absolute', 'bottom-0', 'bg-linear-to-t', 'from-media/90', 'to-transparent');
    expect(bar()).not.toHaveClass('bg-surface-foreground');
  });

  it('fills the seek bar in the media progress colour (light orchid) on a scrim at least 85% up to it, for 3:1 contrast over any frame', () => {
    render(<VideoPlayer name="Clip" />);
    expect(bar()).toHaveClass('via-media/85', 'via-60%');
    const fill = bar()!.querySelector('[data-orientation] > span > span, .absolute.h-full') as HTMLElement;
    expect(fill).toHaveClass('bg-media-primary');
  });

  it('draws the seek and volume tracks with a light orchid overlay, not white', () => {
    render(<VideoPlayer name="Clip" />);
    const tracks = document.querySelectorAll('[data-slot="video-controls"] .rounded-xxs');
    expect(tracks).toHaveLength(2);
    for (const track of tracks) expect(track).toHaveClass('bg-media-accent/20');
  });

  it('shows the current time in full white and the total a step softer', () => {
    render(<VideoPlayer name="Clip" initialTime={84} initialDuration={225} />);
    const label = document.querySelector('[data-slot="video-time"]') as HTMLElement;
    expect(label).toHaveClass('text-media-foreground');
    expect(label).toHaveTextContent('1:24 / 3:45');
    expect(label.querySelector('span')).toHaveClass('text-media-muted-foreground');
    expect(label.querySelector('span')).toHaveTextContent('/ 3:45');
  });

  it('fills the volume bar in the same colour as the timeline', () => {
    render(<VideoPlayer name="Clip" />);
    const volume = screen.getByRole('slider', { name: 'Volume' }).closest('[class*="group/volume"]') as HTMLElement;
    expect(volume.querySelector('.bg-media-primary')).not.toBeNull();
  });

  it('tints the control buttons with a light orchid overlay, not white', () => {
    render(<VideoPlayer name="Clip" />);
    expect(screen.getByRole('button', { name: 'Play' })).toHaveClass('bg-media-accent/12', 'hover:bg-media-accent/20', 'active:bg-media-accent/28');
    // Each state one step stronger: rest, hover, pressed.
    for (const name of ['Full screen', 'Mute']) expect(screen.getByRole('button', { name })).toHaveClass('hover:bg-media-accent/12', 'active:bg-media-accent/20');
    expect(bar()!.innerHTML).not.toMatch(/bg-surface\/12/);
  });

  it('colours every control with a media token, never a general one', () => {
    render(<VideoPlayer name="Clip" />);
    expect(bar()!.outerHTML).not.toMatch(/(?:bg|text|border|from|via)-(?:surface|primary|accent|muted)\b/);
  });

  it('shows the control bar only on hover or keyboard focus with controls="hover"', () => {
    render(<VideoPlayer name="Clip" controls="hover" />);
    expect(bar()).toHaveClass('opacity-0', 'group-hover/player:opacity-100', 'group-focus-within/player:opacity-100');
    expect(bar()?.parentElement).toHaveClass('group/player');
  });
});

describe('VideoPlayer controls="auto"', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    stubMedia();
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  const start = () => {
    render(<VideoPlayer name="Clip" src="clip.mp4" controls="auto" />);
    fireEvent.click(screen.getByRole('button', { name: 'Play' }));
  };
  const hidden = () => area().dataset.controls === 'hidden';

  it('hides the bar before the video starts until the viewer moves the pointer, then hides it again when idle', () => {
    render(<VideoPlayer name="Clip" src="clip.mp4" controls="auto" />);
    expect(hidden()).toBe(true);
    fireEvent.pointerMove(area(), { pointerType: 'mouse' });
    expect(hidden()).toBe(false);
    expect(bar()).not.toHaveClass('opacity-0');
    act(() => vi.advanceTimersByTime(VIDEO_CONTROLS_IDLE_MS + 100));
    expect(hidden()).toBe(true);
  });

  it('hides the bar 2.5 s after the last activity while playing, and fades unless reduced motion is asked for', () => {
    start();
    expect(hidden()).toBe(false);
    act(() => vi.advanceTimersByTime(VIDEO_CONTROLS_IDLE_MS - 100));
    expect(hidden()).toBe(false);
    act(() => vi.advanceTimersByTime(200));
    expect(hidden()).toBe(true);
    expect(bar()).toHaveClass('opacity-0', '*:pointer-events-none', 'transition-opacity', 'motion-reduce:transition-none');
  });

  it('shows a slim progress line along the bottom edge only while the bar is hidden, following the time', () => {
    start();
    const line = () => document.querySelector('[data-slot="video-progress"]') as HTMLElement;
    expect(line()).toHaveAttribute('aria-hidden', 'true');
    expect(line()).toHaveClass('absolute', 'bottom-0', 'h-1', 'bg-media-muted', 'pointer-events-none', 'motion-reduce:transition-none', 'opacity-0');
    Object.defineProperty(videoEl(), 'duration', { configurable: true, value: 80 });
    fireEvent.loadedMetadata(videoEl());
    playTo(20);
    act(() => vi.advanceTimersByTime(VIDEO_CONTROLS_IDLE_MS + 100));
    expect(line()).toHaveClass('opacity-100');
    const fill = line().firstElementChild as HTMLElement;
    expect(fill).toHaveClass('bg-media-indicator');
    expect(fill.style.width).toBe('25%');
    playTo(40);
    expect(fill.style.width).toBe('50%');
    fireEvent.pointerMove(area(), { pointerType: 'mouse' });
    expect(line()).toHaveClass('opacity-0');
  });

  it('has no progress line outside controls="auto"', () => {
    render(<VideoPlayer src="clip.mp4" />);
    expect(document.querySelector('[data-slot="video-progress"]')).toBeNull();
  });

  it('brings the bar back on pointer movement and hides it again when idle', () => {
    start();
    act(() => vi.advanceTimersByTime(VIDEO_CONTROLS_IDLE_MS + 100));
    fireEvent.pointerMove(area(), { pointerType: 'mouse' });
    expect(hidden()).toBe(false);
    act(() => vi.advanceTimersByTime(VIDEO_CONTROLS_IDLE_MS + 100));
    expect(hidden()).toBe(true);
  });

  it('when the video ends with the viewer idle, the bar stays hidden and the centre play button shows', () => {
    start();
    act(() => vi.advanceTimersByTime(VIDEO_CONTROLS_IDLE_MS + 100));
    fireEvent.ended(videoEl());
    expect(hidden()).toBe(true);
    expect(document.querySelector('[data-slot="video-big-play"]')).not.toBeNull();
  });

  it('keeps the bar while keyboard focus is inside the player', () => {
    start();
    const pause = screen.getByRole('button', { name: 'Pause' });
    // Focus from the keyboard (jsdom doesn't track :focus-visible).
    const matches = vi.spyOn(Element.prototype, 'matches').mockImplementation(() => true);
    fireEvent.focus(pause);
    matches.mockRestore();
    act(() => vi.advanceTimersByTime(VIDEO_CONTROLS_IDLE_MS * 3));
    expect(hidden()).toBe(false);
    fireEvent.blur(pause, { relatedTarget: document.body });
    act(() => vi.advanceTimersByTime(VIDEO_CONTROLS_IDLE_MS + 100));
    expect(hidden()).toBe(true);
  });

  it('on touch, the first tap on the video shows the bar and a second tap pauses', () => {
    start();
    act(() => vi.advanceTimersByTime(VIDEO_CONTROLS_IDLE_MS + 100));
    const surface = document.querySelector('[data-slot="video-surface"]') as HTMLElement;
    fireEvent.pointerDown(surface, { pointerType: 'touch' });
    fireEvent.click(surface);
    expect(hidden()).toBe(false);
    expect(videoEl().paused).toBe(false);
    fireEvent.pointerDown(surface, { pointerType: 'touch' });
    fireEvent.click(surface);
    expect(videoEl().paused).toBe(true);
  });

  it('shows the large centre play button only while the video is not playing and the bar is hidden', () => {
    render(<VideoPlayer name="Clip" src="clip.mp4" controls="auto" />);
    const area = document.querySelector('[data-slot="video-area"]') as HTMLElement;
    const big = () => document.querySelector('[data-slot="video-big-play"]');
    // Before it starts, idle: no bar, only the centre button.
    expect(area).toHaveAttribute('data-controls', 'hidden');
    expect(big()).not.toBeNull();
    // The pointer brings the bar back, and the centre button goes.
    fireEvent.pointerMove(area, { pointerType: 'mouse' });
    expect(area).toHaveAttribute('data-controls', 'shown');
    expect(big()).toBeNull();
    // Idle again while paused: the bar hides and the centre button returns.
    act(() => {
      vi.advanceTimersByTime(VIDEO_CONTROLS_IDLE_MS + 10);
    });
    expect(area).toHaveAttribute('data-controls', 'hidden');
    expect(big()).not.toBeNull();
  });

  it('has no centre play button with controls="always", and hides it on hover or focus with controls="hover"', () => {
    const { unmount } = render(<VideoPlayer name="Clip" src="clip.mp4" />);
    expect(document.querySelector('[data-slot="video-big-play"]')).toBeNull();
    unmount();
    render(<VideoPlayer name="Clip" src="clip.mp4" controls="hover" />);
    expect(document.querySelector('[data-slot="video-big-play-area"]')).toHaveClass('group-hover/player:hidden', 'group-focus-within/player:hidden');
  });

  it('the large centre play button plays the video and is hidden from screen readers', () => {
    render(<VideoPlayer name="Clip" src="clip.mp4" controls="auto" labels={{ play: 'Reproduzir' }} />);
    const big = () => document.querySelector('[data-slot="video-big-play"]') as HTMLElement | null;
    expect(big()).toHaveClass('size-14');
    expect(big()).toHaveAttribute('title', 'Reproduzir');
    // The bar's Play button is the one screen readers and keyboards use.
    expect(big()).toHaveAttribute('aria-hidden', 'true');
    expect(big()).toHaveAttribute('tabindex', '-1');
    fireEvent.click(big()!);
    expect(videoEl().paused).toBe(false);
    expect(big()).toBeNull();
    act(() => {
      videoEl().pause();
    });
    // Paused right after a click: the bar is up, so only its Play button shows; once idle the centre one is back.
    expect(big()).toBeNull();
    act(() => vi.advanceTimersByTime(VIDEO_CONTROLS_IDLE_MS + 100));
    expect(big()).not.toBeNull();
  });

  it('a mouse click on the video plays or pauses it', () => {
    render(<VideoPlayer name="Clip" src="clip.mp4" controls="auto" />);
    const surface = document.querySelector('[data-slot="video-surface"]') as HTMLElement;
    fireEvent.pointerDown(surface, { pointerType: 'mouse' });
    fireEvent.click(surface);
    expect(videoEl().paused).toBe(false);
  });

  it('Space and K play or pause; Space on a button presses only that button', () => {
    render(<VideoPlayer name="Clip" src="clip.mp4" controls="auto" />);
    const seek = screen.getByRole('slider', { name: 'Seek' });
    fireEvent.keyDown(seek, { key: ' ' });
    expect(videoEl().paused).toBe(false);
    fireEvent.keyDown(seek, { key: 'k' });
    expect(videoEl().paused).toBe(true);
    fireEvent.keyDown(screen.getByRole('button', { name: 'Mute' }), { key: ' ' });
    expect(videoEl().paused).toBe(true);
  });

  it('the click surface and keys exist only with controls="auto"', () => {
    render(<VideoPlayer name="Clip" src="clip.mp4" />);
    expect(document.querySelector('[data-slot="video-surface"]')).toBeNull();
    fireEvent.keyDown(screen.getByRole('slider', { name: 'Seek' }), { key: 'k' });
    expect(videoEl().paused).toBe(true);
  });
});

describe('VideoPlayer video element', () => {
  it('plays inline on phones', () => {
    render(<VideoPlayer src="clip.mp4" />);
    expect(videoEl()).toHaveAttribute('playsinline');
  });
});

describe('VideoPlayer seek', () => {
  const metadata = (duration: number) => {
    Object.defineProperty(videoEl(), 'duration', { configurable: true, value: duration });
    fireEvent.loadedMetadata(videoEl());
  };

  it('seeks anywhere by default', () => {
    render(<VideoPlayer src="clip.mp4" />);
    metadata(60);
    const slider = screen.getByRole('slider', { name: 'Seek' });
    fireEvent.keyDown(slider, { key: 'End' });
    expect(slider).toHaveAttribute('aria-valuenow', '60');
    expect(videoEl().currentTime).toBe(60);
  });

  it('with seek="back", keys stop at the furthest point watched and going back still works', () => {
    render(<VideoPlayer src="clip.mp4" seek="back" />);
    metadata(60);
    playTo(0.5);
    playTo(1.5);
    playTo(2.5);
    const slider = screen.getByRole('slider', { name: 'Seek' });
    fireEvent.keyDown(slider, { key: 'End' });
    expect(slider).toHaveAttribute('aria-valuenow', '2.5');
    fireEvent.keyDown(slider, { key: 'ArrowRight' });
    expect(slider).toHaveAttribute('aria-valuenow', '2.5');
    fireEvent.keyDown(slider, { key: 'Home' });
    expect(slider).toHaveAttribute('aria-valuenow', '0');
    expect(videoEl().currentTime).toBe(0);
    // Watching again from the start doesn't move the furthest point back.
    fireEvent.keyDown(slider, { key: 'End' });
    expect(slider).toHaveAttribute('aria-valuenow', '2.5');
  });

  it('with seek="back", a jump past the furthest point from outside the controls snaps back to it', () => {
    render(<VideoPlayer src="clip.mp4" seek="back" />);
    metadata(60);
    playTo(1);
    playTo(2);
    const el = videoEl();
    el.currentTime = 40;
    fireEvent.seeking(el);
    expect(el.currentTime).toBe(2);
  });

  it('with seek="back", the native player (iPhone full screen) is sent back to the furthest point watched on seeked and timeupdate', () => {
    render(<VideoPlayer src="clip.mp4" seek="back" />);
    metadata(60);
    playTo(1);
    playTo(2);
    const el = videoEl();
    el.currentTime = 50;
    fireEvent.seeked(el);
    expect(el.currentTime).toBe(2);
    // A jump reported only through timeupdate snaps back too, and doesn't count as watched.
    el.currentTime = 45;
    fireEvent.timeUpdate(el);
    expect(el.currentTime).toBe(2);
    const slider = screen.getByRole('slider', { name: 'Seek' });
    slider.focus();
    fireEvent.keyDown(slider, { key: 'End' });
    expect(slider).toHaveAttribute('aria-valuenow', '2');
  });

  it('with seek="free", the native player can go anywhere', () => {
    render(<VideoPlayer src="clip.mp4" />);
    metadata(60);
    playTo(1);
    const el = videoEl();
    el.currentTime = 50;
    fireEvent.seeked(el);
    fireEvent.timeUpdate(el);
    expect(el.currentTime).toBe(50);
  });
});

describe('VideoPlayer labels', () => {
  it('keeps the English names by default', () => {
    render(<VideoPlayer />);
    for (const label of ['Play', 'Mute', 'Full screen']) expect(screen.getByRole('button', { name: label })).toBeInTheDocument();
    expect(screen.getByRole('slider', { name: 'Seek' })).toBeInTheDocument();
    expect(screen.getByRole('slider', { name: 'Volume' })).toBeInTheDocument();
  });

  it('uses the labels given, keeping English for the rest', () => {
    render(<VideoPlayer labels={{ play: 'Reproduzir', seek: 'Avançar', volume: 'Volume do vídeo', fullScreen: 'Tela cheia' }} />);
    expect(screen.getByRole('button', { name: 'Reproduzir' })).toBeInTheDocument();
    expect(screen.getByRole('slider', { name: 'Avançar' })).toBeInTheDocument();
    expect(screen.getByRole('slider', { name: 'Volume do vídeo' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Tela cheia' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Mute' })).toBeInTheDocument();
  });

  it('labels the mute button and slider of VolumeControl', () => {
    const { rerender } = render(<VolumeControl volume={0.5} onVolumeChange={() => {}} labels={{ mute: 'Silenciar', unmute: 'Ativar som', volume: 'Volume' }} />);
    expect(screen.getByRole('button', { name: 'Silenciar' })).toBeInTheDocument();
    rerender(<VolumeControl volume={0} onVolumeChange={() => {}} labels={{ mute: 'Silenciar', unmute: 'Ativar som' }} />);
    expect(screen.getByRole('button', { name: 'Ativar som' })).toBeInTheDocument();
  });
});

describe('VideoPlayer more button and badge', () => {
  it('has no "more" button without onMore', () => {
    render(<VideoPlayer name="Clip" />);
    expect(screen.queryByRole('button', { name: 'More' })).toBeNull();
    render(<VideoPlayer name="Clip 2" moreIn="info" />);
    expect(screen.queryByRole('button', { name: 'More' })).toBeNull();
  });

  it('keeps "more" in the control bar by default', () => {
    render(<VideoPlayer name="Clip" onMore={() => {}} />);
    expect(bar()).toContainElement(screen.getByRole('button', { name: 'More' }));
  });

  it('moves "more" to a small ghost button beside the name with moreIn="info"', () => {
    const onMore = vi.fn();
    render(<VideoPlayer name="Clip" moreIn="info" onMore={onMore} />);
    const more = screen.getByRole('button', { name: 'More' });
    expect(bar()).not.toContainElement(more);
    expect(more).toHaveClass('size-8');
    // On the name's line, not centred on the name and details together.
    expect(more.parentElement).toContainElement(screen.getByText('Clip'));
    fireEvent.click(more);
    expect(onMore).toHaveBeenCalledOnce();
  });

  it('lays the badge over the top-left corner of the video', () => {
    render(<VideoPlayer name="Clip" badge={<span>Neutral Sentiment</span>} />);
    expect(screen.getByText('Neutral Sentiment').parentElement).toHaveClass('absolute', 'top-3', 'left-3');
  });
});

describe('VideoPlayer aspect', () => {
  it('keeps the fixed 242px preview by default', () => {
    render(<VideoPlayer name="Clip" />);
    expect(area()).toHaveClass('h-60.5');
  });

  it('is 16:9 with aspect="video"', () => {
    render(<VideoPlayer name="Clip" aspect="video" />);
    expect(area()).toHaveClass('aspect-video');
    expect(area()).not.toHaveClass('h-60.5');
  });
});

describe('MediaInfo compact', () => {
  it('keeps 16px by 24px padding by default and 16px all round with compactInfo', () => {
    const { unmount } = render(<VideoPlayer name="Clip" />);
    expect(screen.getByText('Clip').closest('.border-t')).toHaveClass('px-6', 'py-4');
    unmount();
    render(<VideoPlayer name="Clip" compactInfo />);
    const info = screen.getByText('Clip').closest('.border-t');
    expect(info).toHaveClass('p-4');
    expect(info).not.toHaveClass('px-6');
  });
});
