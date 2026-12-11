import * as React from 'react';
import { PencilSimple, WarningCircle } from '@phosphor-icons/react';

import { cn, lengthOutOfRange } from '../../lib/utils';
import { fieldSurfaceClasses } from './Field';
import { DraftMarks, MarkedText, remapMarks, splitMarks, type InlineEditMark } from './MarkedText';

export type { InlineEditMark };

export interface InlineEditProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /** Controlled value. Pair with `onValueChange`. */
  value?: string;
  defaultValue?: string;
  /** Called when an edit is committed (Enter, blur or the commit key for multiline) with a changed value. */
  onValueChange?: (value: string) => void;
  /** Shown in read mode while the value is empty, muted unless `placeholderTone` says otherwise. */
  placeholder?: string;
  /** `regular` shows the placeholder in the normal text colour instead of the muted one, for hints that read as real content. Default `muted`. */
  placeholderTone?: 'muted' | 'regular';
  /** Accessible name for the read button and the field. Required: there is no visible label. */
  'aria-label': string;
  /** Use a textarea. Enter inserts a line break; Cmd/Ctrl+Enter commits. */
  multiline?: boolean;
  maxLength?: number;
  /**
   * Shortest value (in characters, ignoring surrounding spaces) that may be saved. An edit that is too short is not saved:
   * the field stays open with an error message, and Escape still reverts.
   */
  minLength?: number;
  /**
   * Checks an edit before it is saved (on Enter or blur). Return a message to refuse it: the field stays open showing the
   * message and `onValueChange` is not called. Return nothing (or `null`) to accept. Runs after `minLength`.
   */
  validate?: (value: string) => string | null | undefined;
  /**
   * While editing, shows the allowed length under the field (from `minLength` and `maxLength`) with a live character
   * counter, but only while the text is too short or too long (the count is an error hint, not a running total). After a
   * refused save the same line turns into the error state (error colour and icon) instead of a different message appears.
   */
  showLimits?: boolean;
  /**
   * Multiline only: Enter saves (like a single-line field) and Shift+Enter inserts a line break. Cmd/Ctrl+Enter keeps
   * saving too. The `question` variant already works this way.
   */
  submitOnEnter?: boolean;
  /** Not editable: the value reads as plain text, at full strength with the normal cursor, and hovering it shows no pencil or background. */
  disabled?: boolean;
  /**
   * Opens the field for editing when it turns `true` (or is `true` on mount), as if the read button was clicked, for example when the
   * row or card it belongs to is selected. The field is focused without scrolling the page. Editing still ends the usual way (Enter,
   * blur or Escape) and `onEditingChange` reports it; set `editing` back to `false` before asking again. Leave it out to open on click only.
   */
  editing?: boolean;
  /** Called when editing starts or ends. */
  onEditingChange?: (editing: boolean) => void;
  /** Called on every keystroke while editing (and with the saved value when editing ends), e.g. for a live character counter. */
  onDraftChange?: (value: string) => void;
  /**
   * `default` is a rounded field. A short single-line label shows the pencil and hugs its text; `multiline` (longer
   * text) hides the pencil and fills the width. `question` is for question text: it fills the width with no pencil,
   * has square corners and shows a 1px bottom border on hover and focus (in the input border colour) that becomes a bolder 2px muted accent border while `selected` (light enough to stay distinct from the destructive underline of a marked word). Enter saves; Shift+Enter adds a
   * line break when `multiline`.
   */
  variant?: 'default' | 'question';
  /** `question` variant: keeps the bottom border while the owning question is selected. */
  selected?: boolean;
  /** Classes for the displayed/edited text, e.g. a heading text style. The field itself keeps the same box. */
  textClassName?: string;
  /**
   * Ranges of the saved text to underline in the destructive colour, for example misspelled words found by a spell checker. `start` is the
   * first character and `end` the one after the last. While the field is being edited the underlines stay (as plain lines: they take no click),
   * moving with the text typed after them and going away when the words they mark are changed. Ranges that are out of bounds, empty or
   * overlapping are ignored.
   */
  marks?: InlineEditMark[];
  /**
   * Makes each mark clickable: clicking an underlined word opens a small card with the marked text, its `suggestions` and a Dismiss action,
   * instead of starting the edit. Called with the mark and the suggestion the reader chose; apply it to the value yourself.
   */
  onMarkApply?: (mark: InlineEditMark, replacement: string) => void;
  /** Called when the reader dismisses a mark from its card. Remove the mark to make the underline go away. */
  onMarkDismiss?: (mark: InlineEditMark) => void;
  /**
   * Multiline only: a value written as labelled lines ("Goal: …", "Tone: …") reads as a bulleted list with each label in bold. It applies
   * when at least two lines, and most of them, start with a short label (a few words, no punctuation, then a colon); other text reads as
   * written. Only read mode changes: the field edits the plain lines, and marks keep their underline and card.
   */
  labelledLines?: boolean;
}

