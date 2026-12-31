import * as React from 'react';
import { CornersOut, DotsThree, DotsThreeVertical, Image as ImageIcon, Pause, Play, SpeakerSimpleHigh, SpeakerSimpleX, Trash } from '@phosphor-icons/react';
import { Slider as SliderPrimitive, ToggleGroup as ToggleGroupPrimitive } from 'radix-ui';

import { cn } from '../../lib/utils';
import { Button } from '../Buttons & Actions/Button';

export interface MediaInfoProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  name: string;
  /** Secondary line parts, e.g. ["443KB", "1/5"], joined with a dot. */
  details?: string[];
  onRemove?: () => void;
  removeLabel?: string;
  /** Larger name / details (the image preview uses these). */
  large?: boolean;
  /** Buttons on the name's line, at its right, e.g. a small ghost "more" button. */
  actions?: React.ReactNode;
  /** 16px padding all round instead of 16px top and bottom and 24px at the sides, for small cards. */
  compact?: boolean;
}

// Figma: File upload › video-info-section / image preview — file name + details with a trash button.
export const MediaInfo = React.forwardRef<HTMLDivElement, MediaInfoProps>(function MediaInfo(
  { name, details, onRemove, removeLabel, large, actions, compact = false, className, ...props },
  ref,
) {
  return (
    <div ref={ref} className={cn('flex items-center justify-between border-t border-border bg-surface', compact ? 'p-4' : 'px-6 py-4', className)} {...props}>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        {/* The actions sit on the name's line, so the name and its buttons line up and the details run underneath. */}
        <div className="flex min-w-0 items-center gap-2">
          <p className={cn('min-w-0 flex-1 truncate text-surface-foreground', large ? 'text-body-section' : 'text-ui-label')}>{name}</p>
          {actions}
        </div>
        {details && (
          <p className={cn('flex items-center gap-2 text-secondary-muted-foreground', large ? 'text-body-small' : 'text-ui-caption')}>
            {details.map((part, index) => (
              <React.Fragment key={part}>
                {index > 0 && <span aria-hidden="true" className="size-0.5 rounded-full bg-secondary-muted-foreground" />}
                {part}
              </React.Fragment>
            ))}
          </p>
        )}
      </div>
      {onRemove && (
        <Button type="button" variant="destructive" size="icon" aria-label={removeLabel ?? `Remove ${name}`} onClick={onRemove}>
          <Trash size={16} aria-hidden />
        </Button>
      )}
    </div>
  );
});
MediaInfo.displayName = 'MediaInfo';

export interface ImagePreviewProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** The image (an `<img>`). The preview area is as tall as the image at full width, up to 336px. Leave empty for the fixed-height placeholder fill. */
  children?: React.ReactNode;
  name: string;
  details?: string[];
  onRemove?: () => void;
}

// Figma: File upload › Image preview — a 12px-radius card: preview area over a name / size / count bar.
export const ImagePreview = React.forwardRef<HTMLDivElement, ImagePreviewProps>(
  ({ className, children, name, details, onRemove, ...props }, ref) => (
    <div ref={ref} className={cn('flex w-full flex-col overflow-hidden rounded-lg border border-border', className)} {...props}>
      <div
        className={cn(
          'flex w-full items-center justify-center bg-accent-soft',
          // With an image the area hugs it (full width, its own height, at most 336px tall); the empty placeholder keeps the fixed height.
          children ? '[&>img]:block [&>img]:h-auto [&>img]:max-h-84 [&>img]:w-full [&>img]:object-contain' : 'h-84',
        )}
      >
        {children}
      </div>
      <MediaInfo name={name} details={details} onRemove={onRemove} large />
    </div>
  ),
);
ImagePreview.displayName = 'ImagePreview';

export interface ImageThumbnailsProps
  extends Omit<React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Root>, 'type' | 'value' | 'defaultValue' | 'onValueChange'> {
  /** Slots shown, e.g. 5. Slots past `images.length` render as empty dashed placeholders. */
  max: number;
  images: { id: string; src?: string; alt: string }[];
  value?: string;
  onValueChange?: (id: string) => void;
}

