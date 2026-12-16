import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { Heading } from '../components/ui/Heading';
import Section from '../components/ui/Section';
import ServiceSearchForm from '../components/ui/ServiceSearchForm';
import { Text } from '../components/ui/Text';

const topTasks = [
  [
    'Start a business',
    '/services/business/apply-for-barangay-clearance-and-mayors-business-permits',
  ],
  [
    'Request civil documents',
    '/services/civil-documents/request-certified-civil-registry-documents',
  ],
  [
    'Apply for a health ID',
    '/services/health-services/apply-for-worker-health-certificate-cards',
  ],
  ['Find a barangay or school', '/directory'],
  ['Explore the interactive map', '/map'],
] as const;

const siteSections = [
  ['Return home', '/'],
  ['Browse all service guides', '/services'],
  ['City government offices', '/government/departments'],
  ['Public records & transparency', '/transparency'],
  ['Contact & help', '/contact'],
] as const;

export default function NotFound() {
  return (
    <main id="main-content" className="flex-grow">
      <SEO
        title="Page not found"
        description="This address does not have a published page. Search Angeles City service guides or jump to common resident tasks."
      />
      <Section ground="tint" border="bottom" className="py-10 md:py-14">
        <Heading level={1}>Page not found</Heading>
        <Text size="lead" measure>
          This address does not have a published page, or the record may have
          moved. Search service guides below or choose a common task.
        </Text>
        <div className="max-w-2xl">
          <ServiceSearchForm
            submitVariant="primary"
            inputId="not-found-service-query"
          />
        </div>
      </Section>

      <Section ground="paper">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
          <nav aria-label="Common resident tasks">
            <p className="mb-1.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
              Top tasks
            </p>
            <Heading level={2} className="mb-6">
              Common resident tasks
            </Heading>
            <ul className="divide-y divide-rule border-y border-rule">
              {topTasks.map(([label, to]) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="flex min-h-11 items-center justify-between gap-3 py-3 font-medium text-ink no-underline transition-colors duration-150 hover:bg-paper-subtle hover:text-brand-600"
                  >
                    <span>{label}</span>
                    <ArrowRight
                      className="size-4 shrink-0 text-brand-600"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Browse BetterAngeles">
            <p className="mb-1.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
              Site sections
            </p>
            <Heading level={2} className="mb-6">
              Browse BetterAngeles
            </Heading>
            <ul className="divide-y divide-rule border-y border-rule">
              {siteSections.map(([label, to]) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="flex min-h-11 items-center justify-between gap-3 py-3 font-medium text-ink no-underline transition-colors duration-150 hover:bg-paper-subtle hover:text-brand-600"
                  >
                    <span>{label}</span>
                    <ArrowRight
                      className="size-4 shrink-0 text-brand-600"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Section>
    </main>
  );
}
