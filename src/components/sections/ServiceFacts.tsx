import { ChevronDown, ExternalLink } from 'lucide-react';
import { Heading } from '../ui/Heading';
import SourceLinks from '../ui/SourceLinks';
import { serviceMetadata } from '../../data/serviceMetadata';

const isExternalUrl = (url: string) => /^https?:\/\//i.test(url);

export default function ServiceFacts({ serviceKey }: { serviceKey: string }) {
  const metadata = serviceMetadata[serviceKey];
  const details = metadata?.details;
  const unknown = 'Not confirmed. Check with the responsible office.';

  return (
    <section
      id="service-facts"
      className="service-facts mb-8"
      aria-label="Plan your application"
    >
      <p className="mb-1 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
        Official service summary
      </p>
      <Heading level={2} className="mb-5 text-xl md:text-2xl">
        Plan your application
      </Heading>
      {metadata?.onlineUrl && (
        <a
          className="action-button mb-6 w-full justify-between"
          href={metadata.onlineUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>
            {serviceKey.startsWith('business/')
              ? 'Open official eBPLS'
              : 'Open official Health ID portal'}
          </span>
          <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
        </a>
      )}
      <dl className="facts-grid border-t border-rule">
        {[
          ['Who may apply', details?.eligibility],
          ['Responsible office', metadata?.office],
          [
            'Access',
            metadata?.access
              ?.map(mode =>
                mode === 'online'
                  ? 'Online application or appointment'
                  : 'Walk-in (dated guide)'
              )
              .join(', '),
          ],
          ['Fees', details?.fees],
          ['Processing time', details?.processingTime],
          ['Office location', details?.location],
          ['Published contacts', details?.contacts],
          ['Current office hours', details?.hours],
        ].map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd className="text-sm leading-relaxed">{value ?? unknown}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-5 text-sm leading-relaxed text-ink-muted">
        {details?.referenceDate ??
          'Consult the dated requirements, steps, fees, and sources in the guide below. Current arrangements may differ.'}
      </p>
      {details && (
        <>
          <SourceLinks ids={details.sourceIds} />
          <div className="mt-6 border-t border-rule pt-5">
            <Heading level={3} className="mb-2 text-base md:text-lg">
              Downloadable forms
            </Heading>
            {details.forms.length ? (
              <ul className="space-y-2">
                {details.forms.map(form => (
                  <li key={form.url}>
                    {isExternalUrl(form.url) ? (
                      <a
                        href={form.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-link inline-flex items-baseline gap-1 text-sm font-medium"
                      >
                        {form.title}
                        <ExternalLink
                          className="inline size-3.5 shrink-0 self-center"
                          aria-hidden="true"
                        />
                      </a>
                    ) : (
                      <a
                        href={form.url}
                        className="text-link text-sm font-medium"
                      >
                        {form.title}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-ink-muted">
                A form has not been confirmed.
              </p>
            )}
          </div>
          {details.faqs.length > 0 && (
            <div className="mt-6 border-t border-rule pt-5">
              <Heading level={3} className="mb-2 text-base md:text-lg">
                Common questions
              </Heading>
              <div className="divide-y divide-rule border-t border-rule">
                {details.faqs.map(faq => (
                  <details key={faq.question} className="group py-2">
                    <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 py-1 text-sm font-semibold text-ink [&::-webkit-details-marker]:hidden">
                      <span>{faq.question}</span>
                      <ChevronDown
                        className="size-4 shrink-0 text-ink-muted transition-transform duration-150 group-open:rotate-180"
                        aria-hidden="true"
                      />
                    </summary>
                    <p className="mt-2 pb-2 text-sm leading-relaxed text-ink-body">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}