// Figma: File upload › Image thumbnail — selected (accent-soft + accent border), default, and dashed empty slots.
export const ImageThumbnails = React.forwardRef<React.ElementRef<typeof ToggleGroupPrimitive.Root>, ImageThumbnailsProps>(
  ({ className, max, images, value, onValueChange, ...props }, ref) => (
    <ToggleGroupPrimitive.Root
      ref={ref}
      type="single"
      value={value ?? ''}
      onValueChange={(next) => next && onValueChange?.(next)}
      className={cn('flex w-full gap-2', className)}
      {...props}
    >
      {Array.from({ length: max }, (_, index) => {
        const image = images[index];
        if (!image) {
          return (
            <span
              key={`empty-${index}`}
              aria-hidden="true"
              className="flex h-20 min-w-0 flex-1 items-center justify-center rounded-sm border border-dashed border-border text-accent-foreground"
            >
              <ImageIcon size={24} />
            </span>
          );
        }
        return (
          <ToggleGroupPrimitive.Item
            key={image.id}
            value={image.id}
            aria-label={image.alt}
            className={cn(
              'flex h-20 min-w-0 flex-1 items-center justify-center overflow-hidden rounded-sm border border-border bg-background bg-linear-to-r from-overlay-dark-5 to-overlay-dark-5 p-2 text-surface-foreground transition-colors',
              'hover:bg-accent-soft hover:bg-none',
              'data-[state=on]:border-accent-foreground data-[state=on]:bg-accent-soft data-[state=on]:bg-none data-[state=on]:text-accent-foreground',
            )}
          >
            {image.src ? <img src={image.src} alt="" className="size-full object-cover" /> : <ImageIcon size={24} aria-hidden />}
          </ToggleGroupPrimitive.Item>
        );
      })}
    </ToggleGroupPrimitive.Root>
  ),
);
ImageThumbnails.displayName = 'ImageThumbnails';

const formatTime = (seconds: number) => {
  const total = Math.max(0, Math.floor(Number.isFinite(seconds) ? seconds : 0));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
};


/** The player's accessible names. Each one left out keeps its English default. */
export interface VideoPlayerLabels {
  play: string;
  pause: string;
  seek: string;
  mute: string;
  unmute: string;
  volume: string;
  fullScreen: string;
}

const defaultLabels: VideoPlayerLabels = {
  play: 'Play',
  pause: 'Pause',
  seek: 'Seek',
  mute: 'Mute',
  unmute: 'Unmute',
  volume: 'Volume',
  fullScreen: 'Full screen',
};

/** How long the control bar stays after the last activity while the video plays, with `controls="auto"`. */
export const VIDEO_CONTROLS_IDLE_MS = 2500;

// A jump bigger than this between two time updates is a seek, not playback, so it doesn't count as watched.
const PLAYBACK_STEP = 1.5;

export interface VideoPlayerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Video source. Without one, the area shows the placeholder fill. */
  src?: string;
  name?: string;
  details?: string[];
  onRemove?: () => void;
  /** Called by the "more" (…) button. The button shows only when this is given. */
  onMore?: () => void;
  /** Initial time values for static previews (seconds). */
  initialTime?: number;
  initialDuration?: number;
  /**
   * `always` (default) keeps the control bar on screen; `hover` shows it only while the pointer is over the video or a control has keyboard focus;
   * `auto` shows it on pointer movement or a tap and while keyboard focus is inside the player, and hides it 2.5 s after the last activity, whether
   * the video is playing or not. A large play button sits over the video while it isn't playing and the bar is hidden (`auto`, or `hover` with the
   * pointer away); whenever the bar is on screen the bar's own Play button is the only one, so play never shows twice. With `auto`, a click on the video plays or pauses it (on touch, the
   * first tap shows the bar and a second one plays or pauses), and Space or K plays or pauses while focus is inside the player.
   */
  controls?: 'always' | 'hover' | 'auto';
  /** `free` (default) lets the viewer seek anywhere; `back` lets them go back but never past the furthest point watched (slider, arrow keys and the browser's own controls). */
  seek?: 'free' | 'back';
  /** Accessible names for the controls, e.g. translated. Each one left out keeps its English default. */
  labels?: Partial<VideoPlayerLabels>;
  /** Where the "more" (…) button sits: in the control bar (default) or as a small ghost button at the right of the name. */
  moreIn?: 'controls' | 'info';
  /** Laid over the top-left corner of the video, e.g. a `Tag` with the clip's sentiment. */
  badge?: React.ReactNode;
  /** `fixed` (default) keeps the 242px preview area; `video` makes it 16:9 (Full HD proportions) at whatever width the player has. */
  aspect?: 'fixed' | 'video';
  /** The name and details below the video with 16px padding all round (`MediaInfo compact`). */
  compactInfo?: boolean;
}

