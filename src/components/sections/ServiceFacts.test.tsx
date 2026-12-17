import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import ServiceFacts from './ServiceFacts';
it('keeps unknown health fees and hours explicit and links the real appointment system', () => {
  const html = renderToStaticMarkup(
    <ServiceFacts serviceKey="health-services/apply-for-worker-health-certificate-cards" />
  );
  expect(html).toContain('Not confirmed. Check with the responsible office.');
  expect(html).toContain('https://cityofangeles.ph/healthcard/');
  expect(html).toContain('Advisory No. 002');
  expect(html).not.toContain('Free');
  expect(html).not.toContain('tel:');
});
it('retains conditional business processing and the official service destination', () => {
  const html = renderToStaticMarkup(
    <ServiceFacts serviceKey="business/apply-for-barangay-clearance-and-mayors-business-permits" />
  );
  expect(html).toContain('conditional on payment within that period');
  expect(html).toContain('https://www.cityofangeles.ph/bpls/#services');
  expect(html).toContain('revision 33');
});

it('renders verified ACWD water connection details while keeping unconfirmed hours explicit', () => {
  const html = renderToStaticMarkup(
    <ServiceFacts serviceKey="infrastructure-public-works/request-access-to-barangay-water-supply-systems" />
  );
  expect(html).toContain('Angeles City Water District (ACWD)');
  expect(html).toContain('₱150');
  expect(html).toContain('2 hours and 15 minutes');
  expect(html).toContain('Pampang Road');
  expect(html).toContain('Not confirmed. Check with the responsible office.');
});

it('renders ACDRRMO early-warning summary with 911 and explicit unpublished fees/hours', () => {
  const html = renderToStaticMarkup(
    <ServiceFacts serviceKey="disaster-preparedness/access-disaster-preparedness-information-and-early-warning-systems" />
  );
  expect(html).toContain('ACDRRMO');
  expect(html).toContain('911');
  expect(html).toContain('Not confirmed. Check with the responsible office.');
});
