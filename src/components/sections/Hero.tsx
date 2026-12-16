import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Heading } from '../ui/Heading';
import ServiceSearchForm from '../ui/ServiceSearchForm';
import { Text } from '../ui/Text';

const quickLinks = [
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
  [
    'Check City Hall schedule advice',
    '/government/departments/office-schedules',
  ],
] as const;

export default function Hero() {
  return (
    <section className="border-b border-brand-900 bg-brand-800 text-paper">
      <div className="civic-container grid gap-10 py-10 md:py-14 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
        <div>
          <Heading
            level={1}
            variant="hero"
            className="mb-4 max-w-2xl text-paper"
          >
            Find a city service and know what to bring
          </Heading>
          <Text size="lead" measure className="text-paper/90">
            Prepare for your visit, find the responsible office, and continue to
            the official portal when you’re ready.
          </Text>
          <ServiceSearchForm submitVariant="obsidian" />
          <div
            className="mt-5 flex flex-wrap items-center gap-2"
            aria-label="Suggested searches"
          >
            <span className="mr-1 font-mono text-xs font-medium uppercase tracking-[0.08em] text-paper/80">
              Popular:
            </span>
            {['Business permit', 'Health ID', 'Cedula', 'Civil registry'].map(
              term => (
                <Link
                  className="hero-chip"
                  to={
                    '/services?' + new URLSearchParams({ q: term }).toString()
                  }
                  key={term}
                >
                  {term}
                </Link>
              )
            )}
          </div>
        </div>
        <nav
          aria-label="Start here"
          className="rounded-none border border-paper/25 bg-obsidian/20 p-5 sm:p-6"
        >
          <h2 className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-paper/90">
            Start here
          </h2>
          <ul className="divide-y divide-paper/20 border-y border-paper/20">
            {quickLinks.map(([label, to]) => (
              <li key={to}>
                <Link className="hero-shortcut" to={to}>
                  <span>{label}</span>
                  <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <Link className="hero-all" to="/services">
            Browse all guides
            <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </section>
  );
}
