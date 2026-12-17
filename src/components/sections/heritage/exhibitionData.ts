import { cityData } from '../../../data/cityData';

export interface ExhibitImage {
  src: string;
  alt: string;
  credit: string;
  licence: string;
}

export interface ExhibitionMilestone {
  id: string;
  year: string;
  dateLabel: string;
  title: string;
  caption: string;
  sourceIds: readonly string[];
}

export interface ExhibitionPlace {
  id: string;
  name: string;
  address: string;
  summary: string;
  sourceIds: readonly string[];
  dateNumeral?: string;
  dateLabel?: string;
  designation?: string;
  image?: ExhibitImage;
}

export const exhibitionMilestones: readonly ExhibitionMilestone[] = [
  {
    id: 'milestone-1896',
    year: '1896',
    dateLabel: '12 February 1896',
    title: 'Holy Rosary Church completed',
    caption:
      'Holy Rosary Church was completed on 12 February 1896; city tourism records list its Important Cultural Property status.',
    sourceIds: ['doc20261028:S34'],
  },
  {
    id: 'milestone-1922',
    year: '1922',
    dateLabel: '1922',
    title: 'Former city hall built',
    caption: 'The former city hall on Sto. Rosario St. was built in 1922.',
    sourceIds: ['doc20261028:S34'],
  },
  {
    id: 'milestone-1999',
    year: '1999',
    dateLabel: '1999',
    title: 'Transferred for museum use',
    caption:
      'The 1922 former city hall was transferred for museum use in 1999 and became Museo ning Angeles.',
    sourceIds: ['doc20261028:S34'],
  },
  {
    id: 'milestone-2015',
    year: '2015',
    dateLabel: '24 August 2015',
    title: 'Museum of Philippine Social History',
    caption:
      'At Pamintuan Mansion, the NHCP Museum of Philippine Social History was inaugurated on 24 August 2015.',
    sourceIds: ['doc20261028:S36'],
  },
];

const PLACE_PLACARD_METADATA: Record<
  string,
  Pick<ExhibitionPlace, 'dateNumeral' | 'dateLabel' | 'designation'>
> = {
  'heritage-1': {
    dateNumeral: '1896',
    dateLabel: '12 February 1896',
    designation: 'Important Cultural Property (city tourism listing)',
  },
  'heritage-2': {
    dateNumeral: '1922',
    dateLabel: 'Built 1922; museum use 1999',
  },
  'heritage-3': {
    dateNumeral: '2015',
    dateLabel: '24 August 2015',
    designation: 'NHCP museum',
  },
};

export const exhibitionPlaces: readonly ExhibitionPlace[] =
  cityData.heritage.map(place => {
    const metadata = PLACE_PLACARD_METADATA[place.id];
    return {
      id: place.id,
      name: place.name,
      address: place.address,
      summary: place.summary,
      sourceIds: place.sourceIds,
      ...(metadata ?? {}),
      image: undefined,
    };
  });
