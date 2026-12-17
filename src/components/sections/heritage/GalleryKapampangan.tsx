import { ExternalLink } from 'lucide-react';
import { cityData } from '../../../data/cityData';
import { Heading } from '../../ui/Heading';
import Section from '../../ui/Section';
import SourceLinks from '../../ui/SourceLinks';
import { Text } from '../../ui/Text';
import HeritageQuiz from '../HeritageQuiz';
import ExhibitFrame from './ExhibitFrame';
import TricolourAccent from './TricolourAccent';

export default function GalleryKapampangan() {
  return (
    <div>
      <TricolourAccent variant="rule" />
      <Section
        id="kapampangan-heritage"
        className="border-t border-heritage-rule bg-heritage-cream py-14 text-heritage-umber-body md:py-20"
      >
        <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-heritage-umber-muted">
          Gallery III · Kapampangan heritage
        </p>
        <Heading
          level={2}
          className="mb-10 text-[2rem] leading-[1.08] tracking-[-0.025em] text-heritage-umber md:text-[3rem]"
        >
          Festivals, food, and Kapampangan heritage
        </Heading>

        <div
          data-exhibition-reveal=""
          className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-10"
        >
          <ExhibitFrame
            label="Sisig Festival, Angeles City"
            aspect="4/3"
            surface="cream"
          />
          <div className="border-t border-heritage-rule pt-6 lg:border-t-0 lg:pt-0">
            <p
              aria-hidden="true"
              className="font-display text-[3rem] font-bold leading-none tracking-[-0.03em] tabular-nums text-heritage-umber md:text-[5rem]"
            >
              2003
            </p>
            <Heading level={3} className="mt-4 mb-3 text-heritage-umber">
              Sisig Festival history
            </Heading>
            <Text measure className="text-heritage-umber-body">
              The city tourism office traces the Sisig Festival to{' '}
              <span className="tabular-nums">2003</span> and describes Lucia
              Cunanan’s role in popularizing sizzling sisig. Festival history is
              distinct from this year’s event schedule; use the official
              calendar for upcoming dates.
            </Text>
            <SourceLinks
              ids={['doc20261028:S43']}
              className="text-heritage-umber-muted"
            />
          </div>
        </div>

        <div
          data-exhibition-reveal=""
          className="mt-12 border-t border-heritage-rule pt-10"
        >
          <p className="mb-2 font-mono text-xs font-medium uppercase tracking-[0.08em] text-heritage-umber-muted">
            Language and research
          </p>
          <Heading level={3} className="mb-3 text-heritage-umber">
            Explore the Kapampangan language
          </Heading>
          <Text measure className="text-heritage-umber-body">
            Holy Angel University’s Center for Kapampangan Studies provides
            cultural research and language resources. Reviewed dictionary
            entries and Kulitan teaching materials are still being gathered for
            this guide.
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
    </div>
  );
}
