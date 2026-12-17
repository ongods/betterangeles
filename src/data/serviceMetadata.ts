import type { ServiceDetails } from '../types/records';

export interface ServiceMetadata {
  onlineUrl?: string;
  synonyms: string[];
  access?: ('online' | 'walk-in')[];
  office?: string;
  audiences?: string[];
  details?: ServiceDetails;
}

export const serviceMetadata: Record<string, ServiceMetadata> = {
  'business/apply-for-public-transport-mayors-permit': {
    synonyms: ['jeepney', 'tricycle', 'TODA', 'JODA', 'transportation'],
    access: ['walk-in'],
    office: 'Public Transportation and Regulatory Office',
    audiences: ['Residents', 'Businesses'],
  },
  'education/access-educational-support-programs-from-the-lgu': {
    synonyms: ['student', 'educational assistance'],
    audiences: ['Residents', 'Students'],
    office: 'City Social Welfare and Development Office',
    access: ['walk-in'],
  },
  'business/apply-for-barangay-clearance-and-mayors-business-permits': {
    onlineUrl: 'https://www.cityofangeles.ph/bpls/#services',
    access: ['online'],
    office: 'Business Permit and Licensing Division',
    audiences: ['Businesses'],
    details: {
      eligibility:
        'Applicants registering a business in Angeles City; requirements vary by business classification.',
      fees: 'Based on the official assessment of capital or gross receipts and applicable charges.',
      processingTime:
        'Three working days in the eBPLS charter, conditional on payment within that period.',
      location:
        'Ground floor, City Hall (August 2026 charter; confirm before visiting).',
      contacts:
        'Use your registered email for follow-up through eBPLS, as directed by the charter.',
      hours: null,
      forms: [
        {
          title: 'Business Permit Application Form, revision 33',
          url: '/documents/angeles-updates-2026-10-15/BPLD-ABP-001-Rev-33.pdf',
        },
      ],
      faqs: [
        {
          question: 'Which checklist should I follow?',
          answer:
            'The charter and revision 33 form differ on conditional requirements. Confirm the applicable checklist with BPLD before submitting.',
        },
      ],
      referenceDate:
        'Charter and form retrieved 15 October 2026; form edition 1 October 2025.',
      sourceIds: ['doc20261028:S10', 'doc20261028:S11'],
    },
    synonyms: [
      'eBPLS',
      'BPLD',
      'BOSS',
      'new business',
      'business registration',
    ],
  },
  'business/renew-permits-and-pay-local-business-taxes': {
    onlineUrl: 'https://www.cityofangeles.ph/bpls/#services',
    access: ['online'],
    office: 'Business Permit and Licensing Division',
    audiences: ['Businesses'],
    synonyms: ['eBPLS', 'BPLD', 'BOSS', 'business renewal'],
  },
  'health-services/apply-for-worker-health-certificate-cards': {
    onlineUrl: 'https://cityofangeles.ph/healthcard/',
    access: ['online'],
    office: 'City Health Office / Environmental Health Services',
    audiences: ['Residents', 'Businesses'],
    details: {
      eligibility:
        'Workers applying for a Health ID in Angeles City. Requirements depend on the worker category.',
      fees: null,
      processingTime: null,
      location:
        'EHS main office, 3rd floor, City Hall, Pulung Maragul. Confirm your appointment location in the official portal.',
      contacts:
        'Published sanitation-office telephone: 045-322-4483, locals 3025 / 3023. Working lines have not been independently confirmed.',
      hours: null,
      forms: [
        {
          title: 'Health ID application form',
          url: 'https://www.cityofangeles.ph/healthcard/documents/health-id-application-form',
        },
      ],
      faqs: [
        {
          question:
            'Is the general chest X-ray checklist the same for pregnant applicants?',
          answer:
            'Advisory No. 002 (5 February 2026) provides alternative documents for pregnant applicants. Read the qualification in the guide and confirm administrative requirements with EHS.',
        },
        {
          question: 'Are the archived fees today’s fees?',
          answer:
            'No current fee schedule was confirmed from the appointment portal. The August charter amounts below are historical reference values.',
        },
      ],
      referenceDate:
        'Portal and Advisory No. 002 checked 19 November 2026. Archived charter: August 2026.',
      sourceIds: ['doc20261028:S13', 'doc20261028:S14'],
    },
    synonyms: ['health ID', 'healthcard', 'sanitary ID', 'EHS', 'appointment'],
  },
  'health-services/follow-food-safety-and-health-certificate-rules-for-establishments':
    {
      access: ['walk-in'],
      office: 'City Health Office / Environmental Health Services',
      audiences: ['Businesses'],
      synonyms: [
        'sanitation code',
        'food handler',
        'PPE',
        'health certificate',
        'sanitary permit',
        'Ordinance 326',
        'restaurant',
        'food safety',
      ],
    },
  'civil-documents/request-certified-civil-registry-documents': {
    access: ['walk-in'],
    office: 'City Civil Registry Office',
    audiences: ['Residents'],
    synonyms: [
      'birth certificate',
      'marriage certificate',
      'death certificate',
    ],
  },
  'social-welfare/apply-for-senior-citizen-solo-parent-or-pwd-assistance': {
    audiences: ['Residents', 'Seniors', 'PWDs'],
    synonyms: [
      'disability',
      'persons with disabilities',
      'senior',
      'solo parent',
    ],
  },
  'infrastructure-public-works/request-access-to-barangay-water-supply-systems':
    {
      access: ['walk-in'],
      office: 'Angeles City Water District (ACWD)',
      audiences: ['Residents', 'Businesses'],
      synonyms: [
        'water',
        'ACWD',
        'Primewater',
        'water connection',
        'meter',
        'barangay water',
      ],
      details: {
        eligibility:
          'All bona fide residents of Angeles City (G2C, G2B, and G2G transactions).',
        fees: 'Inspection ₱150, Application ₱100, Tapping ₱150 (residential) / ₱200 (commercial), Installation ₱15/m, Excavation ₱40/m, Processing ₱800 (plus conditional concrete breaking/jetting/cutting and required materials).',
        processingTime:
          '2 hours and 15 minutes in the ACWD Citizen’s Charter for application, inspection, payment, and job-order endorsement; 3 to 4 days for water supply activation after inspection and payment.',
        location:
          'ACWD Administration Building, Pampang Road, Barangay Lourdes North West, Angeles City (Sub-offices: Mabini and Sto. Cristo).',
        contacts:
          'Main office: +63 45 458 0384 / 458 0382 / 458 0371 / 458 0372 / 323 6422 (Fax: (045) 322-6926); Mabini: +63 45 322-4390; Sto. Cristo: +63 45 322-8055; angelescitywd@gmail.com / acwaterdistrict@yahoo.com.ph.',
        hours: null,
        forms: [
          {
            title: "ACWD Citizen's Charter Handbook (PDF)",
            url: 'https://www.angelescitywd.gov.ph/pdf/ACWD%20CC-HANDBOOK%20FOR%20WEBSITE.pdf',
          },
        ],
        faqs: [
          {
            question:
              'Is water supply handled by City Hall or a separate utility?',
            answer:
              'Water service connections are processed by the Angeles City Water District (ACWD) through its Customer Care Management Division / ACWD-CMU alongside Primewater Infrastructure.',
          },
        ],
        referenceDate:
          'ACWD Citizen’s Charter (undated) and contact pages retrieved 16 December 2026.',
        sourceIds: ['research20261217:S22', 'research20261217:S23'],
      },
    },
  'disaster-preparedness/access-disaster-preparedness-information-and-early-warning-systems':
    {
      office:
        'Angeles City Disaster Risk Reduction and Management Office (ACDRRMO)',
      audiences: ['Residents'],
      synonyms: [
        'DRRM',
        'ACDRRMO',
        'PAGASA',
        'PHIVOLCS',
        'HazardHunterPH',
        'NOAH',
        'typhoon',
        'flood',
        'early warning',
        '911',
      ],
      details: {
        eligibility:
          'Public weather and hazard portals (DOST-PAGASA, HazardHunterPH, UP Project NOAH) are open online with no application required.',
        fees: null,
        processingTime: null,
        location:
          'ACDRRMC meets at the Angeles City Emergency Disaster Command Center (ACEDCC); street address and 2026 office room not published.',
        contacts:
          'Emergency Response: 911 (city portal, retrieved 16 December 2026). Current 2026 direct ACDRRMO phone and email are not published.',
        hours: null,
        forms: [],
        faqs: [],
        referenceDate:
          'City articles from October 2026; national portals and emergency hotline retrieved 16 December 2026.',
        sourceIds: [
          'research20261217:S01',
          'research20261217:S02',
          'research20261217:S03',
        ],
      },
    },
  'disaster-preparedness/join-disaster-drills-and-evacuation-planning': {
    office:
      'Angeles City Disaster Risk Reduction and Management Office (ACDRRMO)',
    audiences: ['Residents', 'Seniors', 'PWDs'],
    synonyms: [
      'DRRM',
      'ACDRRMO',
      'disaster drills',
      'evacuation planning',
      'ACEDCC',
      'training',
    ],
    details: {
      eligibility:
        'October 2026 One-Day DRRM Course included PDAO, Youth, Indigenous Peoples, Women/GAD, Senior Citizens, and community stakeholders; general resident sign-up rules are not published.',
      fees: null,
      processingTime: null,
      location:
        'ACDRRMC meets at the Angeles City Emergency Disaster Command Center (ACEDCC); street address and 2026 office room not published.',
      contacts:
        'Emergency Response: 911. Current 2026 direct ACDRRMO telephone and email are not published; inquire through your barangay or City Hall.',
      hours: null,
      forms: [],
      faqs: [],
      referenceDate:
        'City articles published October 7 and October 15, 2026; hotline retrieved 16 December 2026.',
      sourceIds: [
        'research20261217:S01',
        'research20261217:S02',
        'research20261217:S03',
      ],
    },
  },
  'disaster-preparedness/learn-about-emergency-response-procedures-and-evacuation-routes':
    {
      office:
        'Angeles City Disaster Risk Reduction and Management Office (ACDRRMO)',
      audiences: ['Residents'],
      synonyms: [
        'emergency',
        '911',
        'evacuation',
        'shelter',
        'ACDRRMO',
        'DRRM',
      ],
      details: {
        eligibility: null,
        fees: null,
        processingTime: null,
        location:
          'ACDRRMC meets at the Angeles City Emergency Disaster Command Center (ACEDCC); 2026 evacuation center masterlist and routes are not published online.',
        contacts:
          'Emergency Response: 911 (city portal, retrieved 16 December 2026). Current 2026 direct ACDRRMO telephone and email are not published.',
        hours: null,
        forms: [],
        faqs: [],
        referenceDate:
          'City articles from October 2026; emergency hotline retrieved 16 December 2026; legacy 2014–2015 notices flagged in guide.',
        sourceIds: [
          'research20261217:S01',
          'research20261217:S02',
          'research20261217:S03',
        ],
      },
    },
  'social-welfare/receive-relief-goods-or-cash-aid-during-disasters': {
    office: 'City Social Welfare and Development Office',
    audiences: ['Residents'],
    synonyms: [
      'CSWDO',
      'DSWD',
      'calamity',
      'relief goods',
      'cash aid',
      'disaster aid',
    ],
    details: {
      eligibility:
        'October 7, 2026 city report documented LGU-funded calamity cash aid via CSWDO; standalone disaster-relief checklist and flat entitlement are not published.',
      fees: null,
      processingTime: null,
      location:
        'CSWDO at Angeles City Hall (confirm room) and barangay halls; DSWD Field Office III at Diosdado Macapagal Regional Government Center, Brgy. Maimpis, City of San Fernando, Pampanga.',
      contacts:
        'Direct CSWDO contacts not published in October 2026 reports. DSWD Field Office III: (045) 961-2143 / (045) 861-2413; fo3@dswd.gov.ph.',
      hours:
        'DSWD Field Office III: Monday–Thursday, 7:00 a.m.–6:00 p.m. (retrieved 16 December 2026). CSWDO direct hours not confirmed in this report.',
      forms: [],
      faqs: [],
      referenceDate:
        'CIO Angeles City report published 7 October 2026; DSWD Field Office III portal retrieved 16 December 2026.',
      sourceIds: ['research20261217:S13', 'research20261217:S16'],
    },
  },
  'social-welfare/join-livelihood-or-skills-training-programs': {
    office: 'Public Employment Service Office (PESO)',
    audiences: ['Residents', 'Students'],
    synonyms: [
      'PESO',
      'TESDA',
      'CCA',
      'livelihood',
      'skills training',
      'City College of Angeles',
    ],
    details: {
      eligibility:
        'Livelihood and skills programs noted via PESO, City College of Angeles (CCA), and TESDA Region III; enrollment forms and eligibility checklists are not published.',
      fees: null,
      processingTime: null,
      location:
        'Inquire at City Hall (PESO) or City College of Angeles; TESDA Region III is at Diosdado Macapagal Government Center, Maimpis, City of San Fernando, Pampanga.',
      contacts: null,
      hours: null,
      forms: [],
      faqs: [],
      referenceDate:
        'City publications dated 5 and 15 October 2026; TESDA Region III portal retrieved 16 December 2026.',
      sourceIds: [
        'research20261217:S14',
        'research20261217:S15',
        'research20261217:S17',
      ],
    },
  },
  'agriculture-fisheries/ask-for-free-seeds-seedlings-fertilizers-or-fingerlings':
    {
      office: 'City Agriculture Office',
      audiences: ['Residents'],
      synonyms: [
        'Gulayan sa Barangay',
        'seeds',
        'seedlings',
        'fertilizer',
        'hydroponics',
        'urban gardening',
        'CAO',
      ],
      details: {
        eligibility:
          'Barangay residents participating in Gulayan sa Barangay and local farmers; formal distribution quotas and eligibility rules are not published. No standalone LGU fingerling program is published.',
        fees: null,
        processingTime: null,
        location:
          'Participating barangays and City Agriculture Office at City Hall (exact room not published).',
        contacts: null,
        hours: null,
        forms: [],
        faqs: [],
        referenceDate:
          'Angeles City Government publications dated 15 October 2026.',
        sourceIds: ['research20261217:S14', 'research20261217:S18'],
      },
    },
  'agriculture-fisheries/get-veterinary-services-for-livestock': {
    office: 'City Veterinary Office',
    audiences: ['Residents'],
    synonyms: [
      'City Vet',
      'livestock',
      'artificial insemination',
      'rabies',
      'vaccination',
      'veterinary',
    ],
    details: {
      eligibility:
        'Local livestock raisers and farmers (artificial insemination and technical veterinary support) and Angeles City pet owners (free anti-rabies vaccination); formal documentary requirements are not published.',
      fees: 'Anti-rabies vaccination for pets is reported as free (5 October 2026); fees for livestock artificial insemination or other veterinary services are not published.',
      processingTime: null,
      location:
        'City Veterinary Office at City Hall (exact room not published); Animal Bite Treatment Center for human anti-rabies vaccination operates at City Hall.',
      contacts: null,
      hours:
        'Human anti-rabies vaccination via Animal Bite Treatment Center reported every Monday and Thursday at City Hall (5 October 2026); City Veterinary Office daily hours not published.',
      forms: [],
      faqs: [],
      referenceDate:
        'CIO Angeles City reports published 5 and 15 October 2026.',
      sourceIds: ['research20261217:S19', 'research20261217:S20'],
    },
  },
  'agriculture-fisheries/attend-farming-or-fishing-training': {
    office: 'City Agriculture Office',
    audiences: ['Residents'],
    synonyms: [
      'farming',
      'beekeeping',
      'BAI',
      'Gulayan sa Barangay',
      'training',
      'CAO',
    ],
    details: {
      eligibility:
        'Barangay residents and local farmers for Gulayan sa Barangay orientations and Bureau of Animal Industry (BAI) beekeeping visits; no standalone fishing training calendar is published.',
      fees: null,
      processingTime: null,
      location:
        'Participating barangays and City Agriculture Office at City Hall (exact room not published).',
      contacts: null,
      hours: null,
      forms: [],
      faqs: [],
      referenceDate:
        'Angeles City Government publications dated 15 October 2026.',
      sourceIds: [
        'research20261217:S14',
        'research20261217:S18',
        'research20261217:S21',
      ],
    },
  },
};

export const serviceTopics: {
  name: string;
  categories: string[];
  serviceSlugs?: string[];
}[] = [
  { name: 'Certificates', categories: ['civil-documents'] },
  { name: 'Business', categories: ['business'] },
  { name: 'Tax Payments', categories: ['taxes-fees'] },
  {
    name: 'Transportation',
    categories: [],
    serviceSlugs: ['apply-for-public-transport-mayors-permit'],
  },
  { name: 'Social Services', categories: ['social-welfare'] },
  { name: 'Health', categories: ['health-services'] },
  { name: 'Agriculture', categories: ['agriculture-fisheries'] },
  {
    name: 'Infrastructure',
    categories: ['infrastructure-public-works', 'housing-land-use'],
  },
  { name: 'Education', categories: ['education'] },
  { name: 'Public Safety', categories: ['disaster-preparedness'] },
  {
    name: 'Environment',
    categories: ['environment', 'garbage-waste-disposal'],
  },
];
