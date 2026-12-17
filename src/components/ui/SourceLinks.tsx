import type { ReactNode } from 'react';
import { ExternalLink } from 'lucide-react';
import { getSource } from '../../data/cityData';
import { cn } from '../../lib/utils';

const isExternalUrl = (url: string) => /^https?:\/\//i.test(url);

export interface SourceLinkItem {
  title: string;
  url?: string | null;
}

export function SourceLink({
  href,
  children,
}: {
  href?: string | null;
  children: ReactNode;
}) {
  if (!href) return <>{children}</>;

  if (isExternalUrl(href)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-link"
      >
        {children}
        <ExternalLink
          className="ml-1 inline size-3.5 shrink-0 align-[-0.125em]"
          aria-hidden="true"
        />
      </a>
    );
  }

  return (
    <a href={href} className="text-link">
      {children}
    </a>
  );
}

export default function SourceLinks({
  ids = [],
  items = [],
  className,
}: {
  ids?: string[];
  items?: SourceLinkItem[];
  className?: string;
}) {
  const sources = [
    ...ids.flatMap(id => {
      const source = getSource(id);
      return source ? [{ key: id, ...source }] : [];
    }),
    ...items.map((item, index) => ({
      key: `item-${index}-${item.title}`,
      ...item,
    })),
  ];

  if (!sources.length) return null;

  return (
    <p className={cn('mt-3 text-sm text-ink-muted', className)}>
      Sources:{' '}
      {sources.map((source, index) => (
        <span key={source.key}>
          {index > 0 && '; '}
          <SourceLink href={source.url}>{source.title}</SourceLink>
        </span>
      ))}
    </p>
  );
}
