import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { describe, expect, it, vi } from 'vitest';

import { RadioGroup } from '../Forms & Data Entry/RadioGroup';
import { ChatCheckboxOptions, ChatChoices, ChatOption } from './ChatChoices';
import { AskAiInput, ChatInput } from './ChatInput';
import { ProjectSelector } from './ProjectSelector';

describe('ChatInput', () => {
  it('shows an attach button with a visible label only when onAttach is given', async () => {
    const user = userEvent.setup();
    const onAttach = vi.fn();
    const { rerender } = render(<ChatInput />);
    expect(screen.queryByRole('button', { name: /Attach/ })).toBeNull();

    rerender(<ChatInput onAttach={onAttach} />);
    const attach = screen.getByRole('button', { name: 'Attach' });
    await user.click(attach);
    expect(onAttach).toHaveBeenCalledTimes(1);

    rerender(<ChatInput onAttach={onAttach} attachLabel="Attach a brief" />);
    expect(screen.getByRole('button', { name: 'Attach a brief' })).toHaveTextContent('Attach a brief');

    rerender(<ChatInput onAttach={onAttach} attachAriaLabel="Attach a file" disabled />);
    expect(screen.getByRole('button', { name: 'Attach a file' })).toBeDisabled();
  });

  it('disables send until there is text, then submits on click', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<ChatInput onSubmit={onSubmit} />);

    const send = screen.getByRole('button', { name: 'Send' });
    expect(send).toBeDisabled();
    await user.type(screen.getByRole('textbox', { name: 'Message' }), 'Hello');
    expect(send).toBeEnabled();
    await user.click(send);
    expect(onSubmit).toHaveBeenCalledWith('Hello');
  });

  it('submits on Enter but keeps Shift+Enter for a new line', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<ChatInput onSubmit={onSubmit} />);

    await user.type(screen.getByRole('textbox', { name: 'Message' }), 'a{Shift>}{Enter}{/Shift}b');
    expect(onSubmit).not.toHaveBeenCalled();
    await user.keyboard('{Enter}');
    expect(onSubmit).toHaveBeenCalledWith('a\nb');
  });

  it('shows the add button only when onAdd is provided', async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    const { rerender } = render(<ChatInput />);
    expect(screen.queryByRole('button', { name: 'Add' })).not.toBeInTheDocument();

    rerender(<ChatInput onAdd={onAdd} />);
    await user.click(screen.getByRole('button', { name: 'Add' }));
    expect(onAdd).toHaveBeenCalledTimes(1);
  });

  it('has a round send button', () => {
    render(<ChatInput />);
    expect(screen.getByRole('button', { name: 'Send' })).toHaveClass('rounded-full');
  });

  it('can send with only an attachment', () => {
    render(<ChatInput attachments={<span>file</span>} />);
    expect(screen.getByRole('button', { name: 'Send' })).toBeEnabled();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<ChatInput onAdd={() => {}} trailing={<ProjectSelector />} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('AskAiInput', () => {
  it('submits the typed text', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<AskAiInput aria-label="Ask AI" onSubmit={onSubmit} />);

    await user.type(screen.getByRole('textbox', { name: 'Ask AI' }), 'I want{enter}');
    expect(onSubmit).toHaveBeenCalledWith('I want');
  });

  it('has a round send button, empty or filled', async () => {
    const user = userEvent.setup();
    render(<AskAiInput aria-label="Ask AI" onSubmit={() => {}} />);
    expect(screen.getByRole('button', { name: 'Send' })).toHaveClass('rounded-full');
    await user.type(screen.getByRole('textbox', { name: 'Ask AI' }), 'Shorter');
    expect(screen.getByRole('button', { name: 'Send' })).toHaveClass('rounded-full');
  });
});