interface LabelledLine {
  /** Where the label starts and ends (with its colon), when the line has one. */
  label?: [number, number];
  /** Where the body starts and ends. */
  body: [number, number];
}

const LABEL = /^([^:\n]{1,32}?):\s*/;

/** The value's lines with their labels, or null when it is not written as labelled lines (fewer than two, or not most, lines have one). */
export function splitLabelledLines(text: string): LabelledLine[] | null {
  const lines: LabelledLine[] = [];
  let at = 0;
  for (const raw of text.split('\n')) {
    const start = at + raw.length - raw.trimStart().length;
    const end = at + raw.trimEnd().length;
    at += raw.length + 1;
    if (end <= start) continue;
    const m = LABEL.exec(text.slice(start, end));
    if (m && m[1].trim().split(/\s+/).length <= 4 && !/[.,;!?]/.test(m[1])) lines.push({ label: [start, start + m[1].length + 1], body: [start + m[0].length, end] });
    else lines.push({ body: [start, end] });
  }
  const labelled = lines.filter((l) => l.label).length;
  return labelled >= 2 && labelled * 2 > lines.length ? lines : null;
}


/** "150 characters required" (the maximum shows in the live count beside it), or "Up to 500 characters" when there is no minimum. */
function limitsText(min?: number, max?: number) {
  if (min !== undefined) return `${min} ${min === 1 ? 'character' : 'characters'} required`;
  if (max !== undefined) return `Up to ${max} characters`;
  return '';
}

