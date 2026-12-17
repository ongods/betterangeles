import { renderToStaticMarkup } from 'react-dom/server';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { cityData } from '../../../data/cityData';
import About from '../../../pages/About';
import { exhibitionMilestones, exhibitionPlaces } from './exhibitionData';
import {
  formatExhibitAnnouncement,
  getNextExhibitIndex,
  getReducedMotionPreference,
  isSafeImageSrc,
  resolveExhibitKeyAction,
  resolveInitialExhibitIndex,
  runExhibitTransition,
  shouldAnimateExhibition,
} from './exhibitionState';
import ExhibitFrame from './ExhibitFrame';
import HeritageExhibition from './HeritageExhibition';
import TricolourAccent from './TricolourAccent';

function renderInRouter(element: React.ReactElement) {
  return renderToStaticMarkup(
    <HelmetProvider>
      <MemoryRouter initialEntries={['/about']}>{element}</MemoryRouter>
    </HelmetProvider>
  );
}

describe('ExhibitFrame', () => {
  it('renders an empty museum placeholder with fixed aspect ratio when no image is given', () => {
    const html = renderToStaticMarkup(
      <ExhibitFrame label="Holy Rosary Church" aspect="4/3" surface="cream" />
    );
    expect(html).toContain('role="img"');
    expect(html).toContain(
      'aria-label="Image placeholder: Holy Rosary Church"'
    );
    expect(html).toContain('IMAGE PENDING · SOURCE TO BE CONFIRMED');
    expect(html).toContain('aspect-[4/3]');
    expect(html).toContain('border-heritage-umber-body');
    expect(html).toContain('border-heritage-rule');
    expect(html).not.toContain('<img');
  });

  it('renders umber surface borders and 3/2 or 16/9 aspect ratios', () => {
    const html = renderToStaticMarkup(
      <ExhibitFrame label="Pamintuan Mansion" aspect="3/2" surface="umber" />
    );
    expect(html).toContain('aspect-[3/2]');
    expect(html).toContain('border-heritage-cream-muted');
    expect(html).toContain('border-heritage-umber-muted');
  });

  it('renders licensed image with lazy loading and credit/licence figcaption', () => {
    const html = renderToStaticMarkup(
      <ExhibitFrame
        label="Museo ning Angeles"
        image={{
          src: 'https://example.org/museo.jpg',
          alt: 'Museo ning Angeles facade',
          credit: 'City Tourism Office',
          licence: 'CC BY 4.0',
        }}
      />
    );
    expect(html).toContain('<figure');
    expect(html).toContain('src="https://example.org/museo.jpg"');
    expect(html).toContain('alt="Museo ning Angeles facade"');
    expect(html).toContain('loading="lazy"');
    expect(html).toContain('<figcaption');
    expect(html).toContain('City Tourism Office · CC BY 4.0');
  });

  it('rejects unsafe image URL schemes and falls back to placeholder', () => {
    expect(isSafeImageSrc('javascript:alert(1)')).toBe(false);
    expect(isSafeImageSrc('data:text/html,<svg></svg>')).toBe(false);
    expect(isSafeImageSrc('/images/heritage/church.jpg')).toBe(true);
    expect(isSafeImageSrc('https://example.org/church.jpg')).toBe(true);

    const html = renderToStaticMarkup(
      <ExhibitFrame
        label="Unsafe test"
        image={{
          src: 'javascript:alert(1)',
          alt: 'Unsafe',
          credit: 'None',
          licence: 'None',
        }}
      />
    );
    expect(html).not.toContain('<img');
    expect(html).toContain('IMAGE PENDING · SOURCE TO BE CONFIRMED');
  });
});

describe('TricolourAccent', () => {
  it('renders equal green, gold, and red bands without labeling them as a flag', () => {
    const ruleHtml = renderToStaticMarkup(
      <TricolourAccent variant="rule" separator="bottom" />
    );
    expect(ruleHtml).toContain('aria-hidden="true"');
    expect(ruleHtml).toContain('bg-heritage-green');
    expect(ruleHtml).toContain('bg-accent-gold');
    expect(ruleHtml).toContain('bg-brand-600');
    expect(ruleHtml).toContain('border-b border-heritage-cream');
    expect(ruleHtml).toContain('grid h-1 w-full grid-cols-3');
    expect(ruleHtml.toLowerCase()).not.toContain('flag');

    const topSepHtml = renderToStaticMarkup(
      <TricolourAccent variant="rule" separator="top" />
    );
    expect(topSepHtml).toContain('border-t border-heritage-cream');
    expect(topSepHtml).toContain('grid h-1 w-full grid-cols-3');

    const tickHtml = renderToStaticMarkup(
      <TricolourAccent variant="tick" onDark />
    );
    expect(tickHtml).toContain('ring-heritage-cream');
    expect(tickHtml).toContain('bg-heritage-green');
    expect(tickHtml).toContain('bg-accent-gold');
    expect(tickHtml).toContain('bg-brand-600');
  });
});

