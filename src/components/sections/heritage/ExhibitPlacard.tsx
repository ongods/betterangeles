import type { Ref } from 'react';
import { Heading } from '../../ui/Heading';
import SourceLinks from '../../ui/SourceLinks';
import { Text } from '../../ui/Text';
import type { ExhibitionPlace } from './exhibitionData';

export interface ExhibitPlacardProps {
  place: ExhibitionPlace;
  index: number;
  total: number;
  headingRef?: Ref<HTMLHeadingElement>;
}

export default function ExhibitPlacard({
  place,
  index,
  total,
  headingRef,
}: ExhibitPlacardProps) {
  return (
    <div className="dark-surface rounded-none border border-heritage-umber-body bg-heritage-umber p-6 text-heritage-cream md:p-8">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.08em] tabular-nums text-heritage-gold-light">
        Gallery II · {String(index + 1).padStart(2, '0')} /{' '}
        {String(total).padStart(2, '0')}
      </p>
      {place.dateNumeral && (
        <p
          aria-hidden="true"
          className="mt-3 font-display text-[3rem] font-bold leading-none tracking-[-0.03em] tabular-nums text-heritage-gold-light md:text-[5rem]"
        >
          {place.dateNumeral}
        </p>
      )}
      <Heading
        level={3}
        ref={headingRef}
        tabIndex={headingRef ? -1 : undefined}
        className={`mt-3 mb-3 scroll-mt-28 text-heritage-cream${
          headingRef
            ? ' focus:outline-[3px] focus:outline-solid focus:outline-offset-2 focus:outline-paper'
            : ''
        }`}
      >
        {place.name}
      </Heading>
      <Text measure className="text-heritage-cream">
        {place.summary}
      </Text>
      <dl className="mt-5 space-y-3 border-t border-heritage-umber-muted pt-4 text-sm">
        <div>
          <dt className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-heritage-cream-muted">
            Published location
          </dt>
          <dd className="mt-0.5 text-heritage-cream">{place.address}</dd>
        </div>
        {place.dateLabel && (
          <div>
            <dt className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-heritage-cream-muted">
              Recorded date
            </dt>
            <dd className="mt-0.5 tabular-nums text-heritage-cream">
              {place.dateLabel}
            </dd>
          </div>
        )}
        {place.designation && (
          <div>
            <dt className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-heritage-cream-muted">
              Documented status
            </dt>
            <dd className="mt-0.5 text-heritage-cream">{place.designation}</dd>
          </div>
        )}
      </dl>
      <SourceLinks
        ids={[...place.sourceIds]}
        className="mt-4 text-heritage-cream-muted"
      />
    </div>
  );
}
