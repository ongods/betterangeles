/**
 * Typography theme configuration for markdown content
 */

export interface TypographyTheme {
  name: string;
  components: {
    h1?: string;
    h2?: string;
    h3?: string;
    h4?: string;
    h5?: string;
    h6?: string;
    p?: string;
    small?: string;
    ul?: string;
    ol?: string;
    li?: string;
    'li.ordered'?: string; // Special styling for ordered list items
    blockquote?: string;
    code?: string;
    pre?: string;
    a?: string;
    strong?: string;
    em?: string;
    hr?: string;
    table?: string;
    thead?: string;
    tbody?: string;
    tr?: string;
    th?: string;
    td?: string;
  };
}

// Default civic theme using Angeles City design system tokens
export const defaultTheme: TypographyTheme = {
  name: 'default',
  components: {
    h1: 'mb-6 font-display text-[1.75rem] font-bold leading-[1.18] tracking-[-0.02em] text-ink md:text-[2.25rem]',
    h2: 'mb-4 mt-10 border-t border-rule pt-6 font-display text-[1.375rem] font-bold leading-[1.22] tracking-[-0.015em] text-ink md:text-[1.75rem]',
    h3: 'mb-3 mt-7 font-display text-[1.125rem] font-semibold leading-[1.3] tracking-[-0.01em] text-ink md:text-[1.25rem]',
    h4: 'mb-2 mt-5 font-display text-base font-semibold leading-[1.35] tracking-[-0.005em] text-ink md:text-[1.0625rem]',
    h5: 'mb-2 mt-4 font-display text-sm font-semibold text-ink',
    h6: 'mb-2 mt-4 font-display text-sm font-medium text-ink-muted',
    p: 'mb-4 max-w-[65ch] text-base leading-[1.6] text-ink-body',
    small: 'mb-3 text-sm text-ink-muted',
    ul: 'mb-6 max-w-[65ch] list-disc space-y-2.5 pl-6 text-base leading-[1.6] text-ink-body',
    ol: 'mb-6 max-w-[65ch] list-decimal space-y-2.5 pl-6 text-base leading-[1.6] text-ink-body',
    li: 'text-ink-body',
    'li.ordered': 'text-ink-body',
    blockquote:
      'my-6 max-w-[65ch] rounded-none border border-rule border-l-4 border-l-info-border bg-info-bg p-5 not-italic text-info-ink',
    code: 'rounded-[2px] border border-rule bg-paper-subtle px-1.5 py-0.5 font-mono text-sm text-ink',
    pre: 'my-6 overflow-x-auto rounded-none border border-obsidian bg-obsidian p-4 font-mono text-sm leading-relaxed text-paper',
    a: 'font-medium text-brand-600 underline decoration-brand-600/50 underline-offset-[0.2em] transition-colors duration-150 hover:text-brand-700 hover:decoration-brand-700',
    strong: 'font-semibold text-ink',
    em: 'italic text-ink-body',
    hr: 'my-8 border-t border-rule',
    table:
      'my-6 w-full border-collapse rounded-none border border-rule text-left text-sm tabular-nums',
    thead: '',
    tbody: '',
    tr: 'border-b border-rule transition-colors hover:bg-paper-subtle',
    th: 'border-b border-rule-strong bg-paper-subtle px-4 py-3 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink',
    td: 'border-b border-rule px-4 py-3 align-top text-ink-body',
  },
};

// Available themes
export const typographyThemes: Record<string, TypographyTheme> = {
  default: defaultTheme,
};

/**
 * Get a typography theme by name
 */
export function getTypographyTheme(
  themeName: string = 'default'
): TypographyTheme {
  return typographyThemes[themeName] || defaultTheme;
}
