import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { describe, expect, it } from 'vitest';

import { ChatMarkdown } from './ChatMarkdown';

describe('ChatMarkdown', () => {
  it('shows headings as one semibold size, bullets, numbered steps and bold', () => {
    const { container } = render(
      <ChatMarkdown text={'I checked your study.\n\n### Questions\n\n- **Question 3** repeats question 1\n- Question 7 is blank\n\n### Next steps\n\n1. Remove question 7\n2. Merge 1 and 3'} />,
    );
    expect(screen.getByText('Questions')).toHaveClass('font-semibold');
    expect(container.querySelector('ul')).toHaveClass('list-disc', 'gap-4');
    expect(container.querySelector('ol')).toHaveClass('list-decimal', 'gap-4');
    expect(screen.getByText('Question 3').tagName).toBe('STRONG');
  });

  it('never renders raw HTML or images', () => {
    const { container } = render(<ChatMarkdown text={'Hi <script>alert(1)</script> <b>x</b>\n\n![a](https://example.com/a.png)'} />);
    expect(container.querySelector('script')).toBeNull();
    expect(container.querySelector('b')).toBeNull();
    expect(container.querySelector('img')).toBeNull();
  });

  it('opens links in a new tab', () => {
    render(<ChatMarkdown text="See [the guide](https://example.com)." />);
    const link = screen.getByRole('link', { name: 'the guide' });
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noreferrer');
  });

  it('keeps a plain reply as a paragraph', () => {
    render(<ChatMarkdown text="Done. I removed question 4." />);
    expect(screen.getByText('Done. I removed question 4.')).toHaveClass('leading-[28px]');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<ChatMarkdown text={'### Title\n\n- one\n- two'} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
