import { lazy, Suspense } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cityData, formatNumber } from '../../data/cityData';
import { publicRecords } from '../../data/transparency';
import { useServiceCatalog } from '../../hooks/useServiceCatalog';
import { Heading } from '../ui/Heading';
import Section from '../ui/Section';
import { Text } from '../ui/Text';

const CityMap = lazy(() => import('../ui/CityMap'));

export default function CitySnapshot() {
  const { entries, error } = useServiceCatalog();
  const publishedGuides = entries
    ? entries.filter(entry => entry.available).length
    : null;

  const guideMeta = error
    ? 'Unavailable'
    : publishedGuides !== null
      ? 'Published live'
      : 'Loading';

  return (
    <Section ground="paper" border="bottom">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 md:mb-8">
        <div>
          <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
            City snapshot
          </p>
          <Heading level={2} className="mb-0">
            Angeles at a glance
          </Heading>
        </div>
        <Link
          to="/about"
          className="inline-flex min-h-11 items-center gap-1.5 rounded-[2px] text-sm font-semibold text-brand-600 no-underline transition-colors duration-150 hover:text-brand-700 hover:underline"
        >
          Full city profile
          <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        <div>
          <div className="flex items-center justify-between gap-2 border border-b-0 border-rule bg-paper-subtle px-4 py-2.5">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
              Map preview · OpenStreetMap
            </span>
          </div>
          <Suspense
            fallback={
              <div
                role="status"
                aria-live="polite"
                className="border border-rule bg-paper-subtle p-6 text-sm text-ink-body"
              >
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
                  Map
                </p>
                <p className="mt-1">Loading city map…</p>
              </div>
            }
          >
            <CityMap compact />
          </Suspense>
          <Link
            to="/map"
            className="mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-[2px] text-sm font-semibold text-brand-600 no-underline transition-colors duration-150 hover:text-brand-700 hover:underline"
          >
            Explore interactive map
            <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>

        <div>
          <dl className="grid grid-cols-2 gap-px border border-rule bg-rule">
            <div className="bg-paper p-5">
              <dt className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
                Population
              </dt>
              <dd className="mt-2 font-display text-[1.75rem] font-bold leading-[1.1] tracking-[-0.02em] tabular-nums text-ink md:text-[2.25rem]">
                {formatNumber(cityData.profile.population)}
              </dd>
              <dd className="mt-1.5 font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
                2024 POPCEN
              </dd>
            </div>
            <div className="bg-paper p-5">
              <dt className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
                Barangays
              </dt>
              <dd className="mt-2 font-display text-[1.75rem] font-bold leading-[1.1] tracking-[-0.02em] tabular-nums text-ink md:text-[2.25rem]">
                {formatNumber(cityData.profile.barangayCount)}
              </dd>
              <dd className="mt-1.5 font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
                PSA listing
              </dd>
            </div>
            <div className="bg-paper p-5">
              <dt className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
                Service guides
              </dt>
              <dd className="mt-2 font-display text-[1.75rem] font-bold leading-[1.1] tracking-[-0.02em] tabular-nums text-ink md:text-[2.25rem]">
                {publishedGuides !== null ? formatNumber(publishedGuides) : '—'}
              </dd>
              <dd className="mt-1.5 font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
                {guideMeta}
              </dd>
            </div>
            <div className="bg-paper p-5">
              <dt className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
                Public records
              </dt>
              <dd className="mt-2 font-display text-[1.75rem] font-bold leading-[1.1] tracking-[-0.02em] tabular-nums text-ink md:text-[2.25rem]">
                {formatNumber(publicRecords.length)}
              </dd>
              <dd className="mt-1.5 font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
                Documented
              </dd>
            </div>
          </dl>

          <p className="mt-3 text-sm text-ink-muted">
            Source:{' '}
            <a
              href={cityData.sources['doc20261028:S01'].url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link inline-flex items-baseline gap-1"
            >
              Philippine Statistics Authority
              <ExternalLink
                className="inline size-3.5 shrink-0 self-center"
                aria-hidden="true"
              />
            </a>
            . Barangay listing dated {cityData.profile.barangayEdition}.
          </p>

          <div className="mt-6 border border-rule bg-paper-subtle p-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
              Unavailable · Weather
            </p>
            <Heading level={3} className="mb-2 mt-2">
              Current weather
            </Heading>
            <Text size="sm">
              Current conditions are not connected. Climate averages are not
              today’s readings.
            </Text>
            <a
              href="https://www.pagasa.dost.gov.ph/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-[2px] text-sm font-semibold text-brand-600 no-underline transition-colors duration-150 hover:text-brand-700 hover:underline"
            >
              Check PAGASA weather and advisories
              <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}
