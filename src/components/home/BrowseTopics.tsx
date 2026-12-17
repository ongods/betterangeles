import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  FileText,
  GraduationCap,
  HandHeart,
  HeartPulse,
  House,
  Receipt,
  Trash2,
} from 'lucide-react';
import Section from '../ui/Section';
import { Heading } from '../ui/Heading';
import { serviceCategories } from '../../data/yamlLoader';
import { useServiceCatalog } from '../../hooks/useServiceCatalog';

const featuredTopics = [
  ['civil-documents', FileText],
  ['business', Building2],
  ['health-services', HeartPulse],
  ['taxes-fees', Receipt],
  ['social-welfare', HandHeart],
  ['education', GraduationCap],
  ['housing-land-use', House],
  ['garbage-waste-disposal', Trash2],
] as const;

const commonSituations = [
  [
    'Starting a business',
    '/services/business/apply-for-barangay-clearance-and-mayors-business-permits',
  ],
  [
    'Civil documents',
    '/services/civil-documents/request-certified-civil-registry-documents',
  ],
  [
    'Worker health ID',
    '/services/health-services/apply-for-worker-health-certificate-cards',
  ],
  [
    'Senior & PWD support',
    '/services/social-welfare/apply-for-senior-citizen-solo-parent-or-pwd-assistance',
  ],
  ['City Hall schedules', '/government/departments/office-schedules'],
] as const;

export default function BrowseTopics() {
  const { entries } = useServiceCatalog();

  return (
    <Section ground="paper" border="bottom">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 md:mb-8">
        <div>
          <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
            Services
          </p>
          <Heading level={2} className="mb-0">
            Browse city services
          </Heading>
        </div>
        <Link
          className="inline-flex min-h-11 items-center gap-1.5 rounded-[2px] text-sm font-semibold text-brand-600 no-underline transition-colors duration-150 hover:text-brand-700 hover:underline"
          to="/services"
        >
          All service topics
          <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
        </Link>
      </div>

      <ul className="grid grid-cols-1 gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
        {featuredTopics.map(([slug, Icon]) => {
          const topic = serviceCategories.categories.find(
            item => item.slug === slug
          );
          if (!topic) return null;
          const count = entries?.filter(
            entry => entry.available && entry.categorySlug === slug
          ).length;

          return (
            <li key={slug} className="bg-paper">
              <Link className="topic-card" to={`/services/${slug}`}>
                <span className="flex w-full items-center justify-between gap-2">
                  <Icon
                    className="size-5 shrink-0 text-brand-600"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs font-medium uppercase tracking-[0.08em] tabular-nums text-ink-muted">
                    {count !== undefined
                      ? `${String(count).padStart(2, '0')} ${count === 1 ? 'guide' : 'guides'}`
                      : 'Guides'}
                  </span>
                </span>
                <span className="font-display text-base font-semibold leading-[1.35] text-ink">
                  {topic.category}
                </span>
                <span className="line-clamp-2 text-sm leading-normal text-ink-muted">
                  {topic.description}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="mt-8 border-y border-rule py-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
            Common situations
          </span>
          <ul className="flex flex-wrap items-center gap-2">
            {commonSituations.map(([label, to]) => (
              <li key={to}>
                <Link
                  to={to}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-[2px] border border-control-border bg-paper px-3 text-sm font-medium text-ink no-underline transition-colors duration-150 hover:border-ink hover:bg-paper-subtle"
                >
                  <span>{label}</span>
                  <ArrowRight
                    className="size-3.5 shrink-0 text-brand-600"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
