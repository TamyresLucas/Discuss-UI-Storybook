import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';

import { ActivityStructure } from '../Research-Specific/ActivityStructure';
import { StatCard } from '../Data Display/StatCard';
import { QuestionEditorCard } from './QuestionEditorCard';
import { QuestionNavItem } from './QuestionNavItem';

describe('QuestionEditorCard', () => {
  it('keeps the header actions showing while a toggle among them is on', () => {
    render(<QuestionEditorCard number={1} title="Q" actions={<button type="button" aria-pressed="true">Ask AI</button>} />);
    expect(screen.getByRole('button', { name: 'Ask AI' }).parentElement).toHaveClass('has-[[aria-pressed=true]]:opacity-100');
  });
  it('drops a title over titleRecommendedMax to the body style and shows the recommendation, live while typing', async () => {
    const user = userEvent.setup();
    const note = 'Avoid anything longer than 12 characters.';
    render(<QuestionEditorCard number={1} title="Short one" titleRecommendedMax={12} titleRecommendedNote={note} maxLength={100} />);
    expect(screen.queryByText(note)).not.toBeInTheDocument();
    expect(screen.getByText('Short one').closest('button')!.className).toContain('text-heading-h4');
    await user.click(screen.getByRole('button', { name: /Question title/ }));
    await user.type(screen.getByRole('textbox', { name: 'Question title' }), ' and a bit more');
    expect(screen.getByText(note)).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Question title' }).className).toContain('text-body-base');
  });

  it('changes only the style when there is no note', () => {
    render(<QuestionEditorCard number={1} title="A fairly long saved title" titleRecommendedMax={12} />);
    expect(screen.getByText('A fairly long saved title').closest('button')!.className).toContain('text-body-base');
  });

  it('shows the recommendation for a saved title that is already long', () => {
    render(<QuestionEditorCard number={1} title="A fairly long saved title" titleRecommendedMax={12} titleRecommendedNote="Keep it short." />);
    expect(screen.getByText('Keep it short.')).toBeInTheDocument();
    expect(screen.getByText('A fairly long saved title').closest('button')!.className).toContain('text-body-base');
  });

  it('guards the title when titleMinLength is set: limits line only while editing and too short, refusal when too short', async () => {
    const user = userEvent.setup();
    const onTitleChange = vi.fn();
    render(<QuestionEditorCard active number={1} title="How old are you?" titleMinLength={10} maxLength={50} onTitleChange={onTitleChange} />);
    expect(screen.queryByText('10 characters required')).not.toBeInTheDocument();
    // The always-on counter is replaced by the limits line.
    expect(screen.queryByText('16/50 characters')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Question title/ }));
    // Long enough: no limits line, no count.
    expect(screen.queryByText('10 characters required')).not.toBeInTheDocument();
    await user.clear(screen.getByRole('textbox', { name: 'Question title' }));
    await user.type(screen.getByRole('textbox', { name: 'Question title' }), 'Why?');
    // Too short: the limits line and the count appear.
    expect(screen.getByText('10 characters required')).toBeInTheDocument();
    expect(screen.getByText('4/50')).toBeInTheDocument();
    await user.keyboard('{Enter}');
    expect(onTitleChange).not.toHaveBeenCalled();
    expect(screen.getByRole('alert')).toHaveTextContent('Enter at least 10 characters');
  });

  it('shows the title placeholder in the regular text colour when asked', () => {
    render(<QuestionEditorCard number={1} title="" titlePlaceholder="This is a checkbox question type" titlePlaceholderTone="regular" />);
    expect(screen.getByText('This is a checkbox question type').className).not.toContain('text-muted-foreground');
  });

  it('shows a custom title placeholder while the title is empty, and the default otherwise', () => {
    const { rerender } = render(<QuestionEditorCard number={1} title="" titlePlaceholder="This is a checkbox question type" />);
    expect(screen.getByText('This is a checkbox question type')).toBeInTheDocument();
    rerender(<QuestionEditorCard number={1} title="" />);
    expect(screen.getByText('Click to write the question text')).toBeInTheDocument();
  });

  it('hides counter and footer until active', () => {
    const { rerender } = render(<QuestionEditorCard number={1} title="Hi" countLabel="4/20 choices" onAdd={() => {}} />);
    expect(screen.queryByText('4/20 choices')).not.toBeInTheDocument();
    expect(screen.queryByText(/characters/)).not.toBeInTheDocument();
    rerender(<QuestionEditorCard active number={1} title="Hi" countLabel="4/20 choices" onAdd={() => {}} />);
    expect(screen.getByText('4/20 choices')).toBeInTheDocument();
    // The character count is shown only when the title is over the maximum.
    expect(screen.queryByText('2/2000 characters')).not.toBeInTheDocument();
  });

  it('shows an inline error at the bottom of the card, in the destructive foreground, with no accessibility violations', async () => {
    const { container } = render(<QuestionEditorCard number={1} title="Hi" error="Not available in Self-Paced" />);
    const message = screen.getByText('Not available in Self-Paced');
    expect(message.closest('p')).toHaveClass('text-destructive-foreground');
    expect(message.closest('p')?.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    expect(await axe(container)).toHaveNoViolations();
  });

  it('shows meta content right beside the question tag, before the actions', () => {
    render(<QuestionEditorCard number={1} title="Hi" meta={<span>5 min</span>} />);
    const tag = screen.getByText('Question 1');
    expect(tag.nextElementSibling).toBe(screen.getByText('5 min'));
  });

  it('shows no error by default', () => {
    render(<QuestionEditorCard number={1} title="Hi" />);
    expect(screen.queryByText(/Not available/)).not.toBeInTheDocument();
  });

  it('wires header and footer actions', async () => {
    const user = userEvent.setup();
    const onDelete = vi.fn();
    const onAdd = vi.fn();
    render(<QuestionEditorCard active number={1} title="Hi" onDelete={onDelete} onAdd={onAdd} />);
    await user.click(screen.getByRole('button', { name: 'Delete question' }));
    await user.click(screen.getByRole('button', { name: 'Add choice' }));
    expect(onDelete).toHaveBeenCalledTimes(1);
    expect(onAdd).toHaveBeenCalledTimes(1);
  });

  it('shows the add-choice action as an outline button with a visible label', () => {
    render(<QuestionEditorCard active number={1} title="Hi" onAdd={() => {}} onPaste={() => {}} />);
    const add = screen.getByRole('button', { name: 'Add choice' });
    expect(add).toHaveTextContent('Add choice');
    expect(add).toHaveClass('border');
    expect(screen.getByRole('button', { name: 'Paste choices' })).not.toHaveTextContent('Paste');
  });

  it('reveals the header actions when the whole card is hovered or focused, not only the header', () => {
    render(<QuestionEditorCard number={1} title="Hi" onDelete={() => {}} />);
    const actions = screen.getByRole('button', { name: 'Delete question' }).parentElement!;
    expect(actions).toHaveClass('group-hover/editor:opacity-100', 'group-focus-within/editor:opacity-100');
  });

  it('gives the number tag its hover look (grip icon, tighter left padding) when the whole card is hovered', () => {
    render(<QuestionEditorCard number={1} title="Hi" dragHandleProps={{ role: 'button', tabIndex: 0 }} />);
    const tag = screen.getByRole('button', { name: 'Reorder question 1' });
    expect(tag).toHaveClass('group-hover/editor:pl-1');
    expect(tag.querySelector('svg')).toHaveClass('group-hover/editor:block');
  });

  it('has no a11y violations', async () => {
    const { container } = render(<QuestionEditorCard active number={1} title="Hi" countLabel="1/20" onAdd={() => {}} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('hovered', () => {
  it('QuestionEditorCard shows the hover look without the pointer when hovered is set', () => {
    const { container, rerender } = render(<QuestionEditorCard number={1} title="Hi" onAskAi={() => {}} />);
    expect(container.firstElementChild).not.toHaveAttribute('data-hovered');
    rerender(<QuestionEditorCard hovered number={1} title="Hi" onAskAi={() => {}} />);
    expect(container.firstElementChild).toHaveAttribute('data-hovered');
    expect(container.querySelector('.group-data-\\[hovered\\]\\/editor\\:shadow-lg')).toBeInTheDocument();
  });

  it('QuestionNavItem takes the hover fill and swaps its icon for the grip when hovered is set', () => {
    const { rerender } = render(<QuestionNavItem>One</QuestionNavItem>);
    expect(screen.getByRole('button')).not.toHaveAttribute('data-hovered');
    rerender(<QuestionNavItem hovered>One</QuestionNavItem>);
    expect(screen.getByRole('button')).toHaveAttribute('data-hovered');
    expect(screen.getByRole('button')).toHaveClass('bg-accent-soft');
    rerender(<QuestionNavItem hovered error>One</QuestionNavItem>);
    expect(screen.getByRole('button')).toHaveClass('bg-destructive-soft');
  });
});

describe('QuestionNavItem', () => {
  it('marks the selected row and flags errors for screen readers', () => {
    render(
      <>
        <QuestionNavItem selected>One</QuestionNavItem>
        <QuestionNavItem error>Two</QuestionNavItem>
      </>,
    );
    expect(screen.getByRole('button', { name: 'One' })).toHaveAttribute('aria-current', 'true');
    expect(screen.getByRole('button', { name: 'Two, has errors' })).not.toHaveAttribute('aria-current');
  });

  it('hover changes only the fill: the border stays default unless selected', () => {
    const { rerender } = render(<QuestionNavItem>One</QuestionNavItem>);
    const idle = screen.getByRole('button');
    expect(idle).toHaveClass('border-border', 'hover:bg-accent-soft');
    expect(idle).not.toHaveClass('hover:border-input-accent');
    rerender(<QuestionNavItem selected>One</QuestionNavItem>);
    const selected = screen.getByRole('button');
    expect(selected).toHaveClass('border-input-accent');
    expect(selected).not.toHaveClass('border-border');
  });

  it('shows the type icon muted, and in the accent colour when selected', () => {
    const { container, rerender } = render(<QuestionNavItem questionType="open-end">One</QuestionNavItem>);
    expect(container.querySelector('svg.text-muted-foreground')).toBeInTheDocument();
    expect(container.querySelector('svg.text-accent-foreground')).not.toBeInTheDocument();
    rerender(<QuestionNavItem questionType="open-end" selected>One</QuestionNavItem>);
    expect(container.querySelector('svg.text-accent-foreground')).toBeInTheDocument();
    expect(container.querySelector('svg.text-muted-foreground')).not.toBeInTheDocument();
  });

  it('keeps the warning icon destructive whether or not it is selected', () => {
    const { container } = render(<QuestionNavItem error>One</QuestionNavItem>);
    expect(container.querySelector('svg.text-destructive-foreground')).toBeInTheDocument();
    expect(container.querySelector('svg.text-muted-foreground')).not.toBeInTheDocument();
  });

  it('fires onClick and has no a11y violations', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const { container } = render(<QuestionNavItem onClick={onClick}>One</QuestionNavItem>);
    await user.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('ActivityStructure', () => {
  it('renders stats, sections and removable tags', async () => {
    const user = userEvent.setup();
    const onRemoveTag = vi.fn();
    const onAddTag = vi.fn();
    const { container } = render(
      <ActivityStructure
        stats={[{ id: 'q', label: 'Total questions', value: '3' }]}
        sections={[{ id: 'a', heading: 'Target Audience', body: 'Adults', tags: ['Canada'] }]}
        onRemoveTag={onRemoveTag}
        onAddTag={onAddTag}
      />,
    );
    expect(screen.getByRole('heading', { name: 'Activity Structure' })).toBeInTheDocument();
    expect(screen.getByText('Total questions')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Remove Canada' }));
    expect(onRemoveTag).toHaveBeenCalledWith('a', 'Canada');
    await user.click(screen.getByRole('button', { name: 'Add tag' }));
    expect(onAddTag).toHaveBeenCalledWith('a');
    expect(await axe(container)).toHaveNoViolations();
  });

  it('the summary title uses the default foreground colour and the card has the same 16px radius as the question cards', () => {
    const { container } = render(<ActivityStructure title="Activity Summary" stats={[]} />);
    expect(screen.getByRole('heading', { name: 'Activity Summary' })).toHaveClass('text-surface-foreground');
    expect(container.querySelector('section')).toHaveClass('rounded-xl');
    expect(container.querySelector('section')).not.toHaveClass('rounded-2xl');
  });

  it('the editor card passes dragHandleProps to the question tag', async () => {
    const user = userEvent.setup();
    const onPointerDown = vi.fn();
    const ref = vi.fn();
    render(<QuestionEditorCard active number={3} title="Hi" dragHandleProps={{ ref, role: 'button', tabIndex: 0, onPointerDown }} />);
    const handle = screen.getByRole('button', { name: 'Reorder question 3' });
    expect(handle).toHaveTextContent('Question 3');
    expect(handle).toHaveClass('cursor-grab', 'touch-none');
    await user.click(handle);
    expect(onPointerDown).toHaveBeenCalled();
    expect(ref).toHaveBeenCalledWith(handle);
  });

  it('the question tag is a plain, non-focusable label without dragHandleProps', () => {
    render(<QuestionEditorCard number={3} title="Hi" />);
    expect(screen.queryByRole('button', { name: /Reorder question/ })).not.toBeInTheDocument();
    expect(screen.getByText('Question 3')).not.toHaveAttribute('tabindex');
  });

  it('can be a single-purpose widget: children render under the title, with no empty stats grid', () => {
    const { container } = render(
      <ActivityStructure title="Research Goal" stats={[]}>
        <p>Understand why people stay.</p>
      </ActivityStructure>,
    );
    expect(screen.getByRole('heading', { name: 'Research Goal' })).toHaveClass('text-body-section', 'text-surface-foreground');
    expect(screen.getByText('Understand why people stay.')).toBeInTheDocument();
    expect(container.querySelector('.grid')).not.toBeInTheDocument();
    expect(container.querySelector('section')).toHaveClass('rounded-xl', 'bg-surface');
  });

  it('still renders the stats grid when there are stats', () => {
    const { container } = render(<ActivityStructure stats={[{ id: 'q', label: 'Total questions', value: '3' }]} />);
    expect(container.querySelector('.grid')).toBeInTheDocument();
  });

  it('the summary card has no border', () => {
    const { container } = render(<ActivityStructure stats={[{ id: 'q', label: 'Total questions', value: '3' }]} />);
    const card = container.querySelector('section')!;
    expect(card).toHaveClass('rounded-xl', 'bg-surface');
    expect(card.className).not.toMatch(/(^|\s)border(\s|$)/);
    expect(card.className).not.toMatch(/border-border/);
  });

  it('section body can hold block elements without invalid nesting', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    render(
      <ActivityStructure
        stats={[]}
        sections={[{ id: 'g', heading: 'Research Goal', body: <div data-testid="block">Editable text</div> }]}
      />,
    );
    expect(screen.getByTestId('block').parentElement?.tagName).toBe('DIV');
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
  });

  it('StatCard has success and destructive variants besides warning', () => {
    const { container, rerender } = render(<StatCard label="Issues" value="None" variant="success" />);
    expect(container.firstElementChild).toHaveClass('border-success-soft-border', 'bg-success-soft');
    rerender(<StatCard label="Issues" value="3" variant="destructive" />);
    expect(container.firstElementChild).toHaveClass('border-destructive-soft-border', 'bg-destructive-soft');
  });

  it('StatCard shows label and value', () => {
    render(<StatCard label="Completion time" value="10 minutes" variant="warning" />);
    expect(screen.getByText('10 minutes')).toBeInTheDocument();
  });

  it('shows the question type icon in the tag, and the grip replaces it on hover only when the card can be dragged', () => {
    const { container, rerender } = render(<QuestionEditorCard number={1} title="Pick one" questionType="select-one" />);
    const tag = screen.getByText('Question 1');
    const icon = tag.querySelector('svg[class*="shrink-0"]:not([class*="group-hover/handle:block"])')!;
    expect(icon).toBeInTheDocument();
    expect(icon.getAttribute('class')).toContain('group-hover/editor:hidden');
    // The grip takes the icon's place, so the tag keeps its padding (and its width) between states.
    expect(tag.className).not.toContain('hover:pl-1');
    expect(tag.className).not.toContain('group-hover/editor:pl-1');
    // No grip means no hover swap: the icon stays.
    rerender(<QuestionEditorCard number={1} title="Pick one" questionType="select-one" showDragHandle={false} />);
    expect(screen.getByText('Question 1').querySelectorAll('svg')).toHaveLength(1);
    expect(screen.getByText('Question 1').querySelector('svg')!.getAttribute('class')).not.toContain('hidden');
    // Without a type, the tag is the number only (plus the grip).
    rerender(<QuestionEditorCard number={1} title="Pick one" />);
    expect(screen.getByText('Question 1').querySelectorAll('svg')).toHaveLength(1);
    expect(container).toBeTruthy();
  });

  it('underlines marked ranges of the saved title and ignores ranges that do not fit', () => {
    const { container } = render(<QuestionEditorCard number={1} title="I has a speling mistake" titleMarks={[{ start: 2, end: 5 }, { start: 8, end: 15 }, { start: 20, end: 90 }, { start: 4, end: 4 }]} />);
    const marked = [...container.querySelectorAll('[data-mark]')].map((el) => el.textContent);
    expect(marked).toEqual(['has', 'speling']);
    expect(container.querySelector('[data-mark]')!.getAttribute('data-tone')).toBe('destructive');
    expect(screen.getByRole('button', { name: /Question title/ }).textContent).toBe('I has a speling mistake');
  });

  it('opens a card on a marked word without starting the edit; one correction has an Apply button, Dismiss calls back', async () => {
    const user = userEvent.setup();
    const onApply = vi.fn();
    const onDismiss = vi.fn();
    const { container } = render(<QuestionEditorCard number={1} title="I ordred a meal kit" titleMarks={[{ start: 2, end: 8, suggestions: ['ordered'] }]} onTitleMarkApply={onApply} onTitleMarkDismiss={onDismiss} />);
    const word = () => container.querySelector('[data-mark]')!;
    await user.click(word());
    expect(screen.queryByRole('textbox', { name: 'Question title' })).not.toBeInTheDocument();
    expect(screen.getByText('ordered')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Apply' }));
    expect(onApply).toHaveBeenCalledWith({ start: 2, end: 8, suggestions: ['ordered'] }, 'ordered');
    await user.keyboard('{Escape}');
    await user.click(word());
    await user.click(screen.getByRole('button', { name: 'Dismiss' }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('textbox', { name: 'Question title' })).not.toBeInTheDocument();
  });

  it('with several corrections each one is a choice applied by a click, and there is no Apply button', async () => {
    const user = userEvent.setup();
    const onApply = vi.fn();
    const { container } = render(<QuestionEditorCard number={1} title="I ordred a meal kit" titleMarks={[{ start: 2, end: 8, suggestions: ['ordered', 'order'] }]} onTitleMarkApply={onApply} onTitleMarkDismiss={vi.fn()} />);
    await user.click(container.querySelector('[data-mark]')!);
    expect(screen.queryByRole('button', { name: 'Apply' })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Dismiss' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /order$/ }));
    expect(onApply).toHaveBeenCalledWith({ start: 2, end: 8, suggestions: ['ordered', 'order'] }, 'order');
  });

  it('puts Dismiss on the left and Apply on the right of one row, with no heading, and Apply reads Remove for an empty suggestion', async () => {
    const user = userEvent.setup();
    const onApply = vi.fn();
    const { container } = render(<QuestionEditorCard number={1} title="Hello [brand] there" titleMarks={[{ start: 6, end: 13, suggestions: [''] }]} onTitleMarkApply={onApply} onTitleMarkDismiss={vi.fn()} />);
    await user.click(container.querySelector('[data-mark]')!);
    const dismiss = screen.getByRole('button', { name: 'Dismiss' });
    const remove = screen.getByRole('button', { name: 'Remove' });
    expect(dismiss.parentElement).toBe(remove.parentElement);
    expect(dismiss.compareDocumentPosition(remove) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Apply' })).not.toBeInTheDocument();
    expect(screen.queryByText(/possible typo/i)).not.toBeInTheDocument();
    await user.click(remove);
    expect(onApply).toHaveBeenCalledWith({ start: 6, end: 13, suggestions: [''] }, '');
  });

  it('keeps only one mark card open: opening another closes the previous one', async () => {
    const user = userEvent.setup();
    const { container } = render(<QuestionEditorCard number={1} title="I ordred a speling mistake" titleMarks={[{ start: 2, end: 8, suggestions: ['ordered'] }, { start: 11, end: 18, suggestions: ['spelling'] }]} onTitleMarkApply={vi.fn()} onTitleMarkDismiss={vi.fn()} />);
    const [first, second] = [...container.querySelectorAll('[data-mark]')];
    await user.click(first);
    expect(screen.getByText('ordered')).toBeInTheDocument();
    // A plain click, without the pointer-down that would also dismiss the first card: the second card opening is what must close the first.
    fireEvent.click(second);
    expect(screen.getByText('spelling')).toBeInTheDocument();
    expect(screen.queryByText('ordered')).not.toBeInTheDocument();
    expect(screen.getAllByRole('dialog')).toHaveLength(1);
  });

  it('keeps the title being edited active when the card is clicked outside the field', async () => {
    const user = userEvent.setup();
    const { container } = render(<QuestionEditorCard number={1} title="Pick one" maxLength={100} />);
    await user.click(screen.getByRole('button', { name: /Question title/ }));
    const field = screen.getByRole('textbox', { name: 'Question title' });
    expect(field).toHaveFocus();
    // The card's own padding: the mouse-down is not allowed to move the focus away.
    const card = container.firstElementChild as HTMLElement;
    expect(fireEvent.mouseDown(card.firstElementChild!)).toBe(false);
    expect(field).toHaveFocus();
    // A button inside the card keeps its own behaviour.
    const buttons = container.querySelectorAll('button');
    expect(fireEvent.mouseDown(buttons[buttons.length - 1])).toBe(true);
  });

  it('does not open the card of the mark that takes the place of one that was just fixed', async () => {
    const user = userEvent.setup();
    const marks = (text: string) => (text.includes('[brand]') ? [{ start: 11, end: 18, suggestions: [''] }] : [{ start: 7, end: 11, suggestions: [''] }]);
    const Wrapper = () => {
      const [title, setTitle] = React.useState('We ask with [brand].');
      return <QuestionEditorCard number={1} title={title} titleMarks={marks(title)} onTitleMarkApply={() => setTitle('We ask with.')} onTitleMarkDismiss={vi.fn()} />;
    };
    const { container } = render(<Wrapper />);
    await user.click(container.querySelector('[data-mark]')!);
    await user.click(screen.getByRole('button', { name: 'Remove' }));
    expect(container.querySelector('[data-mark]')!.textContent).toBe('with');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
