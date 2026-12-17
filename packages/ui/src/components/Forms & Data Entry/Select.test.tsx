import type * as React from 'react';

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { describe, expect, it, vi } from 'vitest';

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './Select';

function renderLanguageSelect(props: React.ComponentProps<typeof Select> = {}) {
  return render(
    <Select {...props}>
      <SelectTrigger aria-label="Language">
        <SelectValue placeholder="Select a language" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="en">English</SelectItem>
        <SelectItem value="pt">Portuguese</SelectItem>
      </SelectContent>
    </Select>,
  );
}

describe('Select', () => {
  it('opens its list above dialogs, drawers and sheets (layer 40, over their layer 30)', async () => {
    renderLanguageSelect({ defaultOpen: true });
    const list = await screen.findByRole('listbox');
    expect(list.style.zIndex).toBe('var(--sys-z-40)');
  });

  it('is 40px by default and 32px with size="sm", like the small button', () => {
    render(
      <>
        <Select>
          <SelectTrigger aria-label="Medium">
            <SelectValue placeholder="Pick" />
          </SelectTrigger>
        </Select>
        <Select>
          <SelectTrigger aria-label="Small" size="sm">
            <SelectValue placeholder="Pick" />
          </SelectTrigger>
        </Select>
      </>,
    );
    expect(screen.getByRole('combobox', { name: 'Medium' })).toHaveClass('h-10', 'text-ui-input-value');
    expect(screen.getByRole('combobox', { name: 'Small' })).toHaveClass('h-8', 'rounded-sm', 'text-body-small');
  });

  it('shows the placeholder before a value is chosen', () => {
    renderLanguageSelect();
    expect(screen.getByRole('combobox', { name: 'Language' })).toHaveTextContent('Select a language');
  });

  it('opens on click and shows both options', async () => {
    const user = userEvent.setup();
    renderLanguageSelect();

    await user.click(screen.getByRole('combobox', { name: 'Language' }));

    expect(await screen.findByRole('option', { name: 'English' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Portuguese' })).toBeInTheDocument();
  });

  it('selects an option and calls onValueChange', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    renderLanguageSelect({ onValueChange });

    await user.click(screen.getByRole('combobox', { name: 'Language' }));
    await user.click(await screen.findByRole('option', { name: 'Portuguese' }));

    expect(onValueChange).toHaveBeenCalledWith('pt');
    expect(screen.getByRole('combobox', { name: 'Language' })).toHaveTextContent('Portuguese');
  });

  it('gives the selected option the side navigation oat fill', async () => {
    const user = userEvent.setup();
    renderLanguageSelect({ defaultValue: 'en' });

    await user.click(screen.getByRole('combobox', { name: 'Language' }));

    const option = await screen.findByRole('option', { name: 'English' });
    expect(option).toHaveAttribute('data-state', 'checked');
    expect(option.className).toContain('data-[state=checked]:bg-secondary');
    expect(option.className).toContain('data-[state=checked]:text-surface-foreground');
    expect(option.className).toContain('data-[state=checked]:font-semibold');
    expect(option.className).toContain('data-[state=unchecked]:text-secondary-muted-foreground');
  });

  it('has no accessibility violations when closed', async () => {
    const { container } = renderLanguageSelect();
    expect(await axe(container)).toHaveNoViolations();
  });
});
