import Markdown, { type Components } from 'react-markdown';

import { cn } from '../../lib/utils';

// Only these elements render; raw HTML and images never do, so a model's reply cannot inject markup.
const ALLOWED = ['h1', 'h2', 'h3', 'h4', 'p', 'strong', 'em', 'ul', 'ol', 'li', 'code', 'a', 'br'];

const heading = 'mt-2 text-body-base font-semibold first:mt-0';

const components: Components = {
  // Every heading level is one chat heading: one size, semibold, a little room above.
  h1: ({ children }) => <p className={heading}>{children}</p>,
  h2: ({ children }) => <p className={heading}>{children}</p>,
  h3: ({ children }) => <p className={heading}>{children}</p>,
  h4: ({ children }) => <p className={cn(heading, 'mt-1')}>{children}</p>,
  // 16px text on a 28px line; 16px between list items, 24px between a paragraph and a list (the 16px gap plus the list's 8px margins).
  p: ({ children }) => <p className="whitespace-pre-line text-body-base leading-[28px]">{children}</p>,
  ul: ({ children }) => <ul className="my-2 flex list-disc flex-col gap-4 pl-5 first:mt-0 last:mb-0">{children}</ul>,
  ol: ({ children }) => <ol className="my-2 flex list-decimal flex-col gap-4 pl-5 first:mt-0 last:mb-0">{children}</ol>,
  li: ({ children }) => <li className="pl-1 text-body-base leading-[28px]">{children}</li>,
  strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
  code: ({ children }) => <code className="rounded-sm bg-muted px-1 text-body-small">{children}</code>,
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noreferrer" className="text-primary underline">
      {children}
    </a>
  ),
};

export interface ChatMarkdownProps {
  /** The reply as markdown: headings, bullets, numbered steps, bold, italics, inline code and links. */
  text: string;
  className?: string;
}

/**
 * A chat reply with real structure (short headings, bullets, numbered steps, bold names) so a long reply has a visual hierarchy instead of one block of text.
 * Styled with the type tokens. Links open in a new tab; raw HTML and images are never rendered.
 */
export function ChatMarkdown({ text, className }: ChatMarkdownProps) {
  return (
    <div className={cn('flex flex-col gap-4 text-body-base text-surface-foreground', className)}>
      <Markdown allowedElements={ALLOWED} unwrapDisallowed skipHtml components={components}>
        {text}
      </Markdown>
    </div>
  );
}
