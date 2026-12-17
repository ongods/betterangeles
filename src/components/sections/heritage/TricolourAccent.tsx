import { cn } from '../../../lib/utils';

export interface TricolourAccentProps {
  variant?: 'rule' | 'tick';
  onDark?: boolean;
  separator?: 'none' | 'top' | 'bottom';
  className?: string;
}

export default function TricolourAccent({
  variant = 'rule',
  onDark = false,
  separator,
  className,
}: TricolourAccentProps) {
  if (variant === 'tick') {
    return (
      <span
        aria-hidden="true"
        className={cn(
          'grid h-6 w-1 shrink-0 grid-rows-3',
          onDark && 'ring-1 ring-heritage-cream',
          className
        )}
      >
        <span className="bg-heritage-green" />
        <span className="bg-accent-gold" />
        <span className="bg-brand-600" />
      </span>
    );
  }

  const resolvedSeparator = separator ?? (onDark ? 'bottom' : 'none');

  return (
    <div
      aria-hidden="true"
      className={cn(
        'w-full',
        resolvedSeparator === 'top' && 'border-t border-heritage-cream',
        resolvedSeparator === 'bottom' && 'border-b border-heritage-cream',
        className
      )}
    >
      <span className="grid h-1 w-full grid-cols-3">
        <span className="bg-heritage-green" />
        <span className="bg-accent-gold" />
        <span className="bg-brand-600" />
      </span>
    </div>
  );
}
