import type { ReactNode } from 'react';
import { ExternalLink } from 'lucide-react';
import { getSource } from '../../data/cityData';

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
        className="text-link inline-flex items-baseline gap-1"
      >
        {children}
        <ExternalLink
          className="inline size-3.5 shrink-0 self-center"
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
}: {
  ids?: string[];
  items?: SourceLinkItem[];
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
    <p className="mt-3 text-sm text-ink-muted">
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