// Not in Figma: shadcn has no inline-edit primitive, so this is a plain toggle between a button and a field.
// Read mode is a button (so it is keyboard- and screen-reader-reachable); editing swaps in an input that commits on
// Enter/blur and reverts on Escape.
export const InlineEdit = React.forwardRef<HTMLDivElement, InlineEditProps>(
  (
    {
      className,
      textClassName,
      marks,
      onMarkApply,
      onMarkDismiss,
      value: valueProp,
      defaultValue = '',
      onValueChange,
      placeholder = 'Click to edit',
      placeholderTone = 'muted',
      multiline,
      maxLength,
      minLength,
      validate,
      showLimits,
      submitOnEnter,
      disabled,
      editing: openRequested,
      onEditingChange,
      onDraftChange,
      variant = 'default',
      selected,
      labelledLines,
      'aria-label': ariaLabel,
      ...props
    },
    ref,
  ) => {
    const [internal, setInternal] = React.useState(defaultValue);
    const value = valueProp ?? internal;
    const [editing, setEditing] = React.useState(false);
    const [draft, setDraft] = React.useState(value);
    // The reason the last attempt to save was refused; cleared by the next valid keystroke, Escape or a save.
    const [error, setError] = React.useState<string | null>(null);
    const errorId = React.useId();
    // The limits and the live count show only when the text is too short or too long (or a save was refused), never while it is fine.
    const limitsVisible = !!showLimits && (!!error || lengthOutOfRange(draft, minLength, maxLength));
    const fieldRef = React.useRef<HTMLInputElement & HTMLTextAreaElement>(null);
    // A one-line field scrolls sideways when its text is longer than the box; the underlines follow.
    const [scroll, setScroll] = React.useState(0);
    // The marks as they stand while the text is edited: carried over keystroke by keystroke (see `remapMarks`).
    const [draftMarks, setDraftMarks] = React.useState<InlineEditMark[]>([]);
    const readRef = React.useRef<HTMLButtonElement>(null);
    // Set while an Escape revert is pending so the blur that follows it does not commit.
    const cancelled = React.useRef(false);
    const restoreFocus = React.useRef(false);
    // Set when the `editing` prop opened the field: it is focused without scrolling the page.
    const openedByProp = React.useRef(false);
    // The value the open draft started from: what the person typed is measured against it, so a value that changes from outside while the field is open (another editor, an AI
    // change) is never overwritten by an untouched draft.
    const openedWith = React.useRef(value);

    React.useEffect(() => {
      if (editing) {
        fieldRef.current?.focus(openedByProp.current ? { preventScroll: true } : undefined);
        openedByProp.current = false;
        fieldRef.current?.select();
      } else if (restoreFocus.current) {
        restoreFocus.current = false;
        readRef.current?.focus();
      }
    }, [editing]);

    const problemWith = (text: string) => {
      if (minLength !== undefined && text.trim().length < minLength) {
        return `Enter at least ${minLength} characters (${text.trim().length} now).`;
      }
      return validate?.(text) ?? null;
    };

    const start = () => {
      if (disabled) return;
      openedWith.current = value;
      setDraft(value);
      setDraftMarks(marks ?? []);
      setError(null);
      cancelled.current = false;
      setEditing(true);
      onEditingChange?.(true);
    };
    // The parent asks for edit mode: open once each time `editing` turns true.
    React.useEffect(() => {
      if (openRequested && !editing && !disabled) {
        openedByProp.current = true;
        start();
      }
      // Only a change of the request opens the field; a value change while it is true does not reopen it.
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [openRequested]);

    // The value changed from outside while the field is open: a draft the person hasn't touched follows it; one they typed in keeps their text.
    React.useEffect(() => {
      if (!editing || value === openedWith.current) return;
      if (draft === openedWith.current) {
        setDraft(value);
        setDraftMarks(marks ?? []);
        openedWith.current = value;
      }
      // Only a new value is read here; the draft and marks are read as they are at that moment.
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [value]);

    const finish = (commit: boolean, refocus: boolean) => {
      // Only what the person typed is saved: leaving an untouched field never puts back the value it opened with.
      const edited = draft !== openedWith.current;
      if (commit && edited && draft !== value) {
        // An edit that fails validation is not saved: the field stays open and says why.
        const problem = problemWith(draft);
        if (problem) {
          setError(problem);
          return;
        }
      }
      setError(null);
      restoreFocus.current = refocus;
      if (commit && edited && draft !== value) {
        if (valueProp === undefined) setInternal(draft);
        onValueChange?.(draft);
      }
      setEditing(false);
      onEditingChange?.(false);
      onDraftChange?.(commit && edited ? draft : value);
    };

    // Multiline text is body copy: 16px with a 28px line height (text-body-base) so longer text reads with room; a single line keeps the input value style.
    const textClasses = cn(multiline ? 'text-body-base' : 'text-ui-input-value', 'text-surface-foreground', textClassName);
    const question = variant === 'question';
    const draftMarksClass = cn('px-3 py-1', question ? 'border-0 border-b-2 border-transparent' : 'border border-transparent', multiline ? 'whitespace-pre-wrap break-words' : 'whitespace-pre', textClasses);
    // Longer text and question text fill the box and drop the pencil; a short label hugs its text.
    const fill = multiline || question;

    // Read mode as a bulleted list with bold labels (`labelledLines`).
    const lines = labelledLines && multiline && value ? splitLabelledLines(value) : null;
    /** The value from `from` to `to`, with the marks that fall wholly inside it underlined and clickable (each keeps its own place in the whole value). */
    const marked = (from: number, to: number) => {
      const inside = (marks ?? []).filter((m) => m.start >= from && m.end <= to);
      return splitMarks(value.slice(from, to), inside.map((m) => ({ ...m, start: m.start - from, end: m.end - from }))).map((piece) => {
        const mark = piece.mark && inside.find((m) => m.start - from === piece.mark!.start && m.end - from === piece.mark!.end);
        return mark ? <MarkedText key={`${mark.start}:${piece.text}`} mark={mark} text={piece.text} onApply={onMarkApply} onDismiss={onMarkDismiss} /> : piece.text;
      });
    };

    return (
      <div
        ref={ref}
        className={cn(fill ? 'flex w-full min-w-0' : 'inline-flex min-w-0 max-w-full', editing && (error || limitsVisible) && 'flex-col gap-1.5', className)}
        {...props}
      >
        {editing ? (
          <>
          {/* With marks, the highlight layer sits behind the field: a one-line or multi-line field with a surface of its own hands it to this wrapper, so the layer shows through. */}
          <div className={cn('relative flex w-full min-w-0', draftMarks.length > 0 && !question && 'rounded-md bg-surface')}>
          {draftMarks.length > 0 && (
            <DraftMarks
              layer="behind"
              singleLine={!multiline}
              text={draft}
              marks={draftMarks}
              scrollLeft={multiline ? 0 : scroll}
              // The field's own box and type, so every line lands under its words.
              className={draftMarksClass}
            />
          )}
          {React.createElement(multiline ? 'textarea' : 'input', {
            ref: fieldRef,
            value: draft,
            maxLength,
            'aria-label': ariaLabel,
            'aria-invalid': error ? true : undefined,
            'aria-describedby': error || limitsVisible ? errorId : undefined,
            ...(multiline ? { rows: 1 } : { type: 'text' }),
            className: cn(
              'relative w-full px-3 py-1 outline-none',
              multiline && 'field-sizing-content resize-none',
              question
                ? cn('rounded-none border-0 border-b-2 bg-transparent', error ? 'border-destructive' : 'border-accent-muted')
                : cn('rounded-md', !error && 'focus-visible:border-input-accent', fieldSurfaceClasses(error ? 'error' : 'default')),
              textClasses,
              // Transparent over the highlight layer, so the highlight and the browser's text selection show together.
              draftMarks.length > 0 && 'bg-transparent',
            ),
            onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
              setDraft(event.target.value);
              setDraftMarks(remapMarks(draft, event.target.value, draftMarks));
              requestAnimationFrame(() => setScroll(fieldRef.current?.scrollLeft ?? 0));
              // After a refused save, the message follows what is typed and goes away as soon as the text is acceptable.
              if (error) setError(problemWith(event.target.value));
              onDraftChange?.(event.target.value);
            },
            onKeyDown: (event: React.KeyboardEvent) => {
              if (event.key === 'Escape') {
                cancelled.current = true;
                setError(null);
                finish(false, true);
              } else if (
                event.key === 'Enter' &&
                (!multiline || event.metaKey || event.ctrlKey || ((question || submitOnEnter) && !event.shiftKey))
              ) {
                event.preventDefault();
                finish(true, true);
              }
            },
            onScroll: (event: React.UIEvent<HTMLInputElement | HTMLTextAreaElement>) => setScroll(event.currentTarget.scrollLeft),
            onBlur: () => {
              if (!cancelled.current) finish(true, false);
            },
          })}
          {draftMarks.length > 0 && (
            <DraftMarks
              layer="over"
              singleLine={!multiline}
              text={draft}
              marks={draftMarks}
              scrollLeft={multiline ? 0 : scroll}
              // The field's own box and type, so every line lands under its words.
              className={draftMarksClass}
            />
          )}
          </div>
          {(error || limitsVisible) && (
            <p
              id={errorId}
              role={error ? 'alert' : undefined}
              className={cn('flex items-start justify-between gap-2 px-3 text-ui-caption', error ? 'text-destructive' : 'text-secondary-muted-foreground')}
            >
              <span className="flex items-start gap-2">
                {error && <WarningCircle size={16} aria-hidden className="shrink-0" />}
                {limitsVisible ? limitsText(minLength, maxLength) : error}
                {/* The line stays the same in the error state; screen readers also get the reason. */}
                {limitsVisible && error && <span className="sr-only">{error}</span>}
              </span>
              {limitsVisible && (
                <span aria-hidden className="shrink-0 tabular-nums">
                  {draft.length}
                  {maxLength !== undefined && `/${maxLength}`}
                </span>
              )}
            </p>
          )}
          </>
        ) : (
          <button
            ref={readRef}
            type="button"
            disabled={disabled}
            aria-label={disabled ? `${ariaLabel}: ${value || placeholder}` : `${ariaLabel}: ${value || placeholder}. Edit`}
            onClick={start}
            className={cn(
              'group inline-flex min-w-0 max-w-full items-center gap-2 px-3 text-left outline-none',
              fill && 'w-full',
              question
                ? // Hover and focus show a 1px bottom border in the input colour; only a selected question gets the 2px muted accent
                  // one. The extra 1px of bottom padding keeps the height identical so the text never jumps.
                  selected
                  ? 'rounded-none border-b-2 border-accent-muted py-1'
                  : 'rounded-none border-b border-transparent pb-1.25 pt-1 enabled:hover:border-input-muted enabled:focus-visible:border-input-muted'
                : 'rounded-md border border-transparent py-1 enabled:focus-visible:border-input-accent',
              // The text is editable in place, so hovering it shows the text cursor.
              // A selected question already stands out, so its text field takes no hover background.
              question && selected ? 'enabled:cursor-text' : 'enabled:cursor-text enabled:hover:bg-secondary',
              // Disabled reads as plain text: no fade, the normal cursor (the hover styles above are all `enabled:`).
              'disabled:cursor-default',
              textClasses,
            )}
          >
            {lines ? (
              <span className={cn('flex min-w-0 flex-col', fill && 'flex-1')}>
                {lines.map((line) => (
                  <span key={line.body[0]} data-labelled-line className="flex items-start gap-2">
                    <span aria-hidden className="w-4 shrink-0 text-center">
                      •
                    </span>
                    <span className="min-w-0 flex-1">
                      {line.label && <strong className="font-semibold">{marked(line.label[0], line.label[1])}</strong>}
                      {line.label && ' '}
                      {marked(line.body[0], line.body[1])}
                    </span>
                  </span>
                ))}
              </span>
            ) : (
            <span className={cn('min-w-0', multiline ? 'whitespace-pre-wrap' : 'truncate', fill && 'flex-1', !value && placeholderTone === 'muted' && 'text-muted-foreground')}>
              {value ? marked(0, value.length) : placeholder}
            </span>
            )}
            {!fill && !disabled && (
              <PencilSimple
                size={16}
                aria-hidden
                className="shrink-0 text-secondary-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
              />
            )}
          </button>
        )}
      </div>
    );
  },
);
InlineEdit.displayName = 'InlineEdit';
