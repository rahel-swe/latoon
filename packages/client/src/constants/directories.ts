import type { Directory } from 'shared';

export const organizations: Directory[] = [
  {
    _id: 'org-001',
    name: 'Kabul Central High School',
    category: 'school',
    address: 'Street 12, Karte Seh, Kabul',
    contact: '+93 700 123 456',
    description:
      'A public high school serving grades 7–12 with a focus on science and technology.',
  },
  {
    _id: 'org-002',
    name: 'District 3 Police Office',
    category: 'police-office',
    address: 'Police HQ, 3rd District, Kabul',
    contact: '+93 700 987 654',
    description:
      'Local police office responsible for community safety and emergency response.',
  },
  {
    _id: 'org-003',
    name: 'Kabul Fire & Rescue Station',
    category: 'fire-department',
    address: 'Main Road, Karte Naw, Kabul',
    contact: '+93 700 222 333',
    description:
      'Firefighters and rescue team providing 24/7 emergency services.',
  },
  {
    _id: 'org-004',
    name: 'City General Hospital',
    category: 'hospital',
    address: 'Darulaman Road, Kabul',
    contact: '+93 700 444 555',
    description:
      'Multi-specialty hospital offering emergency care, surgery, and outpatient services.',
  },
  {
    _id: 'org-005',
    name: 'Afghan Red Crescent Society',
    category: 'other',
    address: 'Shahr-e-Naw, Kabul',
    contact: '+93 700 666 777',
    description:
      'Humanitarian organization providing aid, blood donation, and disaster relief.',
  },
];
