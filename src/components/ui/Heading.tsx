import React from 'react';
import { cn } from '../../lib/utils';

export interface HeadingProps {
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  variant?: 'default' | 'hero';
  id?: string;
  tabIndex?: number;
  ref?: React.Ref<HTMLHeadingElement>;
  children: React.ReactNode;
  className?: string;
}

const heroHeadingStyle =
  'font-display text-[2rem] md:text-[2.75rem] font-bold leading-[1.12] tracking-[-0.025em] text-ink mb-4';

const headingStyles = {
  1: 'font-display text-[1.75rem] md:text-[2.25rem] font-bold leading-[1.18] tracking-[-0.02em] text-ink mb-4',
  2: 'font-display text-[1.375rem] md:text-[1.75rem] font-bold leading-[1.22] tracking-[-0.015em] text-ink mb-4',
  3: 'font-display text-[1.125rem] md:text-[1.25rem] font-semibold leading-[1.3] tracking-[-0.01em] text-ink mb-4',
  4: 'font-display text-base md:text-[1.0625rem] font-semibold leading-[1.35] tracking-[-0.005em] text-ink mb-4',
  5: 'font-display text-[0.9375rem] md:text-base font-semibold leading-[1.35] text-ink mb-4',
  6: 'font-display text-sm font-semibold leading-[1.4] text-ink mb-4',
} as const;

export function Heading({
  level = 1,
  variant = 'default',
  id,
  tabIndex,
  ref,
  children,
  className,
}: HeadingProps) {
  const baseClasses =
    level === 1 && variant === 'hero' ? heroHeadingStyle : headingStyles[level];
  const combinedClasses = cn(baseClasses, className);
  const HeadingTag = `h${level}`;

  return React.createElement(
    HeadingTag,
    { id, ref, tabIndex, className: combinedClasses },
    children
  );
}
