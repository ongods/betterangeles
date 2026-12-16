import { describe, expect, it } from 'vitest';
import { defaultTheme, getTypographyTheme } from './typographyThemes';

describe('typographyThemes', () => {
  it('uses civic design tokens without legacy blue, gray, or rounded-lg classes', () => {
    const allClasses = Object.values(defaultTheme.components)
      .filter(Boolean)
      .join(' ');

    expect(allClasses).not.toMatch(/\b(text|bg|border)-blue-\d+\b/);
    expect(allClasses).not.toMatch(/\b(text|bg|border)-gray-\d+\b/);
    expect(allClasses).not.toContain('rounded-lg');

    expect(defaultTheme.components.a).toContain('text-brand-600');
    expect(defaultTheme.components.p).toContain('text-ink-body');
    expect(defaultTheme.components.blockquote).toContain('bg-info-bg');
    expect(defaultTheme.components.table).toContain('rounded-none');
  });

  it('returns defaultTheme from getTypographyTheme', () => {
    expect(getTypographyTheme()).toBe(defaultTheme);
    expect(getTypographyTheme('unknown')).toBe(defaultTheme);
  });
});
