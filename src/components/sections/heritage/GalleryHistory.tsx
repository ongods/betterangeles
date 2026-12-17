import { useMemo } from 'react';
import { cn } from '../../../lib/utils';
import { Heading } from '../../ui/Heading';
import Section from '../../ui/Section';
import SourceLinks from '../../ui/SourceLinks';
import { Text } from '../../ui/Text';
import { exhibitionMilestones } from './exhibitionData';
import TricolourAccent from './TricolourAccent';
import { useActiveMilestone } from './useExhibitionReveal';

export default function GalleryHistory() {
  const milestoneIds = useMemo(
    () => exhibitionMilestones.map(item => item.id),
    []
  );
  const [activeId, setActiveId] = useActiveMilestone(milestoneIds);

  return (
    <div>
      <TricolourAccent variant="rule" separator="bottom" />
      <Section
        id="history"
        className="dark-surface bg-heritage-umber py-14 text-heritage-cream md:py-20"
      >
        <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-heritage-gold-light">
          Gallery I · Historical milestones
        </p>
        <Heading
          level={2}
          className="mb-3 text-[2rem] leading-[1.08] tracking-[-0.025em] text-heritage-cream md:text-[3rem]"
        >
          A brief history through its buildings
        </Heading>
        <Text measure className="mb-10 text-heritage-cream-muted">
          These are selected documented milestones, rather than a complete city
          history.
        </Text>

        <div className="grid items-start gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12">
          <nav
            aria-label="Historical milestones timeline"
            className="lg:sticky lg:top-24 lg:self-start"
          >
            <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.08em] text-heritage-cream-muted">
              Timeline stops
            </p>
            <ol className="divide-y divide-heritage-umber-muted border-y border-heritage-umber-muted">
              {exhibitionMilestones.map(milestone => {
                const isActive = activeId === milestone.id;
                return (
                  <li key={milestone.id}>
                    <a
                      href={`#${milestone.id}`}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={() => setActiveId(milestone.id)}
                      className={cn(
                        'flex min-h-11 items-center gap-3 py-2.5 pr-2 text-sm no-underline transition-colors duration-150 hover:text-heritage-cream',
                        isActive
                          ? 'font-semibold text-heritage-cream'
                          : 'text-heritage-cream-muted'
                      )}
                    >
                      {isActive && <TricolourAccent variant="tick" onDark />}
                      <span className="font-mono text-xs tabular-nums text-heritage-gold-light">
                        {milestone.year}
                      </span>
                      <span className="min-w-0">{milestone.title}</span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>

          <ol className="divide-y divide-heritage-umber-muted border-y border-heritage-umber-muted">
            {exhibitionMilestones.map((milestone, index) => (
              <li
                key={milestone.id}
                id={milestone.id}
                data-exhibition-reveal=""
                className="py-8 md:py-10"
              >
                <p
                  aria-hidden="true"
                  className="font-display text-[3rem] font-bold leading-none tracking-[-0.03em] tabular-nums text-heritage-gold-light md:text-[5rem]"
                >
                  {milestone.year}
                </p>
                <p className="mt-4 font-mono text-xs font-medium uppercase tracking-[0.08em] tabular-nums text-heritage-cream-muted">
                  Stop {String(index + 1).padStart(2, '0')} /{' '}
                  {String(exhibitionMilestones.length).padStart(2, '0')} ·{' '}
                  {milestone.dateLabel}
                </p>
                <Heading level={3} className="mt-2 mb-3 text-heritage-cream">
                  {milestone.title}
                </Heading>
                <Text measure className="text-heritage-cream">
                  {milestone.caption}
                </Text>
                <SourceLinks
                  ids={[...milestone.sourceIds]}
                  className="text-heritage-cream-muted"
                />
              </li>
            ))}
          </ol>
        </div>
      </Section>
    </div>
  );
}
