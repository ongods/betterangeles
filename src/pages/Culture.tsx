import { ExternalLink, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import SubNav from '../components/sections/SubNav';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { Heading } from '../components/ui/Heading';
import Section from '../components/ui/Section';
import { Text } from '../components/ui/Text';
import { formatDate } from '../data/cityData';
import { getEventStatus, getPhilippineDate } from '../data/culture';
import { aboutSubNavItems } from '../data/navigation';
import { useCityFeeds, type FeedState } from '../hooks/useCityFeeds';
import { eventsPageUrl, newsPageUrl, officialCityUrl } from '../lib/cityFeed';

const phtTimestampFormatter = new Intl.DateTimeFormat('en-PH', {
  dateStyle: 'medium',
  timeStyle: 'short',
  timeZone: 'Asia/Manila',
});

function FeedStatus({
  state,
  label,
  sourceUrl,
}: {
  state: FeedState<unknown>;
  label: string;
  sourceUrl: string;
}) {
  return (
    <div className="mb-5 space-y-3">
      {state.loading && (
        <p
          role="status"
          aria-live="polite"
          className="border border-rule border-l-4 border-l-info-border bg-paper px-4 py-3 text-sm text-ink-body"
        >
          <span className="mr-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
            Live feed
          </span>
          {state.items === null
            ? `Loading ${label} from the city website…`
            : `Refreshing ${label}…`}
        </p>
      )}
      {state.error && (
        <div role="alert" className="notice notice-caution p-4 text-sm">
          <p className="mb-1 font-mono text-xs font-semibold uppercase tracking-[0.08em]">
            Feed unavailable
          </p>
          <p>
            We couldn’t check the latest {label}.{' '}
            {state.items !== null &&
              'The entries below are from the last successful update. '}
            Use Refresh updates to try again, or{' '}
            <a
              href={sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link inline-flex items-baseline gap-1"
            >
              check the official city website
              <ExternalLink
                className="inline size-3.5 shrink-0 self-center"
                aria-hidden="true"
              />
            </a>
            .
          </p>
        </div>
      )}
      {state.updatedAt && (
        <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] tabular-nums text-ink-muted">
          {state.error ? 'Last successful update' : 'Last checked'}:{' '}
          <time dateTime={state.updatedAt.toISOString()}>
            {phtTimestampFormatter.format(state.updatedAt)}
          </time>{' '}
          · PHT
        </p>
      )}
      {state.omittedCount > 0 && (
        <div className="notice notice-info p-4 text-sm">
          <p className="mb-1 font-mono text-xs font-semibold uppercase tracking-[0.08em]">
            Incomplete listing
          </p>
          <p>
            Some source entries could not be displayed. Check the official site
            for the complete listing.
          </p>
        </div>
      )}
    </div>
  );
}

export default function Culture() {
  const { events, news, refresh } = useCityFeeds();
  const refreshing = events.loading || news.loading;
  const upcoming = events.items?.filter(
    event => event.end >= getPhilippineDate()
  );

  return (
    <>
      <SEO
        title="Culture and events"
        description="Upcoming events and latest updates loaded from the official Angeles City website."
      />
      <main id="main-content" className="flex-grow">
        <SubNav label="About Angeles sections" items={aboutSubNavItems} />
        <Section ground="paper" border="bottom" className="py-10 md:py-14">
          <Breadcrumbs className="mb-4" />
          <Heading>Culture and events</Heading>
          <Text size="lead" measure className="mb-6">
            Upcoming events and the latest city updates from the{' '}
            <a
              href={officialCityUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link inline-flex items-baseline gap-1"
            >
              official Angeles City website
              <ExternalLink
                className="inline size-3.5 shrink-0 self-center"
                aria-hidden="true"
              />
            </a>
            . For local history and places to visit, explore{' '}
            <Link to="/about" className="text-link">
              Angeles heritage
            </Link>
            .
          </Text>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={refresh}
              disabled={refreshing}
              className="action-button action-button-md action-button-ghost"
            >
              <RefreshCw className="size-4 shrink-0" aria-hidden="true" />
              {refreshing ? 'Refreshing…' : 'Refresh updates'}
            </button>
            <p className="text-sm text-ink-muted">
              Updates on page visit, every five minutes while visible, and when
              you return to this page.
            </p>
          </div>
        </Section>

        <Section ground="tint" border="bottom">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
                Live official calendar
              </p>
              <Heading level={2} className="mb-0">
                Upcoming events
              </Heading>
            </div>
            <a
              href={eventsPageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-[2px] text-sm font-semibold text-brand-600 no-underline transition-colors duration-150 hover:text-brand-700 hover:underline"
            >
              View the full city calendar
              <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <FeedStatus state={events} label="events" sourceUrl={eventsPageUrl} />

          {upcoming?.length === 0 && !events.error && !events.loading && (
            <div className="border border-rule bg-paper p-5">
              <p className="mb-1 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
                No upcoming events
              </p>
              <p className="text-sm text-ink-body">
                {events.omittedCount
                  ? 'No readable upcoming event entries are available.'
                  : 'No upcoming events are currently listed in the official city calendar.'}
              </p>
            </div>
          )}

          {upcoming && upcoming.length > 0 && (
            <ul className="divide-y divide-rule border-y border-rule">
              {upcoming.map(event => (
                <li key={event.id} className="py-5 break-words">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.08em] tabular-nums text-ink-muted">
                    <span className="border border-rule bg-paper px-1.5 py-0.5 text-ink">
                      {getEventStatus(event.start, event.end)}
                    </span>
                    {event.sourceStatus && (
                      <span>Source status: {event.sourceStatus}</span>
                    )}
                  </div>
                  <Heading level={3} className="mt-2.5 mb-2">
                    <a
                      href={event.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link inline-flex items-baseline gap-1.5"
                    >
                      <span>{event.title}</span>
                      <ExternalLink
                        className="inline size-4 shrink-0 self-center"
                        aria-hidden="true"
                      />
                    </a>
                  </Heading>
                  <p className="text-sm font-medium tabular-nums text-ink">
                    <time dateTime={event.start}>
                      {formatDate(event.start)}
                    </time>
                    {event.end !== event.start && (
                      <>
                        {' '}
                        –{' '}
                        <time dateTime={event.end}>
                          {formatDate(event.end)}
                        </time>
                      </>
                    )}
                  </p>
                  <p className="mt-1.5 text-sm tabular-nums text-ink-body">
                    {event.allDay
                      ? 'All day'
                      : event.startTime
                        ? `Starts at ${event.startTime}${event.timezone ? ` (${event.timezone}, as published)` : ' · time zone not provided'}`
                        : 'Time not provided in the city listing'}
                  </p>
                  <p className="mt-1 text-sm text-ink-muted">
                    {event.venue ?? 'Venue not provided in the city listing'}
                  </p>
                  <a
                    href={event.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex min-h-11 items-center gap-1.5 rounded-[2px] text-sm font-semibold text-brand-600 no-underline transition-colors duration-150 hover:text-brand-700 hover:underline"
                  >
                    View official event details
                    <ExternalLink
                      className="size-4 shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </Section>

        <Section ground="paper">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
                Live official news
              </p>
              <Heading level={2} className="mb-0">
                Latest city updates
              </Heading>
            </div>
            <a
              href={newsPageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-[2px] text-sm font-semibold text-brand-600 no-underline transition-colors duration-150 hover:text-brand-700 hover:underline"
            >
              More city news and announcements
              <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <FeedStatus state={news} label="news" sourceUrl={newsPageUrl} />

          {news.items?.length === 0 && !news.error && !news.loading && (
            <div className="border border-rule bg-paper-subtle p-5">
              <p className="mb-1 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
                No entries
              </p>
              <p className="text-sm text-ink-body">
                No news entries are currently available from the official site.
              </p>
            </div>
          )}

          {news.items && news.items.length > 0 && (
            <ul className="divide-y divide-rule border-y border-rule">
              {news.items.map(item => (
                <li key={item.id} className="py-5 break-words">
                  <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] tabular-nums text-ink-muted">
                    Published{' '}
                    <time dateTime={item.publishedOn}>
                      {formatDate(item.publishedOn)}
                    </time>{' '}
                    · Official news
                  </p>
                  <Heading level={3} className="mt-1.5 mb-1">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link inline-flex items-baseline gap-1.5"
                    >
                      <span>{item.title}</span>
                      <ExternalLink
                        className="inline size-4 shrink-0 self-center"
                        aria-hidden="true"
                      />
                    </a>
                  </Heading>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-[2px] text-sm font-semibold text-brand-600 no-underline transition-colors duration-150 hover:text-brand-700 hover:underline"
                  >
                    Read on the official city website
                    <ExternalLink
                      className="size-4 shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </Section>
      </main>
    </>
  );
}
