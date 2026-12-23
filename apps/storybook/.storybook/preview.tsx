import type { Decorator, Preview } from '@storybook/react-vite'

import '@discuss-ds/ui/styles.css';

export const globalTypes = {
  theme: {
    name: 'Theme',
    description: 'sys.* token theme (see DESIGN_TOKENS.md dark mode mapping)',
    toolbar: {
      icon: 'circlehollow',
      items: [
        { value: 'light', title: 'Light' },
        { value: 'dark', title: 'Dark' },
      ],
      showName: true,
    },
  },
};

const withTheme: Decorator = (Story, context) => {
  const theme = context.globals.theme ?? 'light';
  // Also on <html>, so content portalled to <body> (Dialog, Popover, DropdownMenu, Tooltip) follows the theme.
  if (typeof document !== 'undefined') document.documentElement.setAttribute('data-theme', theme);
  return (
    <div
      data-theme={theme}
      style={{
        background: 'var(--sys-color-surface-background)',
        color: 'var(--sys-color-foreground)',
        padding: 'var(--sys-space-4)',
        minHeight: '100%',
      }}
    >
      <Story />
    </div>
  );
};

const preview: Preview = {
  decorators: [withTheme],
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },

    a11y: {
      // 'error': an axe violation fails the Storybook tests (and CI). Known issues opt out per story with
      // `parameters: { a11y: { test: 'todo' } }`; see .context/ACCESSIBILITY_GUIDELINES.md › Known issues.
      test: 'error'
    },

    options: {
      storySort: {
        method: 'alphabetical',
        // Top level: Introduction → Foundations → Components (core) → Patterns (Discuss-specific).
        // Inside a section, Overview comes first and the rest is alphabetical.
        order: [
          'Introduction',
          ['Welcome', 'Contributing', 'Component Status'],
          'Foundations',
          ['Color', 'Typography', 'Spacing', 'Radius & Elevation', 'Motion', 'Icons'],
          'Components',
          [
            'Actions',
            ['Overview', '*'],
            'Forms',
            ['Overview', '*'],
            'Data Display',
            ['Overview', '*'],
            'Tags & Badges',
            ['Overview', '*'],
            'Identity',
            ['Overview', '*'],
            'Overlays & Feedback',
            ['Overview', '*'],
            'Navigation',
            ['Overview', '*'],
          ],
          'Patterns',
          [
            'AI Chat',
            ['Overview', '*'],
            'Question Types',
            ['Overview', '*'],
          ],
        ],
      },
    },
  },
};

export default preview;