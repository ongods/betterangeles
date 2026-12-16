import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { publicRecords } from '../../data/transparency';
import { Heading } from '../ui/Heading';
import Section from '../ui/Section';
import { Text } from '../ui/Text';

export default function ProjectsHeritage() {
  const projects = publicRecords.filter(item => item.kind === 'Project');

  return (
    <Section ground="tint" border="bottom">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
        <section>
          <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
            Transparency
          </p>
          <Heading level={2} className="mb-3">
            Documented city projects
          </Heading>
          <div className="notice notice-caution mb-5 p-4 text-sm">
            <p className="mb-1 font-mono text-xs font-semibold uppercase tracking-[0.08em]">
              Dated records
            </p>
            <p>Dated reports; current construction progress is unverified.</p>
          </div>
          <ul className="divide-y divide-rule border-y border-rule">
            {projects.map(item => (
              <li key={item.id} className="py-4">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] tabular-nums text-ink-muted">
                  {item.evidence} · {item.referenceDate}
                </p>
                <Link
                  to={`/transparency/${item.id}`}
                  className="mt-1.5 flex items-start justify-between gap-3 rounded-[2px] font-display text-base font-semibold leading-[1.35] text-ink no-underline transition-colors duration-150 hover:text-brand-600 hover:underline"
                >
                  <span>{item.title}</span>
                  <ArrowRight
                    className="mt-0.5 size-4 shrink-0 text-brand-600"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
          <Link
            to="/transparency"
            className="mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-[2px] text-sm font-semibold text-brand-600 no-underline transition-colors duration-150 hover:text-brand-700 hover:underline"
          >
            Browse all transparency records
            <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
          </Link>
        </section>

        <section>
          <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
            Culture & heritage
          </p>
          <Heading level={2} className="mb-3">
            A city with stories to tell
          </Heading>
          <Text measure className="mb-6">
            From the old city hall at Museo ning Angeles to the Museum of
            Philippine Social History at Pamintuan Mansion, explore places that
            hold the city’s history.
          </Text>
          <div className="divide-y divide-rule border border-rule bg-paper">
            <Link
              to="/about#heritage"
              className="flex min-h-12 items-center justify-between gap-3 px-5 py-3.5 font-display text-base font-semibold text-ink no-underline transition-colors duration-150 hover:bg-brand-50/40 hover:text-brand-600"
            >
              <span>Explore heritage places</span>
              <ArrowRight
                className="size-4 shrink-0 text-brand-600"
                aria-hidden="true"
              />
            </Link>
            <Link
              to="/about#heritage-quiz"
              className="flex min-h-12 items-center justify-between gap-3 px-5 py-3.5 font-display text-base font-semibold text-ink no-underline transition-colors duration-150 hover:bg-brand-50/40 hover:text-brand-600"
            >
              <span>Take the Angeles heritage quiz</span>
              <ArrowRight
                className="size-4 shrink-0 text-brand-600"
                aria-hidden="true"
              />
            </Link>
          </div>
        </section>
      </div>
    </Section>
  );
}
