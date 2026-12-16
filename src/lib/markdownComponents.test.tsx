import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { createMarkdownComponents } from './markdownComponents';
import { defaultTheme } from './typographyThemes';

describe('createMarkdownComponents', () => {
  const components = createMarkdownComponents(defaultTheme);
  const Anchor = components.a;

  it('adds target, rel, and aria-hidden ExternalLink icon to external links', () => {
    const html = renderToStaticMarkup(
      <Anchor href="https://angelescity.gov.ph/">Official site</Anchor>
    );
    expect(html).toContain('target="_blank"');
    expect(html).toContain('rel="noopener noreferrer"');
    expect(html).toContain('aria-hidden="true"');
    expect(html).toContain('<svg');
  });

  it('keeps internal links without target="_blank" or ExternalLink icon', () => {
    const html = renderToStaticMarkup(
      <Anchor href="/services/business">Business services</Anchor>
    );
    expect(html).not.toContain('target="_blank"');
    expect(html).not.toContain('<svg');
  });
});
