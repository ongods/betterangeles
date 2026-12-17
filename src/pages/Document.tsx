import { useEffect, useState } from 'react';
import { ArrowDown, ArrowLeft } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Link, useLocation, useParams } from 'react-router-dom';
import Section from '../components/ui/Section';
import Breadcrumbs, { type BreadcrumbItem } from '../components/ui/Breadcrumbs';
import { Heading } from '../components/ui/Heading';
import { Text } from '../components/ui/Text';
import SubNav, { type SubNavItem } from '../components/sections/SubNav';
import ServiceFacts from '../components/sections/ServiceFacts';
import SEO from '../components/SEO';
import {
  loadMarkdownContent,
  hasMarkdownContent,
  type MarkdownContent,
} from '../lib/markdownLoader';
import { createMarkdownComponents } from '../lib/markdownComponents';
import { getTypographyTheme } from '../lib/typographyThemes';
import {
  serviceCategories,
  governmentCategories,
  getCategorySubcategories,
  isNestedCategory,
  type Subcategory,
  type CategoryIndex,
} from '../data/yamlLoader';
import { hasServicePage } from '../data/serviceCatalog';
import {
  cityGuideSubNavItems,
  governmentSubNavItems,
} from '../data/navigation';
import { serviceResultsUrl } from '../lib/serviceResultsUrl';

interface DocumentProps {
  theme?: string;
  categoryType?: 'service' | 'government';
  categoryOverride?: string;
  slugOverride?: string;
}

const serviceSubNavItems: SubNavItem[] = [
  { label: 'All services', href: '/services' },
  ...serviceCategories.categories.map(item => ({
    label: item.category,
    href: `/services/${item.slug}`,
  })),
];

