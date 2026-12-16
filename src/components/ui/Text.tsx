import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

const sizeClasses = {
  sm: 'text-sm leading-normal',
  base: 'text-base leading-[1.6]',
  lg: 'text-base md:text-lg leading-[1.55]',
  lead: 'text-[1.0625rem] md:text-lg leading-[1.55]',
} as const;

const transformClasses = {
  none: '',
  uppercase: 'uppercase',
  lowercase: 'lowercase',
} as const;

export interface TextProps {
  size?: keyof typeof sizeClasses;
  transform?: keyof typeof transformClasses;
  measure?: boolean;
  className?: string;
  children: ReactNode;
}

export function Text({
  size = 'base',
  transform = 'none',
  measure = false,
  className,
  children,
}: TextProps) {
  return (
    <p
      className={cn(
        'text-ink-body',
        sizeClasses[size],
        transformClasses[transform],
        measure && 'max-w-[65ch]',
        className
      )}
    >
      {children}
    </p>
  );
}
