import { ArrowRight, ExternalLink, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCityFeeds, type FeedState } from '../../hooks/useCityFeeds';
import { canFeatureEvent, getEventStatus } from '../../data/culture';
import { formatDate } from '../../data/cityData';
import { eventsPageUrl, newsPageUrl } from '../../lib/cityFeed';
import { Heading } from '../ui/Heading';
import Section from '../ui/Section';
import { Text } from '../ui/Text';

const phtTimestampFormatter = new Intl.DateTimeFormat('en-PH', {
  dateStyle: 'medium',
  timeStyle: 'short',
  timeZone: 'Asia/Manila',
});

function FeedNotice({
  state,
  url,
}: {
  state: FeedState<unknown>;
  url: string;
}) {
  return (
    <div className="mb-4 space-y-3">
      {state.loading && (
        <p
          role="status"
          aria-live="polite"
          className="border border-rule border-l-4 border-l-info-border bg-paper px-4 py-3 text-sm text-ink-body"
        >
          <span className="mr-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
            Live feed
          </span>
          Checking the official city website…
        </p>
      )}
      {state.error && (
        <div
          role="status"
          aria-live="polite"
          className="notice notice-caution p-4 text-sm"
        >
          <p className="mb-1 font-mono text-xs font-semibold uppercase tracking-[0.08em]">
            Feed unavailable
          </p>
          <p>
            The latest listing could not be checked.{' '}
            {state.items ? 'Showing the last successful update. ' : ''}
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link inline-flex items-baseline gap-1"
            >
              Check the official listing
              <ExternalLink
                className="inline size-3.5 shrink-0 self-center"
                aria-hidden="true"
              />
            </a>{' '}
            or use Refresh.
          </p>
        </div>
      )}
      {state.updatedAt && (
        <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] tabular-nums text-ink-muted">
          {state.error ? 'Last successful update' : 'Checked'}{' '}
          {phtTimestampFormatter.format(state.updatedAt)} · PHT
        </p>
      )}
      {state.omittedCount > 0 && (
        <p className="text-sm text-ink-muted">
          Some entries could not be read. Check the official listing for the
          complete calendar.
        </p>
      )}
    </div>
  );
}

export default function CityUpdates() {
  const { news, events, refresh } = useCityFeeds();
  const upcoming = events.items?.filter(event => canFeatureEvent(event));
  const isRefreshing = news.loading || events.loading;

  return (
    <Section ground="tint" border="bottom" id="city-updates">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 md:mb-8">
        <div>
          <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
            Live official feeds
          </p>
          <Heading level={2} className="mb-0">
            From the city
          </Heading>
        </div>
        <button
          type="button"
          className="action-button action-button-sm action-button-ghost"
          disabled={isRefreshing}
          onClick={refresh}
        >
          <RefreshCw className="size-3.5 shrink-0" aria-hidden="true" />
          {isRefreshing ? 'Checking feeds…' : 'Refresh updates'}
        </button>
      </div>

      <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
        <section>
          <Heading level={3} className="mb-3">
            Announcements & news
          </Heading>
          <div className="notice notice-info mb-5 p-4 text-sm">
            <p className="mb-1 font-mono text-xs font-semibold uppercase tracking-[0.08em]">
              Non-emergency feed
            </p>
            <p>
              No active alert has been verified for this guide. The dated news
              below is not an emergency alert feed.
            </p>
          </div>
          <FeedNotice state={news} url={newsPageUrl} />
          {news.items?.length === 0 && !news.error && !news.loading && (
            <div className="border border-rule bg-paper p-5 text-sm text-ink-body">
              <p className="mb-1 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
                No entries
              </p>
              <p>No news entries are currently available.</p>
            </div>
          )}
          {news.items && news.items.length > 0 && (
            <ul className="divide-y divide-rule border-y border-rule">
              {news.items.map(item => (
                <li key={item.id} className="py-4">
                  <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] tabular-nums text-ink-muted">
                    Published {formatDate(item.publishedOn)} · Official news
                  </p>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 flex items-start justify-between gap-3 rounded-[2px] font-display text-base font-semibold leading-[1.35] text-ink no-underline transition-colors duration-150 hover:text-brand-600 hover:underline"
                  >
                    <span>{item.title}</span>
                    <ExternalLink
                      className="mt-0.5 size-4 shrink-0 text-brand-600"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          )}
          <a
            href={newsPageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-[2px] text-sm font-semibold text-brand-600 no-underline transition-colors duration-150 hover:text-brand-700 hover:underline"
          >
            Official news and announcements
            <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
          </a>
        </section>

        <section>
          <Heading level={3} className="mb-3">
            Upcoming events
          </Heading>
          <Text size="sm" className="mb-4 text-ink-muted">
            Scheduled dates from the official calendar. Check the event page for
            changes before making plans.
          </Text>
          <FeedNotice state={events} url={eventsPageUrl} />
          {upcoming?.length === 0 && !events.error && !events.loading && (
            <div className="border border-rule bg-paper p-5">
              <p className="mb-1 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
                No upcoming events
              </p>
              <p className="text-sm text-ink-body">
                No upcoming events are currently listed in the official
                calendar.
              </p>
              <Link
                to="/about#heritage"
                className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-[2px] text-sm font-semibold text-brand-600 no-underline transition-colors duration-150 hover:text-brand-700 hover:underline"
              >
                Explore heritage places while you’re here
                <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          )}
          {upcoming && upcoming.length > 0 && (
            <ul className="divide-y divide-rule border-y border-rule">
              {upcoming.slice(0, 3).map(event => (
                <li key={event.id} className="py-4">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.08em] tabular-nums text-ink-muted">
                    <span>{formatDate(event.start)}</span>
                    <span className="border border-rule bg-paper px-1.5 py-0.5 text-ink">
                      {getEventStatus(event.start, event.end)}
                    </span>
                    {event.sourceStatus && <span>· {event.sourceStatus}</span>}
                  </div>
                  <a
                    href={event.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 flex items-start justify-between gap-3 rounded-[2px] font-display text-base font-semibold leading-[1.35] text-ink no-underline transition-colors duration-150 hover:text-brand-600 hover:underline"
                  >
                    <span>{event.title}</span>
                    <ExternalLink
                      className="mt-0.5 size-4 shrink-0 text-brand-600"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          )}
          <Link
            to="/culture"
            className="mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-[2px] text-sm font-semibold text-brand-600 no-underline transition-colors duration-150 hover:text-brand-700 hover:underline"
          >
            All events and city updates
            <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
          </Link>
        </section>
      </div>
    </Section>
  );
}
