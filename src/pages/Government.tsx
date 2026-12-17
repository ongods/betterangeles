import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import Section from '../components/ui/Section';
import { Heading } from '../components/ui/Heading';
import { Text } from '../components/ui/Text';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import SubNav from '../components/sections/SubNav';
import SEO from '../components/SEO';
import {
  governmentCategories,
  getCategorySubcategories,
  type CategoryIndex,
} from '../data/yamlLoader';
import NotFound from './NotFound';
import { cityData } from '../data/cityData';
import { governmentSubNavItems } from '../data/navigation';
import SourceLinks from '../components/ui/SourceLinks';

const sections = [
  {
    eyebrow: 'Executive',
    title: 'Executive Branch',
    href: '/government/departments/executive',
    description:
      'Published mayor and vice-mayor information, with dates and source limits.',
  },
  {
    eyebrow: 'Legislative',
    title: 'Legislative Branch',
    href: '/government/departments/legislative',
    description:
      'Read the sourced council roster and compare the dated records.',
  },
  {
    eyebrow: 'Directory',
    title: 'Key Departments',
    href: '/directory?type=City+office',
    description:
      'Find the available office records and published contact details.',
  },
  {
    eyebrow: '33 Barangays',
    title: 'Barangay Directory',
    href: '/government/barangays',
    description:
      'All 33 barangays, PSGC identifiers, 2024 census counts, and qualified official records.',
  },
  {
    eyebrow: 'Charter',
    title: 'Citizen’s Charter',
    href: '/transparency/ebpls-charter',
    description:
      'Read the available eBPLS charter. Its scope is business permits; it does not cover every city office.',
  },
  {
    eyebrow: 'Schedule',
    title: 'Office Schedules',
    href: '/government/departments/office-schedules',
    description:
      'City Hall compressed workweek guidance and department schedule notes.',
  },
];

export default function Government() {
  const { category } = useParams();
  const [index, setIndex] = useState<CategoryIndex | null>(null);
  const [failed, setFailed] = useState(false);

  const categoryData = governmentCategories.categories.find(
    item => item.slug === category
  );

  useEffect(() => {
    if (!category) return;
    let active = true;
    getCategorySubcategories(category)
      .then(result => {
        if (active) setIndex(result);
      })
      .catch(() => {
        if (active) setFailed(true);
      });
    return () => {
      active = false;
    };
  }, [category]);

  if (category && !categoryData) return <NotFound />;

  const title = categoryData?.category ?? 'Government information';

  return (
    <>
      <SEO
        title={title}
        description="Angeles City government records, source dates, and guidance for using BetterAngeles."
      />
      <main id="main-content" className="flex-grow">
        <SubNav label="Government sections" items={governmentSubNavItems} />

        <Section ground="paper" border="bottom" className="py-10 md:py-12">
          <Breadcrumbs className="mb-4" />
          <Heading>{title}</Heading>
          <Text size="lead" measure className="mb-0">
            {categoryData?.description ??
              'Explore the available government information. Records retain their source dates and may not establish current appointments or hours.'}
          </Text>
        </Section>

        {!category ? (
          <>
            <Section ground="tint" border="bottom">
              <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
                Government sections
              </p>
              <Heading level={2} className="mb-6">
                Explore government records
              </Heading>
              <ul className="grid grid-cols-1 gap-px border border-rule bg-rule md:grid-cols-2 lg:grid-cols-3">
                {sections.map(item => (
                  <li key={item.href} className="bg-paper">
                    <Link to={item.href} className="topic-card justify-between">
                      <div className="w-full">
                        <span className="mb-2 block font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
                          {item.eyebrow}
                        </span>
                        <h3 className="mb-2 font-display text-base font-semibold leading-[1.35] text-ink md:text-[1.0625rem]">
                          {item.title}
                        </h3>
                        <p className="text-sm leading-normal text-ink-muted">
                          {item.description}
                        </p>
                      </div>
                      <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600">
                        Open section
                        <ArrowRight
                          className="size-4 shrink-0"
                          aria-hidden="true"
                        />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Section>

            <Section ground="paper">
              <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
                Published office records
              </p>
              <Heading level={2}>Published office contacts</Heading>
              <Text measure className="mb-6">
                These records combine October 2026 baseline collections and
                December 2026 research updates. Each card cites its dated
                sources; confirm current staff, working lines, locations, and
                hours with the office. They are not a verified current hotline
                directory.
              </Text>
              <div className="grid grid-cols-1 gap-px border border-rule bg-rule md:grid-cols-2">
                {cityData.offices.map(office => (
                  <article key={office.id} className="bg-paper p-5 sm:p-6">
                    <Heading
                      level={3}
                      className="mb-2 text-base md:text-[1.0625rem]"
                    >
                      <Link
                        to={`/directory/city-office/${office.id}`}
                        className="text-link"
                      >
                        {office.name}
                      </Link>
                    </Heading>
                    <p className="text-sm leading-relaxed text-ink-body">
                      {office.details}
                    </p>
                    <SourceLinks ids={office.sourceIds} />
                  </article>
                ))}
              </div>
              <p className="mt-6">
                <Link
                  to="/government/departments/office-schedules"
                  className="text-link inline-flex items-center gap-1.5 text-sm font-semibold"
                >
                  <span>Check dated City Hall schedule advice</span>
                  <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                </Link>
              </p>
            </Section>
          </>
        ) : (
          <Section ground="tint">
            {failed ? (
              <div role="alert" className="notice notice-error">
                <Heading level={2} className="mb-2 text-lg md:text-xl">
                  Section could not be loaded
                </Heading>
                <Text>
                  This section could not be loaded. Reload the page to try
                  again.
                </Text>
              </div>
            ) : !index ? (
              <div role="status" className="notice notice-info">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
                  Loading
                </p>
                <p className="mt-1 text-sm text-ink">
                  Loading government information…
                </p>
              </div>
            ) : index.pages.length === 0 ? (
              <div className="notice notice-info prose-links">
                <Heading level={2} className="mb-2 text-lg md:text-xl">
                  Information is not available yet
                </Heading>
                <Text>
                  This section has no supported pages.{' '}
                  <Link to="/government">
                    Browse available government information
                  </Link>
                  .
                </Text>
              </div>
            ) : (
              <ul className="grid grid-cols-1 gap-px border border-rule bg-rule md:grid-cols-2">
                {index.pages.map(page => (
                  <li key={page.slug} className="bg-paper">
                    <Link
                      to={`/government/${category}/${page.slug}`}
                      className="topic-card justify-between"
                    >
                      <div className="w-full">
                        <span className="mb-2 block font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
                          {title}
                        </span>
                        <h2 className="mb-2 font-display text-base font-semibold leading-[1.35] text-ink md:text-[1.0625rem]">
                          {page.name}
                        </h2>
                        <p className="text-sm leading-normal text-ink-muted">
                          {page.description}
                        </p>
                      </div>
                      <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600">
                        Read record
                        <ArrowRight
                          className="size-4 shrink-0"
                          aria-hidden="true"
                        />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Section>
        )}
      </main>
    </>
  );
}
