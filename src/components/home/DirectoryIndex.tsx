import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Heading } from '../ui/Heading';
import Section from '../ui/Section';
import { Text } from '../ui/Text';

const directorySections = [
  {
    eyebrow: 'Government',
    title: 'Departments & offices',
    summary:
      'Executive and council records, with source dates and office schedule advice.',
    cta: 'Explore government information',
    to: '/government/departments',
  },
  {
    eyebrow: 'Transparency',
    title: 'Public records',
    summary:
      'Available charter documents, reported financial figures, and project records.',
    cta: 'Browse transparency records',
    to: '/transparency',
  },
  {
    eyebrow: 'Culture & events',
    title: 'Heritage & calendar',
    summary:
      'Discover local heritage and see current events and updates from the official city website.',
    cta: 'See events and city updates',
    to: '/culture',
  },
] as const;

export default function DirectoryIndex() {
  return (
    <Section ground="paper">
      <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
        Directory index
      </p>
      <Heading level={2} className="mb-6 md:mb-8">
        Explore city sections
      </Heading>
      <div className="grid grid-cols-1 gap-px border border-rule bg-rule md:grid-cols-3">
        {directorySections.map(item => (
          <article
            key={item.to}
            className="flex flex-col justify-between bg-paper p-6"
          >
            <div>
              <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
                {item.eyebrow}
              </p>
              <Heading level={3} className="mb-2">
                {item.title}
              </Heading>
              <Text size="sm" className="mb-5 text-ink-muted">
                {item.summary}
              </Text>
            </div>
            <Link
              to={item.to}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-[2px] text-sm font-semibold text-brand-600 no-underline transition-colors duration-150 hover:text-brand-700 hover:underline"
            >
              <span>{item.cta}</span>
              <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
    </Section>
  );
}
