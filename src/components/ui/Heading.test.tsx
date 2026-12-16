import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Heading } from './Heading';

describe('Heading', () => {
  it('renders semantic levels 1 through 6 with font-display', () => {
    for (const level of [1, 2, 3, 4, 5, 6] as const) {
      const html = renderToStaticMarkup(
        <Heading level={level}>Title {level}</Heading>
      );
      expect(html).toContain(`<h${level}`);
      expect(html).toContain('font-display');
      expect(html).toContain(`Title ${level}</h${level}>`);
    }
  });

  it('supports hero variant on h1 and optional id', () => {
    const html = renderToStaticMarkup(
      <Heading level={1} variant="hero" id="hero-title">
        Hero Title
      </Heading>
    );
    expect(html).toContain('id="hero-title"');
    expect(html).toContain('md:text-[2.75rem]');
  });
});
