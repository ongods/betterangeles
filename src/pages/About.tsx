import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import HeritageExhibition from '../components/sections/heritage/HeritageExhibition';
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

        <Section ground="tint">
          <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
            PSA civic profile
          </p>
          <Heading level={2} className="mb-6">
            City profile
          </Heading>
          <dl className="grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-3">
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
            <div className="bg-paper p-5 sm:col-span-2 lg:col-span-1">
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

        <HeritageExhibition />

        <Section
          id="after-exhibition"
          ground="paper"
          border="top"
          className="py-10 md:py-12"
        >
          <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
            Next steps
          </p>
          <Heading level={2} className="mb-3">
            Continue exploring Angeles
          </Heading>
          <Text measure className="mb-5">
            Check upcoming official city events and news, or locate documented
            heritage sites on the interactive map.
          </Text>
          <div className="flex flex-wrap gap-6">
            <Link
              to="/culture"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-[2px] text-sm font-semibold text-brand-600 no-underline transition-colors duration-150 hover:text-brand-700 hover:underline"
            >
              Culture and events
              <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </Link>
            <Link
              to="/map"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-[2px] text-sm font-semibold text-brand-600 no-underline transition-colors duration-150 hover:text-brand-700 hover:underline"
            >
              Interactive map
              <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </Section>
      </main>
    </>
  );
}
