import { render } from '@testing-library/react';
import { Dialog as DialogPrimitive } from 'radix-ui';
import * as React from 'react';
import { describe, expect, it } from 'vitest';

import { ChatOption } from './Conversation & AI Chat/ChatChoices';
import { TopicCardMetaItem, TopicCardTag } from './Conversation & AI Chat/TopicCard';
import { TableCellTwoLines } from './Data Display/Table';
import { DialogBody, DialogFooter, DialogHeader } from './Overlays & Feedback/Dialog';
import { MediaInfo } from './Question Types/Media';

// These forward their ref with React.forwardRef, so a ref reaches the DOM on
// React 18 too (Claude Design renders with React 18), not only on React 19.
describe('components that forward their ref', () => {
  const cases: [string, (ref: React.RefObject<HTMLElement | null>) => React.ReactElement, string][] = [
    ['ChatOption', (ref) => <ChatOption ref={ref as React.Ref<HTMLButtonElement>} title="Yes" />, 'BUTTON'],
    ['DialogHeader', (ref) => <DialogHeader ref={ref as React.Ref<HTMLDivElement>} />, 'DIV'],
    ['DialogBody', (ref) => <DialogBody ref={ref as React.Ref<HTMLDivElement>} />, 'DIV'],
    ['DialogFooter', (ref) => <DialogFooter ref={ref as React.Ref<HTMLDivElement>} />, 'DIV'],
    ['MediaInfo', (ref) => <MediaInfo ref={ref as React.Ref<HTMLDivElement>} name="clip.mp4" />, 'DIV'],
    ['TableCellTwoLines', (ref) => <TableCellTwoLines ref={ref as React.Ref<HTMLDivElement>} primary="Ana" />, 'DIV'],
    ['TopicCardMetaItem', (ref) => <TopicCardMetaItem ref={ref as React.Ref<HTMLSpanElement>} icon={null}>3 min</TopicCardMetaItem>, 'SPAN'],
    ['TopicCardTag', (ref) => <TopicCardTag ref={ref as React.Ref<HTMLSpanElement>}>Draft</TopicCardTag>, 'SPAN'],
  ];

  it.each(cases)('%s', (_name, make, tag) => {
    const ref = React.createRef<HTMLElement>();
    render(<DialogPrimitive.Root>{make(ref)}</DialogPrimitive.Root>);
    expect(ref.current?.tagName).toBe(tag);
  });
});