const isFocusVisible = (element: Element) => {
  try {
    return element.matches(':focus-visible');
  } catch {
    return true;
  }
};

// Figma: File upload › Video player — preview area with the control bar (play, seek, time, volume, full screen) laid over the video on a scrim, then file info.
export const VideoPlayer = React.forwardRef<HTMLDivElement, VideoPlayerProps>(
  (
    {
      className,
      src,
      name,
      details,
      onRemove,
      onMore,
      initialTime = 0,
      initialDuration = 0,
      controls = 'always',
      seek = 'free',
      labels: labelsProp,
      moreIn = 'controls',
      badge,
      aspect = 'fixed',
      compactInfo = false,
      ...props
    },
    ref,
  ) => {
    const video = React.useRef<HTMLVideoElement>(null);
    const [playing, setPlaying] = React.useState(false);
    const [time, setTime] = React.useState(initialTime);
    const [duration, setDuration] = React.useState(initialDuration);
    const [volume, setVolume] = React.useState(1);
    const [active, setActive] = React.useState(false);
    const [keyboardFocus, setKeyboardFocus] = React.useState(false);
    const furthest = React.useRef(initialTime);
    const idle = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
    const pointerType = React.useRef('mouse');
    const shownAtPress = React.useRef(true);
    const muted = volume === 0;
    const labels = { ...defaultLabels, ...labelsProp };
    const auto = controls === 'auto';
    const shown = !auto || active || keyboardFocus;

    React.useEffect(() => () => clearTimeout(idle.current), []);

    // Any activity shows the bar; it hides again once the viewer has been idle for a while.
    const wake = () => {
      if (!auto) return;
      setActive(true);
      clearTimeout(idle.current);
      idle.current = setTimeout(() => setActive(false), VIDEO_CONTROLS_IDLE_MS);
    };

    const toggle = () => {
      const el = video.current;
      if (!el) return setPlaying((p) => !p);
      if (el.paused) void el.play();
      else el.pause();
    };

    // With seek="back", never past the furthest point watched.
    const limit = (next: number) => (seek === 'back' ? Math.min(next, furthest.current) : next);

    const seekTo = (next: number) => {
      const target = limit(next);
      setTime(target);
      if (video.current) video.current.currentTime = target;
    };

    return (
      <div ref={ref} className={cn('flex w-full flex-col overflow-hidden rounded-lg border border-border bg-surface', className)} {...props}>
        <div
          data-slot="video-area"
          data-controls={shown ? 'shown' : 'hidden'}
          className={cn('group/player relative flex w-full items-end bg-background', aspect === 'video' ? 'aspect-video' : 'h-60.5', playing && !shown && 'cursor-none')}
          onPointerMove={(event) => {
            if (event.pointerType === 'mouse') wake();
          }}
          onPointerDown={(event) => {
            pointerType.current = event.pointerType;
            shownAtPress.current = shown;
            wake();
          }}
          onFocus={(event) => {
            if (auto && isFocusVisible(event.target)) setKeyboardFocus(true);
          }}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setKeyboardFocus(false);
          }}
          onKeyDown={(event) => {
            if (!auto) return;
            wake();
            const target = event.target as HTMLElement;
            // Space on a button presses that button; K, and Space anywhere else in the player, plays or pauses.
            if (event.key === 'k' || event.key === 'K' || (event.key === ' ' && target.tagName !== 'BUTTON')) {
              event.preventDefault();
              toggle();
            }
          }}
        >
          {src && (
            <video
              ref={video}
              src={src}
              // Phones play inline instead of jumping to full screen; the full-screen button still opens it.
              playsInline
              className="absolute inset-0 size-full object-contain"
              onPlay={() => {
                setPlaying(true);
                // The bar stays a moment after playback starts, then hides when the viewer is idle.
                wake();
              }}
              onPause={() => setPlaying(false)}
              onEnded={() => setPlaying(false)}
              onTimeUpdate={(event) => {
                const el = event.currentTarget;
                if (seek === 'back' && el.currentTime > furthest.current + PLAYBACK_STEP) {
                  el.currentTime = furthest.current;
                  return;
                }
                furthest.current = Math.max(furthest.current, el.currentTime);
                setTime(el.currentTime);
              }}
              onSeeking={(event) => {
                const el = event.currentTarget;
                if (seek === 'back' && el.currentTime > furthest.current + PLAYBACK_STEP) el.currentTime = furthest.current;
              }}
              // The browser's own player (e.g. iPhone full screen) has its own scrubber: snap back once the seek lands too.
              onSeeked={(event) => {
                const el = event.currentTarget;
                if (seek === 'back' && el.currentTime > furthest.current + PLAYBACK_STEP) el.currentTime = furthest.current;
              }}
              onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
              onVolumeChange={(event) => setVolume(event.currentTarget.muted ? 0 : event.currentTarget.volume)}
            />
          )}
          {auto && (
            // Clicking the video plays or pauses it; on touch the first tap only brings the controls back.
            <div
              aria-hidden="true"
              data-slot="video-surface"
              className="absolute inset-0"
              onClick={() => {
                if (pointerType.current !== 'mouse' && !shownAtPress.current) return;
                toggle();
              }}
            />
          )}
          {badge && <div className="absolute top-3 left-3">{badge}</div>}
          <div
            data-slot="video-controls"
            className={cn(
              // Every colour here is a media token (DESIGN_TOKENS.md, "Media"): the scrim is at least 85% up to the seek bar, so the played part keeps 3:1 against the track over any frame (WCAG 1.4.11).
              'pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-2 bg-linear-to-t from-media/90 via-media/85 via-60% to-transparent px-4 pt-10 pb-4 text-media-foreground',
              controls === 'hover' && 'opacity-0 transition-opacity group-focus-within/player:opacity-100 group-hover/player:opacity-100',
              auto && 'transition-opacity duration-300 motion-reduce:transition-none',
              auto && !shown && 'opacity-0 *:pointer-events-none',
            )}
          >
            <SliderPrimitive.Root
              min={0}
              max={duration || 1}
              step={0.1}
              value={[Math.min(time, duration || 1)]}
              onValueChange={([next]) => {
                if (next !== undefined) seekTo(next);
              }}
              className="pointer-events-auto relative flex h-4 w-full touch-none items-center select-none"
            >
              <SliderPrimitive.Track className="relative h-1 w-full grow overflow-hidden rounded-xxs bg-media-accent/20">
                <SliderPrimitive.Range className="absolute h-full bg-media-primary" />
              </SliderPrimitive.Track>
              <SliderPrimitive.Thumb aria-label={labels.seek} className="block size-3 rounded-full border-2 border-media-foreground bg-media-foreground shadow-sm" />
            </SliderPrimitive.Root>
            <div className="pointer-events-auto flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  aria-label={playing ? labels.pause : labels.play}
                  onClick={toggle}
                  className="inline-flex size-10 items-center justify-center rounded-full bg-media-accent/12 text-media-foreground transition-colors hover:bg-media-accent/20 active:bg-media-accent/28"
                >
                  {playing ? <Pause size={16} weight="fill" aria-hidden /> : <Play size={16} weight="fill" aria-hidden />}
                </button>
                {/* The current time in the media foreground; the total softer (media-muted-foreground), still 4.5:1 in light and dark mode. */}
                <span data-slot="video-time" className="text-ui-label whitespace-nowrap text-media-foreground">
                  {formatTime(time)} <span className="text-media-muted-foreground">/ {formatTime(duration)}</span>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <VolumeControl
                  volume={volume}
                  labels={labels}
                  onVolumeChange={(next) => {
                    setVolume(next);
                    if (video.current) {
                      video.current.volume = next;
                      video.current.muted = next === 0;
                    }
                  }}
                />
                <button
                  type="button"
                  aria-label={labels.fullScreen}
                  onClick={() => void video.current?.requestFullscreen?.()}
                  className="inline-flex size-10 items-center justify-center rounded-md text-media-foreground transition-colors hover:bg-media-accent/12 active:bg-media-accent/20"
                >
                  <CornersOut size={16} aria-hidden />
                </button>
                {moreIn === 'controls' && onMore && (
                  <button
                    type="button"
                    aria-label="More"
                    onClick={onMore}
                    className="inline-flex size-10 items-center justify-center rounded-md text-media-foreground transition-colors hover:bg-media-accent/12 active:bg-media-accent/20"
                  >
                    <DotsThree size={16} aria-hidden />
                  </button>
                )}
              </div>
            </div>
          </div>
          {auto && (
            // While the bar is hidden, a slim line along the bottom edge keeps showing how much has played (the bar's slider stays the accessible one).
            <div
              aria-hidden="true"
              data-slot="video-progress"
              className={cn(
                'pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-media-muted transition-opacity duration-300 motion-reduce:transition-none',
                shown ? 'opacity-0' : 'opacity-100',
              )}
            >
              <div className="h-full bg-media-indicator" style={{ width: `${duration ? Math.min(100, (time / duration) * 100) : 0}%` }} />
            </div>
          )}
          {!playing && (auto ? !shown : controls === 'hover') && (
            // A large play button (56px, over the 44px touch minimum) centred over the video while it isn't playing (before it starts, paused, ended, or
            // when the browser blocked autoplay) and the control bar is hidden; once the bar shows, its Play button is the only one. With `hover` the bar
            // shows on hover or focus, so this one hides then. Screen readers and keyboards use the bar's Play button, so this one is hidden from them.
            <div
              data-slot="video-big-play-area"
              className={cn(
                'pointer-events-none absolute inset-0 flex items-center justify-center',
                controls === 'hover' && 'group-focus-within/player:hidden group-hover/player:hidden',
              )}
            >
              <button
                type="button"
                aria-hidden="true"
                tabIndex={-1}
                title={labels.play}
                data-slot="video-big-play"
                // The press neither wakes the bar nor takes the focus: either hid this button before the click landed, so a tap on a touch screen didn't play.
                onPointerDown={(event) => event.stopPropagation()}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => {
                  wake();
                  toggle();
                }}
                className="pointer-events-auto inline-flex size-14 items-center justify-center rounded-full border border-media-border bg-media-control/80 text-media-foreground shadow-sm transition-colors hover:bg-media-control/90"
              >
                <Play size={24} weight="fill" aria-hidden />
              </button>
            </div>
          )}
        </div>
        {name && (
          <MediaInfo
            name={name}
            details={details}
            onRemove={onRemove}
            compact={compactInfo}
            actions={
              moreIn === 'info' &&
              onMore && (
                <Button type="button" variant="ghost" size="icon-sm" aria-label="More" onClick={onMore}>
                  <DotsThreeVertical size={16} aria-hidden />
                </Button>
              )
            }
          />
        )}
        <span className="sr-only" aria-live="polite">
          {muted ? 'Muted' : ''}
        </span>
      </div>
    );
  },
);
VideoPlayer.displayName = 'VideoPlayer';

