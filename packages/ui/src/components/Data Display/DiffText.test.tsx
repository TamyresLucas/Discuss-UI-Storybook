import { render } from '@testing-library/react';
import { axe } from 'jest-axe';
import { describe, expect, it } from 'vitest';

import { wordDiff } from '../../lib/wordDiff';
import { DiffText } from './DiffText';

describe('wordDiff', () => {
  it('keeps shared words once and marks only the change, removed before added', () => {
    expect(wordDiff('If you answered yes to the last question', 'Thinking about your answer to the last question')).toEqual([
      { kind: 'del', text: 'If you answered yes', space: false },
      { kind: 'ins', text: 'Thinking about your answer', space: true },
      { kind: 'same', text: 'to the last question', space: true },
    ]);
  });

  it('shares numbers inside a changed range', () => {
    const parts = wordDiff('Ages 18 to 25', 'Ages 18–24');
    expect(parts.filter((p) => p.kind === 'same').map((p) => p.text)).toEqual(['Ages 18']);
  });
});

describe('DiffText', () => {
  it('words mode strikes removed words and marks added ones', () => {
    const { container } = render(<DiffText before="a red car" after="a blue car" />);
    expect(container.querySelector('del')).toHaveTextContent('red');
    expect(container.querySelector('del')).toHaveClass('text-destructive-foreground');
    expect(container.querySelector('ins')).toHaveTextContent('blue');
    expect(container.querySelector('ins')).toHaveClass('text-success-foreground');
    expect(container.firstChild).toHaveAttribute('aria-label', 'Proposed: a blue car. Now: a red car.');
  });

  it('whole mode shows the old text struck, then the new one', () => {
    const { container } = render(<DiffText mode="whole" before="Old wording" after="New wording" />);
    expect(container.querySelector('s')).toHaveTextContent('Old wording');
    expect(container.querySelector('s')).toHaveClass('text-destructive-foreground');
    expect(container.querySelector('s + span, span > span')).toHaveTextContent('New wording');
    // The same colours as words mode: the new text in the success foreground, with no highlight.
    expect(container.querySelector('span > span')).toHaveClass('font-semibold', 'text-success-foreground');
    expect(container.querySelector('span > span')).not.toHaveClass('bg-success-soft');
  });

  it('whole mode with nothing before shows only the new text; the deprecated tone changes nothing', () => {
    const { container } = render(<DiffText mode="whole" tone="success" before="" after="A new question" />);
    expect(container.querySelector('s')).toBeNull();
    expect(container.querySelector('span > span')).toHaveClass('text-success-foreground');
    expect(container.querySelector('span > span')).not.toHaveClass('bg-success-soft');
    expect(container.firstChild).not.toHaveAttribute('tone');
  });

  it('passes className to the root and has no axe violations', async () => {
    const { container } = render(<DiffText before="a" after="b" className="text-body-base" />);
    expect(container.firstChild).toHaveClass('text-body-base');
    expect(await axe(container)).toHaveNoViolations();
  });
});
