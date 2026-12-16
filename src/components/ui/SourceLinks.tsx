import { ExternalLink } from 'lucide-react';
import { getSource } from '../../data/cityData';

const isExternalUrl = (url: string) => /^https?:\/\//i.test(url);

export default function SourceLinks({ ids }: { ids: string[] }) {
  const sources = ids.flatMap(id => {
    const source = getSource(id);
    return source ? [{ id, source }] : [];
  });

  if (!sources.length) return null;

  return (
    <p className="mt-3 text-sm text-ink-muted">
      Sources:{' '}
      {sources.map(({ id, source }, index) => (
        <span key={id}>
          {index > 0 && '; '}
          {source.url ? (
            isExternalUrl(source.url) ? (
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link inline-flex items-baseline gap-1"
              >
                {source.title}
                <ExternalLink
                  className="inline size-3.5 shrink-0 self-center"
                  aria-hidden="true"
                />
              </a>
            ) : (
              <a href={source.url} className="text-link">
                {source.title}
              </a>
            )
          ) : (
            source.title
          )}
        </span>
      ))}
    </p>
  );
}
