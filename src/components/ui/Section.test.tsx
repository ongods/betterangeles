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

  it('preserves legacy className overrides until Phase 4 cleanup', () => {
    const legacyHtml = renderToStaticMarkup(
      <Section className="bg-primary-50">Legacy</Section>
    );
    expect(legacyHtml).toContain('bg-primary-50');
    expect(legacyHtml).not.toContain('bg-paper');
  });
});
