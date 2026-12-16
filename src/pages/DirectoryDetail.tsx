import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { Heading } from '../components/ui/Heading';
import { Text } from '../components/ui/Text';
import SourceLinks from '../components/ui/SourceLinks';
import SubNav from '../components/sections/SubNav';
import SEO from '../components/SEO';
import { directoryEntries, directoryHref } from '../data/directory';
import { cityData, formatNumber } from '../data/cityData';
import officials from '../../content/site/barangay-officials.json';
import { contactText } from '../lib/contacts';
import NotFound from './NotFound';

const directorySubNavItems = [
  { label: 'Overview', href: '/government' },
  { label: 'Departments', href: '/government/departments' },
  { label: 'Barangays', href: '/government/barangays' },
  { label: 'City directory', href: '/directory' },
];

export default function DirectoryDetail({
  barangay = false,
}: {
  barangay?: boolean;
}) {
  const { id, type } = useParams();
  const entry = directoryEntries.find(
    item =>
      item.id === id &&
      (barangay
        ? item.type === 'Barangay'
        : directoryHref(item) === `/directory/${type}/${id}`)
  );
  if (!entry) return <NotFound />;

  const record = barangay
    ? cityData.barangays.find(item => item.id === id)
    : undefined;
  const official = barangay
    ? officials.find(item => item.barangayId === id)
    : undefined;

  return (
    <>
      <SEO title={entry.name} description={entry.details} />
      <main id="main-content" className="flex-grow">
        <SubNav label="Government sections" items={directorySubNavItems} />

        <Section ground="paper" border="bottom" className="py-10 md:py-12">
          <Breadcrumbs
            className="mb-4"
            items={[
              { label: 'Home', href: '/' },
              {
                label: barangay ? 'Government' : 'City directory',
                href: barangay ? '/government' : '/directory',
              },
              ...(barangay
                ? [{ label: 'Barangays', href: '/government/barangays' }]
                : []),
              { label: entry.name },
            ]}
          />
          <Heading>{entry.name}</Heading>
          <p className="mb-4 inline-block border border-rule bg-paper-subtle px-2 py-0.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
            {entry.type}
          </p>
          <Text size="lead" measure className="mb-0">
            {entry.details}
          </Text>
        </Section>

        <Section ground="tint" border="bottom">
          {record && (
            <div className="mb-8">
              <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
                Census & identifiers
              </p>
              <Heading level={2} className="mb-4">
                Barangay profile
              </Heading>
              <dl className="facts-grid border-t border-rule bg-paper px-5 sm:px-6">
                <div>
                  <dt>PSGC identifier</dt>
                  <dd className="font-mono tabular-nums">{record.id}</dd>
                </div>
                <div>
                  <dt>2024 census population</dt>
                  <dd className="font-display text-xl font-semibold tabular-nums text-ink">
                    {formatNumber(record.population)} people
                  </dd>
                </div>
                <div>
                  <dt>Barangay list edition</dt>
                  <dd>31 July 2025</dd>
                </div>
                <div>
                  <dt>Hall address and coordinates</dt>
                  <dd>Not verified</dd>
                </div>
              </dl>
            </div>
          )}

          <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
            Provenance
          </p>
          <SourceLinks ids={entry.sourceIds} />
          <p className="mt-3 font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
            Source extraction: 28 October 2026
          </p>
          <Text measure className="mt-1 text-sm text-ink-muted">
            Source-specific school years and older records retain their stated
            dates.
          </Text>

          {official && (
            <section className="mt-10 border-t border-rule pt-8">
              <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
                Directory transcription
              </p>
              <Heading level={2}>Published barangay official record</Heading>
              <div className="notice notice-caution mb-6">
                <p className="mb-1 font-mono text-xs font-semibold uppercase tracking-[0.08em]">
                  Unverified currency
                </p>
                <Text measure className="text-caution-ink">
                  This is a dated directory transcription. The original
                  workbook’s issuer and publication date are unconfirmed.
                  Current appointments, number ownership, and working telephone
                  lines have not been independently checked.
                </Text>
              </div>
              <dl className="facts-grid border-t border-rule bg-paper px-5 sm:px-6">
                <div>
                  <dt>Role</dt>
                  <dd>{official.role}</dd>
                </div>
                <div>
                  <dt>Name as published</dt>
                  <dd>{official.name}</dd>
                </div>
                <div>
                  <dt>Term as published</dt>
                  <dd>{official.term}</dd>
                </div>
                <div>
                  <dt>Directory telephone on captain row</dt>
                  <dd>{contactText(official.rawContact)}</dd>
                </div>
              </dl>
              <Text measure className="mt-4 text-sm text-ink-muted">
                The column is “BARANGAY TEL NO”; it does not establish a
                personal or direct captain number. Original value:{' '}
                {official.rawContact}. Worksheet: Sheet1, row{' '}
                {official.sourceRow}.
              </Text>
              <p className="mt-4 text-sm">
                <a
                  href="https://docs.google.com/document/d/12tTdNNL5tomBFAQpSoRla_LjOb9UhHoAcyCg9y-Vf00/edit?tab=t.c9b8ncio4f4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link inline-flex items-baseline gap-1"
                >
                  Source transcription (S56), collected 28 October 2026
                  <ExternalLink
                    className="inline size-3.5 shrink-0 self-center"
                    aria-hidden="true"
                  />
                </a>
              </p>
              <Text measure className="mt-3 text-sm text-ink-muted">
                The linked{' '}
                <a
                  href={`https://docs.google.com/spreadsheets/d/1AA9nh2UkN5MKepza8cnmH9YuoGOEos9w5Q9zMezwsZk/edit#gid=1688846622&range=A${official.sourceRow}:L${official.sourceRow}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link inline-flex items-baseline gap-1"
                >
                  officials worksheet row
                  <ExternalLink
                    className="inline size-3.5 shrink-0 self-center"
                    aria-hidden="true"
                  />
                </a>{' '}
                was compared with this transcription on 19 November 2026. This
                confirms the transcription, not the current appointment or
                telephone service.
              </Text>
            </section>
          )}
        </Section>

        <Section ground="paper">
          <div className="flex flex-wrap items-center gap-6">
            <Link
              to={barangay ? '/government/barangays' : '/directory'}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-[2px] text-sm font-semibold text-brand-600 no-underline transition-colors duration-150 hover:text-brand-700 hover:underline"
            >
              <ArrowLeft className="size-4 shrink-0" aria-hidden="true" />
              Back to directory
            </Link>
            <Link
              to={`/map?q=${encodeURIComponent(entry.name)}`}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-[2px] text-sm font-semibold text-brand-600 no-underline transition-colors duration-150 hover:text-brand-700 hover:underline"
            >
              Check map availability
              <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-[2px] text-sm font-semibold text-brand-600 no-underline transition-colors duration-150 hover:text-brand-700 hover:underline"
            >
              Help with official contacts
              <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </Section>
      </main>
    </>
  );
}
