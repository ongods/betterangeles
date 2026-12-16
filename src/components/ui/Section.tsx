import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

const groundClasses = {
  paper: 'bg-paper',
  tint: 'bg-paper-tint',
  brand: 'bg-brand-800 text-paper',
  obsidian: 'bg-obsidian text-paper',
} as const;

const borderClasses = {
  none: '',
  top: 'border-t border-rule',
  bottom: 'border-b border-rule',
  both: 'border-y border-rule',
} as const;

export interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  ground?: keyof typeof groundClasses;
  border?: keyof typeof borderClasses;
  ariaLabel?: string;
  ariaLabelledBy?: string;
}

export default function Section({
  children,
  className,
  id,
  ground = 'paper',
  border = 'none',
  ariaLabel,
  ariaLabelledBy,
}: SectionProps) {
  return (
    <section
      className={cn(
        'py-12 md:py-16',
        groundClasses[ground],
        borderClasses[border],
        className
      )}
      id={id}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
    >
      <div className="civic-container">{children}</div>
    </section>
  );
}