describe('ProjectSelector', () => {
  it('is a menu trigger by default and read-only when selected', () => {
    const { rerender } = render(<ProjectSelector />);
    expect(screen.getByRole('button', { name: 'New Project' })).toHaveAttribute('aria-haspopup', 'menu');

    rerender(<ProjectSelector project="Customer satisfaction" selected />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(screen.getByText('Customer satisfaction')).toBeInTheDocument();
  });
});

describe('ProjectSelector menu', () => {
  it('opens a menu with New Project checked, then picks an existing project', async () => {
    const user = userEvent.setup();
    const onProjectChange = vi.fn();
    render(<ProjectSelector projects={['Meal kit retention']} onProjectChange={onProjectChange} />);

    await user.click(screen.getByRole('button', { name: 'New Project' }));
    expect(await screen.findByRole('menuitemradio', { name: 'New Project' })).toBeChecked();

    await user.click(screen.getByRole('menuitemradio', { name: 'Meal kit retention' }));
    expect(onProjectChange).toHaveBeenCalledWith('Meal kit retention');
  });

  it('reports undefined when New Project is chosen again', async () => {
    const user = userEvent.setup();
    const onProjectChange = vi.fn();
    render(<ProjectSelector project="Meal kit retention" projects={['Meal kit retention']} onProjectChange={onProjectChange} />);

    await user.click(screen.getByRole('button', { name: 'Meal kit retention' }));
    expect(await screen.findByRole('menuitemradio', { name: 'Meal kit retention' })).toBeChecked();
    await user.click(screen.getByRole('menuitemradio', { name: 'New Project' }));
    expect(onProjectChange).toHaveBeenCalledWith(undefined);
  });
});

describe('ChatChoices', () => {
  it('fires an action option', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <ChatChoices title="Which method?">
        <ChatOption title="Looks right" description="Move on." onClick={onClick} />
      </ChatChoices>,
    );
    await user.click(screen.getByRole('button', { name: /Looks right/ }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('selects radio and checkbox options', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const onCheckedChange = vi.fn();
    render(
      <>
        <RadioGroup aria-label="Method" onValueChange={onValueChange}>
          <ChatOption kind="radio" value="human" title="Human-Led" description="Talk directly." />
        </RadioGroup>
        <ChatOption kind="checkbox" title="Observers" onCheckedChange={onCheckedChange} />
      </>,
    );

    await user.click(screen.getByText('Human-Led'));
    expect(onValueChange).toHaveBeenCalledWith('human');
    expect(screen.getByRole('radio', { name: 'Human-Led' })).toHaveAccessibleDescription('Talk directly.');

    await user.click(screen.getByText('Observers'));
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it('draws no line under the last option', () => {
    render(
      <ChatChoices title="Which method?">
        <ChatOption title="Interviews" />
        <ChatOption title="Not sure" />
      </ChatChoices>,
    );
    expect(screen.getByRole('button', { name: 'Not sure' })).toHaveClass('border-b', 'last:border-b-0');
  });

  describe('ChatCheckboxOptions', () => {
    const options = [
      { value: 'a', title: 'Interviews' },
      { value: 'b', title: 'Concept test' },
      { value: 'c', title: 'Diary study', disabled: true },
    ];

    it('ends with "All of the above", which checks every enabled option and submits after 2000ms', () => {
      vi.useFakeTimers();
      try {
        const onSubmit = vi.fn();
        render(<ChatCheckboxOptions options={options} onSubmit={onSubmit} />);
        const boxes = screen.getAllByRole('checkbox');
        expect(boxes.at(-1)).toHaveAccessibleName('All of the above');

        act(() => boxes.at(-1)!.click());
        expect(screen.getByRole('checkbox', { name: 'Interviews' })).toBeChecked();
        expect(screen.getByRole('checkbox', { name: 'Concept test' })).toBeChecked();
        expect(screen.getByRole('checkbox', { name: 'Diary study' })).not.toBeChecked();

        act(() => vi.advanceTimersByTime(1999));
        expect(onSubmit).not.toHaveBeenCalled();
        act(() => vi.advanceTimersByTime(1));
        expect(onSubmit).toHaveBeenCalledWith(['a', 'b']);
      } finally {
        vi.useRealTimers();
      }
    });

    it('does not submit if an option is unchecked within the delay, or when options are picked one by one', () => {
      vi.useFakeTimers();
      try {
        const onSubmit = vi.fn();
        render(<ChatCheckboxOptions options={options} onSubmit={onSubmit} />);
        act(() => screen.getByRole('checkbox', { name: 'All of the above' }).click());
        act(() => screen.getByRole('checkbox', { name: 'Interviews' }).click());
        expect(screen.getByRole('checkbox', { name: 'All of the above' })).not.toBeChecked();
        act(() => screen.getByRole('checkbox', { name: 'Interviews' }).click());
        expect(screen.getByRole('checkbox', { name: 'All of the above' })).toBeChecked();
        act(() => vi.advanceTimersByTime(5000));
        expect(onSubmit).not.toHaveBeenCalled();
      } finally {
        vi.useRealTimers();
      }
    });

    it('has no accessibility violations', async () => {
      const { container } = render(
        <ChatChoices title="Which methods?">
          <ChatCheckboxOptions aria-label="Methods" options={options} />
        </ChatChoices>,
      );
      expect(await axe(container)).toHaveNoViolations();
    });
  });
});
