import { ArrowLeft } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { Heading } from '../components/ui/Heading';
import { Text } from '../components/ui/Text';
import SourceLinks from '../components/ui/SourceLinks';
import SEO from '../components/SEO';
import {
  publicRecords,
  recordContexts,
  formatRecordAmount,
  procurementDeadline,
} from '../data/transparency';
import NotFound from './NotFound';

export default function RecordDetail() {
  const { id } = useParams();
  const record = publicRecords.find(item => item.id === id);
  if (!record) return <NotFound />;
  const context = recordContexts[record.id];

  return (
    <>
      <SEO title={record.title} description={record.summary} />
      <main id="main-content" className="flex-grow">
        <Section ground="paper" border="bottom" className="py-10 md:py-12">
          <Breadcrumbs
            className="mb-4"
            items={[
              { label: 'Home', href: '/' },
              { label: 'Transparency', href: '/transparency' },
              { label: record.title },
            ]}
          />
          <Heading className="max-w-4xl">{record.title}</Heading>
          <div className="mb-4 flex flex-wrap items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.08em]">
            <span className="border border-rule bg-paper-subtle px-2 py-0.5 text-ink">
              {record.kind}
            </span>
            <span className="border border-rule bg-paper-subtle px-2 py-0.5 text-ink-muted">
              {record.evidence}
            </span>
          </div>
          <Text size="lead" measure className="mb-0">
            {record.summary}
          </Text>
        </Section>

        <Section ground="tint" border="bottom">
          <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
            Record summary
          </p>
          <Heading level={2} className="mb-4">
            Key figures and period
          </Heading>
          <dl className="facts-grid border-t border-rule bg-paper px-5 sm:px-6">
            <div>
              <dt>Amount</dt>
              <dd className="font-display text-2xl font-semibold tabular-nums text-ink">
                {formatRecordAmount(record)}
              </dd>
            </div>
            <div>
              <dt>Amount type</dt>
              <dd>{record.amountType ?? 'Not applicable to this document'}</dd>
            </div>
            <div>
              <dt>Reference period</dt>
              <dd>{record.referenceDate}</dd>
            </div>
            <div>
              <dt>Source collection</dt>
              <dd>October 2026; see the individual source</dd>
            </div>
          </dl>

          {record.kind === 'Procurement' && (
            <section className="notice notice-caution mt-8">
              <p className="mb-1 font-mono text-xs font-semibold uppercase tracking-[0.08em]">
                Verification gap
              </p>
              <Heading level={2} className="mb-2 text-lg md:text-xl">
                Notice status
              </Heading>
              <Text measure className="text-caution-ink">
                Source-reported status: {context.sourceStatus ?? 'Not provided'}
                .
              </Text>
              <Text measure className="mt-2 text-caution-ink">
                {procurementDeadline(context)}. This does not establish an
                award, contract, expenditure, or construction progress.
              </Text>
            </section>
          )}

          {record.kind === 'Project' && (
            <section className="mt-10">
              <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
                Project details
              </p>
              <Heading level={2} className="mb-4">
                Project information
              </Heading>
              <dl className="facts-grid border-t border-rule bg-paper px-5 sm:px-6">
                {[
                  ['Published location', context.location],
                  ['Implementing agency', context.agency],
                  ['Funding', context.funding],
                  ['Contractor', context.contractor],
                  ['Start date', context.startDate],
                  ['End date', context.endDate],
                  [
                    'Physical progress',
                    record.progress === null ? null : `${record.progress}%`,
                  ],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value ?? 'Not confirmed in the available records'}</dd>
                  </div>
                ))}
              </dl>
              <Text measure className="mt-5 text-sm text-ink-muted">
                Procurement status and physical construction progress are
                recorded separately. An announcement or inauguration date does
                not establish a checked completion state.
              </Text>
            </section>
          )}
        </Section>

        <Section ground="paper">
          <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
            Provenance
          </p>
          <Heading level={2}>Read the source</Heading>
          {record.downloadUrl && (
            <p className="mb-4">
              <a
                href={record.downloadUrl}
                className="action-button action-button-ghost"
              >
                Read the saved PDF
              </a>
            </p>
          )}
          <SourceLinks ids={record.sourceIds} />
          <p className="mt-8">
            <Link
              to="/transparency"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-[2px] text-sm font-semibold text-brand-600 no-underline transition-colors duration-150 hover:text-brand-700 hover:underline"
            >
              <ArrowLeft className="size-4 shrink-0" aria-hidden="true" />
              Back to transparency records
            </Link>
          </p>
        </Section>
      </main>
    </>
  );
}
