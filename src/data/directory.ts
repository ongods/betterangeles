import { cityData } from './cityData';
import { normalizeSearch } from './serviceCatalog';

export interface DirectoryEntry {
  id: string;
  name: string;
  type: string;
  details: string;
  sourceIds: string[];
}

export function directoryHref(item: DirectoryEntry): string {
  return item.type === 'Barangay'
    ? `/government/barangays/${item.id}`
    : `/directory/${normalizeSearch(item.type).replaceAll(' ', '-')}/${item.id}`;
}

export const directoryEntries: DirectoryEntry[] = [
  ...cityData.barangays.map(item => ({
    ...item,
    type: 'Barangay',
    details: `${item.population.toLocaleString('en-PH')} residents · 2024 POPCEN. PSGC ${item.id}. Hall contacts and coordinates are not yet verified.`,
  })),
  ...cityData.publicSchools.map(item => {
    const addressLine = item.address
      ? `${item.address.replace(/\.$/, '')}.`
      : 'Address not provided in the available records.';
    return {
      ...item,
      type: 'Public school',
      details: `School ID ${item.id}. ${addressLine} National Inventory Dashboard records and selected SDO address records; current enrollment and directory completeness are unconfirmed.${item.notes ? ' ' + item.notes : ''}`,
    };
  }),
  ...cityData.privateSchools.map(item => ({
    ...item,
    type: 'Private school',
    details: `School ID ${item.id}. ${item.address}. Listed for SY ${item.schoolYear}; authorization for a later school year is not established.`,
  })),
  ...cityData.healthUnits.map(item => ({
    ...item,
    type: 'TB-program health unit',
    details: `${item.address}. Listed in DOH TB-program directories; clinic hours and current service availability are unconfirmed.`,
  })),
  ...cityData.offices.map(item => {
    const evidenceNote = item.evidence.includes('•')
      ? item.evidence.split('•').slice(1).join('•').trim()
      : item.evidence;
    const hasDecemberResearch = item.sourceIds.some(sourceId =>
      sourceId.startsWith('research20261217:')
    );
    const onlyDecemberResearch =
      hasDecemberResearch &&
      item.sourceIds.every(sourceId =>
        sourceId.startsWith('research20261217:')
      );
    const provenanceNote = onlyDecemberResearch
      ? 'Details are from December 2026 research records; confirm appointments and transaction hours.'
      : hasDecemberResearch
        ? 'Details combine October 2026 baseline records and December 2026 updates; confirm appointments and transaction hours.'
        : 'Details are as recorded in the October 2026 source extraction; confirm appointments and transaction hours.';
    return {
      ...item,
      type: 'City office',
      details: `${item.details}. ${evidenceNote}. ${provenanceNote}`,
    };
  }),
];

export function searchDirectory(query: string, type = ''): DirectoryEntry[] {
  const words = normalizeSearch(query).split(' ').filter(Boolean);
  return directoryEntries.filter(item => {
    if (type && item.type !== type) return false;
    const text = normalizeSearch(`${item.name} ${item.id} ${item.details}`);
    return words.every(word => text.includes(word));
  });
}