describe('Exhibition state and keyboard/reduced-motion helpers', () => {
  it('steps exhibit indices with clamping at start and end', () => {
    expect(getNextExhibitIndex(0, 'prev', 6)).toBe(0);
    expect(getNextExhibitIndex(0, 'next', 6)).toBe(1);
    expect(getNextExhibitIndex(5, 'next', 6)).toBe(5);
    expect(getNextExhibitIndex(3, 'prev', 6)).toBe(2);
    expect(getNextExhibitIndex(0, 'next', 0)).toBe(0);
  });

  it('resolves arrow/Home/End keyboard actions and ignores modified or editable targets', () => {
    expect(resolveExhibitKeyAction('ArrowLeft')).toBe('prev');
    expect(resolveExhibitKeyAction('ArrowRight')).toBe('next');
    expect(resolveExhibitKeyAction('Home')).toBe('first');
    expect(resolveExhibitKeyAction('End')).toBe('last');
    expect(resolveExhibitKeyAction('Enter')).toBeNull();
    expect(resolveExhibitKeyAction('ArrowRight', { altKey: true })).toBeNull();
    expect(resolveExhibitKeyAction('ArrowRight', { ctrlKey: true })).toBeNull();
    expect(resolveExhibitKeyAction('ArrowRight', { metaKey: true })).toBeNull();
    expect(
      resolveExhibitKeyAction('ArrowRight', { isEditableTarget: true })
    ).toBeNull();
  });

  it('formats screen-reader exhibit announcements and resolves hash targets', () => {
    expect(formatExhibitAnnouncement(2, 6, 'Pamintuan Mansion')).toBe(
      'Exhibit 3 of 6: Pamintuan Mansion'
    );
    expect(resolveInitialExhibitIndex('#heritage-3', exhibitionPlaces)).toBe(2);
    expect(resolveInitialExhibitIndex('#unknown', exhibitionPlaces)).toBe(0);
    expect(resolveInitialExhibitIndex('', exhibitionPlaces)).toBe(0);
  });

  it('honors prefers-reduced-motion for reveals and view transitions', () => {
    expect(
      getReducedMotionPreference({
        matchMedia: () => ({ matches: true }),
      })
    ).toBe(true);
    expect(shouldAnimateExhibition(true, true, true)).toEqual({
      animateReveal: false,
      useViewTransition: false,
    });
    expect(shouldAnimateExhibition(false, true, true)).toEqual({
      animateReveal: true,
      useViewTransition: true,
    });

    const update = vi.fn();
    const startViewTransition = vi.fn((cb: () => void) => cb());
    runExhibitTransition(update, true, { startViewTransition });
    expect(update).toHaveBeenCalledTimes(1);
    expect(startViewTransition).not.toHaveBeenCalled();

    runExhibitTransition(update, false, { startViewTransition });
    expect(startViewTransition).toHaveBeenCalledTimes(1);
    expect(update).toHaveBeenCalledTimes(2);
  });
});

describe('HeritageExhibition and About page integration', () => {
  it('renders About with one h1, no skipped heading levels, scoped exhibition, and exit link', () => {
    const html = renderInRouter(<About />);
    const h1Matches = html.match(/<h1\b/g);
    expect(h1Matches?.length).toBe(1);

    const headingLevels = [...html.matchAll(/<h([1-6])\b/g)].map(match =>
      Number(match[1])
    );
    for (let i = 1; i < headingLevels.length; i++) {
      expect(headingLevels[i]).toBeLessThanOrEqual(headingLevels[i - 1] + 1);
    }

    expect(html).toContain('data-mode="exhibition"');
    expect(html).toContain('id="history"');
    expect(html).toContain('id="heritage"');
    expect(html).toContain('id="kapampangan-heritage"');
    expect(html).toContain('id="heritage-quiz"');
    expect(html).toContain('id="after-exhibition"');
    expect(html).toContain('href="#after-exhibition"');
    expect(html).toContain('Skip the exhibition');
    expect(html).toContain('sm:grid-cols-2 lg:grid-cols-3');
    expect(html).toContain('sm:col-span-2 lg:col-span-1');
    expect(html.toLowerCase()).not.toContain('kapampangan flag');
  });

  it('renders every heritage exhibit with its location, sources, placeholder, and caution notice in reading-order mode', () => {
    const html = renderInRouter(<HeritageExhibition initialViewMode="all" />);
    expect(html).toContain('notice-caution');
    expect(html).toContain('Unconfirmed visitor details');
    expect(html).toContain('role="status"');
    expect(html).toContain('aria-live="polite"');

    for (const place of cityData.heritage) {
      expect(html).toContain(place.name);
      expect(html).toContain(place.address);
      expect(html).toContain(place.summary);
      expect(html).toContain(`Image placeholder: ${place.name}`);
      for (const sourceId of place.sourceIds) {
        const source =
          cityData.sources[sourceId as keyof typeof cityData.sources];
        expect(html).toContain(source.title);
      }
    }
  });

  it('renders each exhibit in stage mode with previous/next controls and live announcement', () => {
    cityData.heritage.forEach((place, index) => {
      const html = renderInRouter(
        <HeritageExhibition
          initialViewMode="stage"
          initialExhibitIndex={index}
        />
      );
      expect(html).toContain(
        `Exhibit ${index + 1} of ${cityData.heritage.length}: ${place.name}`
      );
      expect(html).toContain(place.name);
      expect(html).toContain(place.address);
      expect(html).toContain(place.summary);
      expect(html).toContain('Previous');
      expect(html).toContain('Next');
      expect(html).not.toContain('focus:outline-none');
      expect(html.indexOf('role="region"')).toBeLessThan(
        html.indexOf('Previous')
      );
    });
  });

  it('renders Gallery I milestones and Gallery III Sisig Festival, CKS links, and HeritageQuiz', () => {
    const html = renderInRouter(<HeritageExhibition initialViewMode="stage" />);
    for (const milestone of exhibitionMilestones) {
      expect(html).toContain(milestone.year);
      expect(html).toContain(milestone.title);
      expect(html).toContain(milestone.caption);
    }
    expect(html).toContain('Sisig Festival history');
    expect(html).toContain('2003');
    expect(html).toContain(cityData.sources['doc20261028:S37'].url);
    expect(html).toContain(cityData.sources['doc20261028:S39'].url);
    expect(html).toContain('A little Angeles history');
  });
});
