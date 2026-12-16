import { ArrowRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import HeritageQuiz from '../components/sections/HeritageQuiz';
import SubNav from '../components/sections/SubNav';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { Heading } from '../components/ui/Heading';
import Section from '../components/ui/Section';
import SourceLinks from '../components/ui/SourceLinks';
import { Text } from '../components/ui/Text';
import { cityData, formatNumber } from '../data/cityData';
import { aboutSubNavItems } from '../data/navigation';

export default function About() {
  return (
    <>
      <SEO
        title="About Angeles"
        description="A sourced introduction to Angeles City, its population, barangays, and heritage."
      />
      <main id="main-content" className="flex-grow">
        <SubNav label="About Angeles sections" items={aboutSubNavItems} />
        <Section ground="paper" border="bottom" className="py-10 md:py-14">
          <Breadcrumbs className="mb-4" />
          <Heading>About Angeles</Heading>
          <Text size="lead" measure>
            Angeles is a highly urbanized city in Central Luzon, geographically
            in Pampanga and politically independent. Explore its communities and
            local heritage through the available source records.
          </Text>
          <SourceLinks ids={['doc20261028:S51']} />
        </Section>

        <Section ground="tint" border="bottom">
          <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
            PSA civic profile
          </p>
          <Heading level={2} className="mb-6">
            City profile
          </Heading>
          <dl className="grid gap-px border border-rule bg-rule sm:grid-cols-3">
            <div className="bg-paper p-5">
              <dt className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
                Population
              </dt>
              <dd className="mt-2 font-display text-[1.75rem] font-bold leading-[1.1] tracking-[-0.02em] tabular-nums text-ink md:text-[2.25rem]">
                {formatNumber(cityData.profile.population)}
              </dd>
              <dd className="mt-1.5 font-mono text-xs uppercase tracking-[0.08em] tabular-nums text-ink-muted">
                {cityData.profile.populationYear} POPCEN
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
                City PSGC
              </dt>
              <dd className="mt-2 font-display text-[1.75rem] font-bold leading-[1.1] tracking-[-0.02em] tabular-nums text-ink md:text-[2.25rem]">
                {cityData.profile.psgc}
              </dd>
              <dd className="mt-1.5 font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
                Geographic code
              </dd>
            </div>
          </dl>
          <SourceLinks ids={cityData.profile.sourceIds} />
          <p className="mt-2 text-sm tabular-nums text-ink-muted">
            Population reference year: 2024. Barangay list edition:{' '}
            {cityData.profile.barangayEdition}. These are dated source values.
          </p>
          <Link
            to="/government/barangays"
            className="mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-[2px] text-sm font-semibold text-brand-600 no-underline transition-colors duration-150 hover:text-brand-700 hover:underline"
          >
            Explore the 33 barangays
            <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
          </Link>
        </Section>

        <Section ground="paper" border="bottom">
          <div>
            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
              Historical milestones
            </p>
            <Heading level={2}>A brief history through its buildings</Heading>
            <Text measure>
              The city’s surviving buildings offer a window into local history.
              Holy Rosary Church was completed in{' '}
              <span className="tabular-nums">1896</span>. The former city hall,
              built in <span className="tabular-nums">1922</span>, later became
              Museo ning Angeles. At Pamintuan Mansion, the Museum of Philippine
              Social History opened in{' '}
              <span className="tabular-nums">2015</span>.
            </Text>
            <SourceLinks ids={['doc20261028:S34', 'doc20261028:S36']} />
            <p className="mt-2 text-sm text-ink-muted">
              These are selected documented milestones, rather than a complete
              city history.
            </p>
          </div>

          <div id="heritage" className="mt-12 border-t border-rule pt-10">
            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
              Documented sites
            </p>
            <Heading level={2}>Heritage places</Heading>
            <div className="notice notice-caution mb-6 max-w-[65ch] p-4 text-sm">
              <p className="mb-1 font-mono text-xs font-semibold uppercase tracking-[0.08em]">
                Unconfirmed visitor details
              </p>
              <p>
                These selected records introduce local history. Visitor hours,
                fees, and accessibility have not been confirmed; check with the
                venue before visiting.
              </p>
            </div>
            <div className="divide-y divide-rule border-y border-rule">
              {cityData.heritage.map(place => (
                <article key={place.id} id={place.id} className="py-5">
                  <Heading level={3} className="mb-2">
                    {place.name}
                  </Heading>
                  <Text measure>{place.summary}</Text>
                  <p className="mt-2 text-sm text-ink-muted">
                    Published location: {place.address}
                  </p>
                  <SourceLinks ids={place.sourceIds} />
                </article>
              ))}
            </div>
            <Link
              to="/culture"
              className="mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-[2px] text-sm font-semibold text-brand-600 no-underline transition-colors duration-150 hover:text-brand-700 hover:underline"
            >
              See current events and city updates
              <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </Section>

        <Section ground="tint">
          <div>
            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
              Kapampangan heritage
            </p>
            <Heading level={2}>
              Festivals, food, and Kapampangan heritage
            </Heading>
            <Text measure>
              The city tourism office traces the Sisig Festival to{' '}
              <span className="tabular-nums">2003</span> and describes Lucia
              Cunanan’s role in popularizing sizzling sisig. Festival history is
              distinct from this year’s event schedule; use the official
              calendar for upcoming dates.
            </Text>
            <SourceLinks ids={['doc20261028:S43']} />
            <Heading level={3} className="mt-8">
              Explore the Kapampangan language
            </Heading>
            <Text measure>
              Holy Angel University’s Center for Kapampangan Studies provides
              cultural research and language resources. Reviewed dictionary
              entries and Kulitan teaching materials are still being gathered
              for this guide.
            </Text>
            <div className="mt-4 flex flex-col items-start gap-1">
              <a
                href={cityData.sources['doc20261028:S37'].url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link inline-flex min-h-11 items-center gap-1.5 rounded-[2px] text-sm font-semibold"
              >
                Visit the Center for Kapampangan Studies
                <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={cityData.sources['doc20261028:S39'].url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link inline-flex min-h-11 items-center gap-1.5 rounded-[2px] text-sm font-semibold"
              >
                Explore its community-contributed translator
                <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <HeritageQuiz />
        </Section>
      </main>
    </>
  );
}
