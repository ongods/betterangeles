import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Section from './Section';

describe('Section', () => {
  it('supports semantic ground and border tokens', () => {
    const paperHtml = renderToStaticMarkup(<Section>Paper</Section>);
    expect(paperHtml).toContain('bg-paper');
    expect(paperHtml).toContain('civic-container');

    const tintHtml = renderToStaticMarkup(
      <Section ground="tint" border="both">
        Tint
      </Section>
    );
    expect(tintHtml).toContain('bg-paper-tint');
    expect(tintHtml).toContain('border-y');
    expect(tintHtml).toContain('border-rule');

    const brandHtml = renderToStaticMarkup(
      <Section ground="brand">Brand</Section>
    );
    expect(brandHtml).toContain('bg-brand-800');

    const obsidianHtml = renderToStaticMarkup(
      <Section ground="obsidian">Obsidian</Section>
    );
    expect(obsidianHtml).toContain('bg-obsidian');
  });

  it('allows semantic className overrides to replace the default ground', () => {
    const customHtml = renderToStaticMarkup(
      <Section className="bg-brand-50">Custom</Section>
    );
    expect(customHtml).toContain('bg-brand-50');
    expect(customHtml).not.toContain('bg-paper');
  });
});
