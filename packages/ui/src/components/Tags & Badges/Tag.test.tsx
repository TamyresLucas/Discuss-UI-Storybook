import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { describe, expect, it } from 'vitest';

import { StatusTag, Tag } from './Tag';

describe('Tag', () => {
  it('renders its label', () => {
    render(<Tag variant="success">Live Interview</Tag>);
    expect(screen.getByText('Live Interview')).toBeInTheDocument();
  });

  it('maps variants to soft token classes', () => {
    render(<Tag variant="destructive">Failed</Tag>);
    expect(screen.getByText('Failed')).toHaveClass('bg-destructive-soft', 'border-destructive-soft-border');
  });

  it('renders the secondary variant in the oat (secondary) tokens', () => {
    render(<Tag variant="secondary">Draft</Tag>);
    expect(screen.getByText('Draft')).toHaveClass('bg-secondary', 'text-secondary-foreground', 'border-overlay-dark-5');
  });

  it('keeps its own light border inside a table, not one in its text colour', () => {
    render(
      <table data-slot="table">
        <tbody>
          <tr>
            <td>
              <Tag>Done</Tag>
            </td>
          </tr>
        </tbody>
      </table>,
    );
    const tag = screen.getByText('Done');
    expect(tag).toHaveClass('border-accent-soft-border');
    expect(tag.className).not.toMatch(/border-current/);
  });

  it('hides the status dot from assistive tech', () => {
    render(<StatusTag status="pending">Pending</StatusTag>);
    const tag = screen.getByText('Pending');
    expect(tag.firstElementChild).toHaveAttribute('aria-hidden', 'true');
    expect(tag.firstElementChild).toHaveClass('bg-warning');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <>
        <Tag>Label</Tag>
        <StatusTag status="active">Active</StatusTag>
      </>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
