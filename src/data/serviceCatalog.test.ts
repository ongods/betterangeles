import { describe, expect, it } from 'vitest';
import {
  hasServicePage,
  loadServiceCatalog,
  searchServices,
} from './serviceCatalog';
import { searchDirectory } from './directory';

describe('published service discovery', () => {
  it('finds published guides by the responsible office typed into search', async () => {
    const catalog = await loadServiceCatalog();
    const matches = searchServices(catalog, 'Environmental Health Services');
    expect(matches.map(item => item.slug)).toContain(
      'apply-for-worker-health-certificate-cards'
    );
    expect(matches.every(item => item.available)).toBe(true);
  });

  it('combines access, office, and audience without assigning unknown modes', async () => {
    const catalog = await loadServiceCatalog();
    const office = 'Business Permit and Licensing Division';
    const matches = searchServices(catalog, 'business', '', false, {
      access: 'online',
      office,
      audience: 'Businesses',
    });
    expect(matches).toHaveLength(2);
    expect(
      matches.every(
        item => item.onlineUrl === 'https://www.cityofangeles.ph/bpls/#services'
      )
    ).toBe(true);
    expect(
      searchServices(catalog, '', '', false, { access: 'walk-in', office })
    ).toEqual([]);
    const unknown = searchServices(catalog, '', '', false, {
      access: 'unknown',
    });
    expect(unknown.length).toBeGreaterThan(0);
    expect(unknown.every(item => item.access === null)).toBe(true);
    expect(
      searchServices(catalog, '', '', false, { topic: 'Transportation' }).map(
        item => item.slug
      )
    ).toEqual(['apply-for-public-transport-mayors-permit']);
    expect(
      searchServices(catalog, '', '', false, { audience: 'Students' }).map(
        item => item.slug
      )
    ).toContain('access-educational-support-programs-from-the-lgu');
  });
  it('separates supported pages from indexed source gaps', async () => {
    const catalog = await loadServiceCatalog();
    expect(catalog.filter(item => item.available)).toHaveLength(52);
    expect(catalog.filter(item => !item.available)).toHaveLength(8);
    const gap = catalog.find(
      item => item.slug === 'borrow-farm-tools-or-equipment-from-the-lgu'
    );
    expect(gap?.available).toBe(false);
    expect(searchServices(catalog, 'borrow')).toEqual([]);
    expect(
      searchServices(catalog, 'veterinary').every(item => item.available)
    ).toBe(true);
    expect(
      searchServices(catalog, '', '', false, {
        office: 'Angeles City Water District (ACWD)',
      }).map(item => item.slug)
    ).toEqual(['request-access-to-barangay-water-supply-systems']);
    expect(
      searchServices(catalog, 'ACDRRMO')
        .map(item => item.slug)
        .sort()
    ).toEqual([
      'access-disaster-preparedness-information-and-early-warning-systems',
      'join-disaster-drills-and-evacuation-planning',
      'learn-about-emergency-response-procedures-and-evacuation-routes',
    ]);
    expect(hasServicePage('business', 'not-a-published-guide')).toBe(false);
  });

  it('supports resident search terms, punctuation, combined filters and empty results', async () => {
    const catalog = await loadServiceCatalog();
    const matches = searchServices(
      catalog,
      'HEALTH-ID',
      'health-services',
      true
    );
    expect(matches).toHaveLength(1);
    expect(matches[0].onlineUrl).toBe('https://cityofangeles.ph/healthcard/');
    expect(searchServices(catalog, 'health ID', 'business', true)).toEqual([]);
    expect(searchServices(catalog, 'xyz-no-matching-service')).toEqual([]);
    expect(searchServices(catalog, '', '', true)).toHaveLength(3);
    expect(searchServices(catalog, '')).toHaveLength(52);
  });
});

describe('directory search', () => {
  it('preserves conflicting school IDs with an explicit unresolved relationship', () => {
    const records = searchDirectory('Enrica', 'Public school');
    expect(records.map(item => item.id).sort()).toEqual(['107028', '502867']);
    expect(
      records.every(item => item.details.includes('Source conflict:'))
    ).toBe(true);
    expect(
      records.every(item =>
        item.details.includes(
          'relationship between these records is unconfirmed'
        )
      )
    ).toBe(true);
  });
  it('matches accents and identifiers without changing canonical names', () => {
    expect(searchDirectory('malabanas', 'Barangay')[0].name).toBe('Malabañas');
    expect(searchDirectory('0330100001', 'Barangay')[0].name).toBe(
      'Agapito del Rosario'
    );
    expect(searchDirectory('', 'Barangay')).toHaveLength(33);
    expect(searchDirectory('no-such-place')).toEqual([]);
  });

  it('keeps historical authorization and TB directory scope visible', () => {
    expect(
      searchDirectory('', 'Private school').every(item =>
        item.details.includes('2025–2026')
      )
    ).toBe(true);
    expect(
      searchDirectory('', 'TB-program health unit').every(item =>
        item.details.includes('DOH TB-program')
      )
    ).toBe(true);
  });

  it('formats school address punctuation and office provenance cleanly', () => {
    const school = searchDirectory('107061', 'Public school')[0];
    expect(school?.details).toContain('. National Inventory Dashboard records');
    const office = searchDirectory('ACDRRMO', 'City office')[0];
    expect(office?.details).not.toContain('research20261217:');
    expect(office?.details).not.toContain('October source extraction');
    expect(office?.details).toContain('December 2026 research records');
  });
});
