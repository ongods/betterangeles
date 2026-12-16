import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { governmentSubNavItems } from '../../data/navigation';
import Navbar from '../layout/Navbar';
import SubNav from './SubNav';

describe('SubNav', () => {
  it('marks nested child routes active without highlighting top-level overview', () => {
    const html = renderToStaticMarkup(
      <MemoryRouter initialEntries={['/government/departments/executive']}>
        <SubNav label="Government sections" items={governmentSubNavItems} />
      </MemoryRouter>
    );
    expect(html).toContain(
      'aria-current="page" class="inline-flex min-h-11 items-center whitespace-nowrap border-b-2 px-3 py-2 text-sm no-underline transition-colors duration-150 border-brand-500 font-semibold text-ink" href="/government/departments"'
    );
    expect(html).not.toContain('aria-current="page" href="/government"');
  });

  it('does not duplicate the contextual sub-navigation rail inside Navbar', () => {
    const html = renderToStaticMarkup(
      <MemoryRouter initialEntries={['/government']}>
        <Navbar />
      </MemoryRouter>
    );
    expect(html).not.toContain('aria-label="Government sections"');
  });
});