export default function Document({
  theme,
  categoryType,
  categoryOverride,
  slugOverride,
}: DocumentProps) {
  const params = useParams();
  const { state } = useLocation();
  const returnLink = serviceResultsUrl(state);
  const documentSlug = slugOverride ?? params.documentSlug;
  const category = categoryOverride ?? params.category;

  const [missingGuide, setMissingGuide] = useState<Subcategory | null>(null);
  const [markdownContent, setMarkdownContent] =
    useState<MarkdownContent | null>(null);
  const [nestedIndex, setNestedIndex] = useState<CategoryIndex | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const markdownComponents = createMarkdownComponents(
    getTypographyTheme(theme)
  );

  const [breadcrumbs, setBreadcrumbs] = useState<BreadcrumbItem[]>([
    { label: 'Home', href: '/' },
  ]);

  const subNav =
    categoryOverride === 'city-guide'
      ? { label: 'Contact and accessibility', items: cityGuideSubNavItems }
      : categoryType === 'government'
        ? { label: 'Government sections', items: governmentSubNavItems }
        : { label: 'Service categories', items: serviceSubNavItems };

  useEffect(() => {
    if (!documentSlug || !category || !categoryType) {
      setError('No document specified');
      setLoading(false);
      return;
    }

    const loadContent = async () => {
      try {
        setLoading(true);
        setError(null);
        setMissingGuide(null);
        setNestedIndex(null);
        setMarkdownContent(null);

        const isGovernment = categoryType === 'government';
        const categories = isGovernment
          ? governmentCategories.categories
          : serviceCategories.categories;
        const sectionLabel = isGovernment ? 'Government' : 'Services';
        const sectionHref = isGovernment ? '/government' : '/services';
        const categoryData = categories.find(c => c.slug === category);

        // If the slug maps to its own index, render it as a nested listing
        if (
          isNestedCategory(documentSlug) &&
          !hasMarkdownContent(documentSlug, category, categoryType)
        ) {
          const index = await getCategorySubcategories(documentSlug);
          setNestedIndex(index);
          setBreadcrumbs([
            { label: 'Home', href: '/' },
            { label: sectionLabel, href: sectionHref },
            {
              label: categoryData?.category ?? category,
              href: `${sectionHref}/${category}`,
            },
            {
              label: documentSlug,
            },
          ]);
          return;
        }

        if (!isGovernment && !hasServicePage(category, documentSlug)) {
          const index = await getCategorySubcategories(category);
          const listedPage = index.pages.find(
            page => page.slug === documentSlug
          );
          if (listedPage) {
            setMissingGuide(listedPage);
            return;
          }
        }

        const content = await loadMarkdownContent(
          documentSlug,
          category,
          categoryType
        );
        setMarkdownContent(content);

        if (categoryOverride === 'city-guide') {
          setBreadcrumbs([
            { label: 'Home', href: '/' },
            {
              label: content.title ?? documentSlug,
            },
          ]);
        } else {
          setBreadcrumbs([
            { label: 'Home', href: '/' },
            { label: sectionLabel, href: sectionHref },
            {
              label: categoryData?.category ?? category,
              href: `${sectionHref}/${category}`,
            },
            {
              label: content.title ?? documentSlug,
            },
          ]);
        }
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Failed to load document'
        );
      } finally {
        setLoading(false);
      }
    };

    void loadContent();
  }, [documentSlug, category, categoryType, categoryOverride]);

  if (loading) {
    return (
      <main id="main-content" className="flex-grow">
        <SubNav label={subNav.label} items={subNav.items} />
        <Section ground="paper" className="py-10 md:py-14">
          <div role="status" className="notice notice-info max-w-xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
              Loading
            </p>
            <p className="mt-1 text-sm text-ink">Loading document…</p>
          </div>
        </Section>
      </main>
    );
  }

  if (missingGuide) {
    return (
      <main id="main-content" className="flex-grow">
        <SEO title={missingGuide.name} />
        <SubNav label={subNav.label} items={subNav.items} />
        <Section ground="paper" className="py-10 md:py-14">
          <Breadcrumbs className="mb-6" />
          <Heading>{missingGuide.name}</Heading>
          <div className="notice notice-caution prose-links max-w-2xl">
            <p className="mb-3 text-base text-ink">
              A supported guide for this topic is not available yet. This does
              not mean the city does not offer the service.
            </p>
            <p className="text-sm">
              <Link to="/services">Search available guides</Link> or use{' '}
              <Link to="/contact">Contact &amp; Help</Link> to find official
              destinations and suggest a source.
            </p>
          </div>
        </Section>
      </main>
    );
  }

  if (error) {
    return (
      <main id="main-content" className="flex-grow">
        <SubNav label={subNav.label} items={subNav.items} />
        <Section ground="paper" className="py-10 md:py-14">
          <Breadcrumbs className="mb-6" />
          <Heading level={1}>Document not found</Heading>
          <div
            role="alert"
            className="notice notice-error prose-links max-w-2xl"
          >
            <p className="mb-1 font-mono text-xs font-semibold uppercase tracking-[0.08em]">
              Unable to load document
            </p>
            <p className="text-sm">{error}</p>
          </div>
        </Section>
      </main>
    );
  }

  if (nestedIndex) {
    const nestedPages: Subcategory[] = nestedIndex.pages;
    return (
      <>
        <SEO
          title={documentSlug}
          keywords={`${documentSlug}, government services, local government`}
        />
        <main id="main-content" className="flex-grow">
          <SubNav label={subNav.label} items={subNav.items} />
          <Section ground="paper" className="py-10 md:py-14">
            <Breadcrumbs className="mb-6" items={breadcrumbs} />
            <Heading level={1}>{nestedIndex.title ?? documentSlug}</Heading>
            {nestedIndex.description && (
              <Text size="lead" measure className="mb-6">
                {nestedIndex.description}
              </Text>
            )}
            <ul className="grid grid-cols-1 gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-3">
              {nestedPages.map((page, i) => (
                <li key={page.slug ?? i} className="bg-paper p-5">
                  <h2 className="font-display text-base font-semibold leading-[1.35] text-ink md:text-[1.0625rem]">
                    {page.name}
                  </h2>
                  {page.description && (
                    <p className="mt-2 text-sm leading-normal text-ink-muted">
                      {page.description}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </Section>
        </main>
      </>
    );
  }

  if (!markdownContent) {
    return null;
  }

  return (
    <>
      <SEO
        title={markdownContent.title || documentSlug}
        description={
          markdownContent.description ||
          `Government service information for ${documentSlug}`
        }
        keywords={`${documentSlug}, government services, public services, local government`}
      />
      <main id="main-content" className="flex-grow">
        <SubNav label={subNav.label} items={subNav.items} />
        <Section ground="paper" className="document-section py-10 md:py-14">
          <Breadcrumbs className="mb-6" items={breadcrumbs} />
          {categoryType === 'service' && returnLink && (
            <Link
              className="mb-5 inline-flex min-h-11 items-center gap-1.5 rounded-[2px] text-sm font-semibold text-brand-600 no-underline transition-colors duration-150 hover:text-brand-700 hover:underline"
              to={returnLink}
            >
              <ArrowLeft className="size-4 shrink-0" aria-hidden="true" />
              <span>Back to service results</span>
            </Link>
          )}
          {categoryType === 'service' && (
            <div className="mb-5 lg:hidden">
              <a
                href="#service-facts"
                className="flex min-h-11 items-center justify-between gap-3 border border-rule bg-paper-subtle px-4 py-2.5 text-sm font-semibold text-brand-600 no-underline transition-colors duration-150 hover:border-ink hover:text-brand-700"
              >
                <span>Jump to application summary &amp; official portal</span>
                <ArrowDown className="size-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          )}
          <div className="document-layout">
            <article className="markdown-content min-w-0">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={markdownComponents}
              >
                {markdownContent.content}
              </ReactMarkdown>
            </article>
            {categoryType === 'service' && (
              <aside className="min-w-0">
                <ServiceFacts serviceKey={`${category}/${documentSlug}`} />
              </aside>
            )}
          </div>
        </Section>
      </main>
    </>
  );
}
