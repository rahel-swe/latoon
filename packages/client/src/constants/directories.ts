import type { Directory } from 'shared';

export const organizations: Directory[] = [
  {
    _id: 'org-001',
    name: 'Kabul Central High School',
    category: 'school',
    address: 'Street 12, Karte Seh, Kabul',
    contact: {
      phone: '+93 700 123 456',
      email: 'info@kabulhigh.edu.af',
      website: 'http://kabulhigh.edu.af',
    },
    description:
      'A public high school serving grades 7–12 with a focus on science and technology.',
    availability: 'Mon–Fri 8am–4pm',
    coverageArea: 'Kabul City',

    verificationStatus: 'verified',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: 'org-002',
    name: 'District 3 Police Office',
    category: 'police-office',
    address: 'Police HQ, 3rd District, Kabul',
    contact: {
      phone: '+93 700 987 654',
    },
    description:
      'Local police office responsible for community safety and emergency response.',
    availability: '24/7',
    coverageArea: 'District 3, Kabul',

    verificationStatus: 'verified',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: 'org-003',
    name: 'Kabul Fire & Rescue Station',
    category: 'fire-department',
    address: 'Main Road, Karte Naw, Kabul',
    contact: {
      phone: '+93 700 222 333',
    },
    description:
      'Firefighters and rescue team providing 24/7 emergency services.',
    availability: '24/7',
    coverageArea: 'Kabul City',

    verificationStatus: 'verified',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: 'org-004',
    name: 'City General Hospital',
    category: 'hospital',
    address: 'Darulaman Road, Kabul',
    contact: {
      phone: '+93 700 444 555',
      email: 'info@cityhospital.af',
      website: 'http://cityhospital.af',
    },
    description:
      'Multi-specialty hospital offering emergency care, surgery, and outpatient services.',
    availability: '24/7',
    coverageArea: 'Kabul Province',
    verificationStatus: 'verified',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: 'org-005',
    name: 'Afghan Red Crescent Society',
    category: 'other',
    address: 'Shahr-e-Naw, Kabul',
    contact: {
      phone: '+93 700 666 777',
      website: 'http://arcs.af',
    },
    description:
      'Humanitarian organization providing aid, blood donation, and disaster relief.',
    availability: 'Mon–Sat 9am–5pm',
    coverageArea: 'Nationwide',
    verificationStatus: 'verified',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];
