import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import SourceLinks from './SourceLinks';

describe('SourceLinks', () => {
  it('renders external source links with rel, target, and aria-hidden icon', () => {
    const html = renderToStaticMarkup(
      <SourceLinks ids={['doc20261028:S01']} />
    );
    expect(html).toContain('Sources:');
    expect(html).toContain('target="_blank"');
    expect(html).toContain('rel="noopener noreferrer"');
    expect(html).toContain('aria-hidden="true"');
  });

  it('filters unknown source ids without leaving a leading semicolon', () => {
    const html = renderToStaticMarkup(
      <SourceLinks ids={['missing-source-id', 'doc20261028:S01']} />
    );
    expect(html).not.toContain('Sources: ;');
    expect(html).toContain('Sources:');
  });

  it('returns empty markup when no source ids resolve', () => {
    const html = renderToStaticMarkup(
      <SourceLinks ids={['missing-source-id']} />
    );
    expect(html).toBe('');
  });
});
