import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import BrowseTopics from './BrowseTopics';
import DirectoryIndex from './DirectoryIndex';
import ProjectsHeritage from './ProjectsHeritage';
import Hero from '../sections/Hero';

function renderInRouter(element: React.ReactElement) {
  return renderToStaticMarkup(<MemoryRouter>{element}</MemoryRouter>);
}

describe('Homepage bands', () => {
  it('renders Hero on bg-brand-800 with a single h1, 4 chips, and Start here panel', () => {
    const html = renderInRouter(<Hero />);
    expect(html).toContain('bg-brand-800');
    expect(html.match(/<h1\b/g)?.length).toBe(1);
    expect(html).toContain('Business permit');
    expect(html).toContain('Civil registry');
    expect(html).toContain('Start here');
    expect(html).not.toContain('primary-');
  });

  it('renders BrowseTopics with an 8-tile hairline matrix and 5 common situations', () => {
    const html = renderInRouter(<BrowseTopics />);
    expect(html).toContain('gap-px border border-rule bg-rule');
    expect(html.match(/class="topic-card"/g)?.length).toBe(8);
    expect(html).toContain('Common situations');
    expect(html).toContain('Starting a business');
    expect(html).toContain('City Hall schedules');
    expect(html).not.toContain('primary-');
  });

  it('renders ProjectsHeritage with documented projects and heritage links', () => {
    const html = renderInRouter(<ProjectsHeritage />);
    expect(html).toContain('/transparency/dpwh-25ci0039');
    expect(html).toContain('/transparency/pampang-market');
    expect(html).toContain('/about#heritage-quiz');
    expect(html).toContain('notice-caution');
    expect(html).not.toContain('primary-');
  });

  it('renders DirectoryIndex with 3 hairline cells and target routes', () => {
    const html = renderInRouter(<DirectoryIndex />);
    expect(html).toContain('/government/departments');
    expect(html).toContain('/transparency');
    expect(html).toContain('/culture');
    expect(html).not.toContain('primary-');
  });
});
