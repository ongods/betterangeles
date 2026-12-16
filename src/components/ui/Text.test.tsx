import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Text } from './Text';

describe('Text', () => {
  it('renders explicit size variants without invalid text-md or hardcoded max-w-lg', () => {
    const baseHtml = renderToStaticMarkup(<Text>Body copy</Text>);
    expect(baseHtml).toContain('text-base');
    expect(baseHtml).toContain('text-ink-body');
    expect(baseHtml).not.toContain('text-md');
    expect(baseHtml).not.toContain('max-w-lg');

    const smHtml = renderToStaticMarkup(<Text size="sm">Compact</Text>);
    expect(smHtml).toContain('text-sm');

    const lgHtml = renderToStaticMarkup(<Text size="lg">Large</Text>);
    expect(lgHtml).toContain('md:text-lg');

    const leadHtml = renderToStaticMarkup(<Text size="lead">Lead</Text>);
    expect(leadHtml).toContain('text-[1.0625rem]');
  });

  it('applies 65ch line length only when measure is opted in', () => {
    const measuredHtml = renderToStaticMarkup(<Text measure>Readable</Text>);
    expect(measuredHtml).toContain('max-w-[65ch]');
  });

  it('allows className overrides to merge cleanly', () => {
    const customHtml = renderToStaticMarkup(
      <Text className="text-gray-800 mb-5">Custom</Text>
    );
    expect(customHtml).toContain('text-gray-800');
    expect(customHtml).toContain('mb-5');
  });
});
