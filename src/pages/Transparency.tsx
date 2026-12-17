import { ArrowRight } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { useUrlQueryParam } from '../hooks/useUrlQueryParam';
import Section from '../components/ui/Section';
import { Heading } from '../components/ui/Heading';
import { Text } from '../components/ui/Text';
import SourceLinks from '../components/ui/SourceLinks';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import SEO from '../components/SEO';
import {
  publicRecords,
  recordContexts,
  searchPublicRecords,
  formatRecordAmount,
} from '../data/transparency';

export default function Transparency() {
  const [params, setParams] = useSearchParams();
  const urlQuery = params.get('q') ?? '';
  const kind = params.get('kind') ?? '';
  const year = params.get('year') ?? '';

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const [query, setQuery] = useUrlQueryParam(urlQuery, value =>
    update('q', value)
  );
  const records = searchPublicRecords(query, kind, year);

  return (
    <>
      <SEO
        title="Transparency"
        description="Dated Angeles City financial records, procurement notices, project records, and documents with sources."
      />
      <main id="main-content" className="flex-grow">
        <Section ground="paper" border="bottom" className="py-10 md:py-12">
          <Breadcrumbs className="mb-4" />
          <Heading>Follow the public record</Heading>
          <Text size="lead" measure className="mb-0">
            Explore the available documents, financial reports, and project
            records for Angeles City. Every figure keeps its period, meaning,
            and source.
          </Text>
        </Section>

        <Section ground="tint" border="bottom">
          <div className="notice notice-caution mb-8">
            <p className="mb-1 font-mono text-xs font-semibold uppercase tracking-[0.08em]">
              Verification gap
            </p>
            <Heading level={2} className="mb-2 text-lg md:text-xl">
              Annual budget and audit documents are pending
            </Heading>
            <Text measure className="text-caution-ink">
              A complete approved annual budget, financial statements, and audit
              report have not been verified. The records below cannot establish
              total spending or current project completion.
            </Text>
          </div>

          <div className="search-panel mb-6 grid gap-5 md:grid-cols-[2fr_1fr_1fr]">
            <div>
              <label htmlFor="record-query">Search public records</label>
              <input
                id="record-query"
                type="search"
                value={query}
                onChange={event => setQuery(event.target.value)}
                placeholder="Project, notice, or document"
              />
            </div>
            <div>
              <label htmlFor="record-kind">Record type</label>
              <select
                id="record-kind"
                value={kind}
                onChange={event => update('kind', event.target.value)}
              >
                <option value="">All types</option>
                {[
                  'Budget',
                  'Revenue',
                  'Procurement',
                  'Project',
                  'Document',
                  'Audit',
                ].map(value => (
                  <option key={value}>{value}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="record-year">Reference year</label>
              <select
                id="record-year"
                value={year}
                onChange={event => update('year', event.target.value)}
              >
                <option value="">All years</option>
                {[
                  ...new Set(
                    publicRecords.map(item => recordContexts[item.id].year)
                  ),
                ]
                  .sort()
                  .reverse()
                  .map(value => (
                    <option key={value}>{value}</option>
                  ))}
              </select>
            </div>
          </div>

          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <p
              role="status"
              aria-live="polite"
              className="font-mono text-xs font-medium uppercase tracking-[0.08em] tabular-nums text-ink-muted"
            >
              {records.length} {records.length === 1 ? 'record' : 'records'}{' '}
              found
            </p>
            {(query || kind || year) && (
              <button
                type="button"
                className="action-button action-button-ghost"
                onClick={() => setParams({})}
              >
                Clear filters
              </button>
            )}
          </div>

          {!records.length && (
            <div className="notice notice-info">
              <p className="mb-1 font-mono text-xs font-semibold uppercase tracking-[0.08em]">
                No matches
              </p>
              <Heading level={2} className="mb-2 text-lg md:text-xl">
                No records match
              </Heading>
              <Text measure className="text-info-ink">
                Try a different search or clear the filters. Approved budget and
                audit documents are still awaiting verification.
              </Text>
            </div>
          )}

          {records.length > 0 && (
            <>
              <div className="border border-b-0 border-rule bg-paper-subtle px-4 py-3 font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
                <p>
                  Available records · Amounts describe different financial
                  measures and must not be added together
                </p>
                <p className="mt-1 text-ink sm:hidden">
                  Swipe table sideways to view all columns →
                </p>
              </div>
              <div
                className="table-scroll"
                role="region"
                aria-label="Public record table"
                tabIndex={0}
              >
                <table className="records-table">
                  <caption className="sr-only">
                    Available records · Amounts describe different financial
                    measures and must not be added together
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">Record</th>
                      <th scope="col">Period / date</th>
                      <th scope="col">Amount and type</th>
                      <th scope="col">Evidence</th>
                    </tr>
                  </thead>
                  <tbody>
                    {records.map(item => (
                      <tr key={item.id}>
                        <th scope="row">
                          <span className="mb-1.5 block font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
                            {item.kind}
                          </span>
                          <Link
                            to={`/transparency/${item.id}`}
                            className="text-link font-display text-base font-semibold"
                          >
                            {item.title}
                          </Link>
                        </th>
                        <td className="text-sm tabular-nums text-ink-body">
                          {item.referenceDate}
                        </td>
                        <td>
                          <span className="mb-1 block font-display text-base font-semibold tabular-nums text-ink">
                            {formatRecordAmount(item)}
                          </span>
                          <span className="block text-sm text-ink-muted">
                            {item.amountType ?? 'Document; no monetary figure'}
                          </span>
                        </td>
                        <td>
                          <span className="inline-block border border-rule bg-paper-subtle px-2 py-0.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
                            {item.evidence}
                          </span>
                          <SourceLinks ids={item.sourceIds} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </Section>

        <Section ground="paper">
          <div className="grid gap-10 md:grid-cols-2">
            <section>
              <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
                How to read figures
              </p>
              <Heading level={2}>Understanding the amounts</Heading>
              <Text measure>
                Revenue is money reported as collected. An approved budget for a
                contract (ABC) is a procurement ceiling. A reported project cost
                is not proof of a contract payment, disbursement, or audited
                final cost.
              </Text>
            </section>
            <section>
              <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
                Project tracking
              </p>
              <Heading level={2}>Project monitoring</Heading>
              <Text measure>
                Open a project record for its published location, agency,
                amount, and missing fields. Progress percentages will appear
                only when a dated monitoring source is available.
              </Text>
              <Link
                to="/map?layer=projects"
                className="mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-[2px] text-sm font-semibold text-brand-600 no-underline transition-colors duration-150 hover:text-brand-700 hover:underline"
              >
                Explore project locations
                <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </Link>
            </section>
          </div>
        </Section>
      </main>
    </>
  );
}