export interface VolumeControlProps {
  /** 0–1. */
  volume: number;
  onVolumeChange: (volume: number) => void;
  /** Accessible names for the mute button and the slider. Each one left out keeps its English default. */
  labels?: Partial<Pick<VideoPlayerLabels, 'mute' | 'unmute' | 'volume'>>;
  className?: string;
}

// Figma: Volume control — a speaker button that reveals a slider on hover or focus.
export function VolumeControl({ volume, onVolumeChange, labels: labelsProp, className }: VolumeControlProps) {
  const last = React.useRef(volume || 1);
  if (volume > 0) last.current = volume;
  const labels = { ...defaultLabels, ...labelsProp };
  return (
    <div className={cn('group/volume flex items-center', className)}>
      <div className="w-0 overflow-hidden opacity-0 transition-all group-focus-within/volume:w-16 group-focus-within/volume:opacity-100 group-hover/volume:w-16 group-hover/volume:opacity-100">
        <SliderPrimitive.Root
          min={0}
          max={1}
          step={0.05}
          value={[volume]}
          onValueChange={([next]) => next !== undefined && onVolumeChange(next)}
          className="relative flex h-4 w-14 touch-none items-center select-none"
        >
          <SliderPrimitive.Track className="relative h-1 w-full grow overflow-hidden rounded-xxs bg-media-accent/20">
            <SliderPrimitive.Range className="absolute h-full bg-media-primary" />
          </SliderPrimitive.Track>
          <SliderPrimitive.Thumb aria-label={labels.volume} className="block size-3 rounded-full bg-media-foreground shadow-sm" />
        </SliderPrimitive.Root>
      </div>
      <button
        type="button"
        aria-label={volume === 0 ? labels.unmute : labels.mute}
        onClick={() => onVolumeChange(volume === 0 ? last.current : 0)}
        className="inline-flex size-10 items-center justify-center rounded-md text-media-foreground transition-colors hover:bg-media-accent/12 active:bg-media-accent/20"
      >
        {volume === 0 ? <SpeakerSimpleX size={16} aria-hidden /> : <SpeakerSimpleHigh size={16} aria-hidden />}
      </button>
    </div>
  );
}
