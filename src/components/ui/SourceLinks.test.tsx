import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import SourceLinks, { SourceLink } from './SourceLinks';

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

  it('renders ad-hoc source items alongside registered ids', () => {
    const html = renderToStaticMarkup(
      <SourceLinks
        ids={['doc20261028:S01']}
        items={[
          {
            title: 'Source transcription (S56)',
            url: 'https://example.com/s56',
          },
          { title: 'Offline archive' },
        ]}
      />
    );
    expect(html).toContain('Sources:');
    expect(html).toContain('Source transcription (S56)');
    expect(html).toContain('href="https://example.com/s56"');
    expect(html).toContain('; Offline archive');
  });

  it('renders standalone SourceLink for inline external provenance', () => {
    const html = renderToStaticMarkup(
      <SourceLink href="https://example.com/row">worksheet row</SourceLink>
    );
    expect(html).toContain('target="_blank"');
    expect(html).toContain('rel="noopener noreferrer"');
    expect(html).toContain('worksheet row');
  });
});
