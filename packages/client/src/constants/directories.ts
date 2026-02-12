import type { Directory } from '@contracts/shared/types/directory-types';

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
      social: {
        facebook: 'https://facebook.com/kabulhighschool',
        twitter: 'https://twitter.com/kabulhigh',
        whatsapp: '+93700123456',
      },
    },
    description:
      'A public high school serving grades 7–12 with a focus on science and technology.',
    availability: 'Mon–Fri 8am–4pm',
    coverageArea: 'Kabul City',
    verificationStatus: 'unverified',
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
      email: 'contact@police3.af',
      website: 'http://police3.af',
      social: {
        facebook: 'https://facebook.com/district3police',
        twitter: 'https://twitter.com/police3kbl',
      },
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
    _id: 'org-004',
    name: 'City General Hospital',
    category: 'hospital',
    address: 'Darulaman Road, Kabul',
    contact: {
      phone: '+93 700 444 555',
      email: 'info@cityhospital.af',
      website: 'http://cityhospital.af',
      social: {
        facebook: 'https://facebook.com/cityhospital',
        twitter: 'https://twitter.com/cityhospitalaf',
        whatsapp: '+93700444555',
      },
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
      social: {
        facebook: 'https://facebook.com/arcs.af',
        twitter: 'https://twitter.com/arcs_af',
      },
    },
    description:
      'Humanitarian organization providing aid, blood donation, and disaster relief.',
    availability: 'Mon–Sat 9am–5pm',
    coverageArea: 'Nationwide',
    verificationStatus: 'verified',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: 'org-006',
    name: 'Kabul University',
    category: 'university',
    address: 'Jamia Road, Kabul',
    contact: {
      phone: '+93 700 888 999',
      email: 'info@ku.edu.af',
      website: 'http://ku.edu.af',
      social: {
        facebook: 'https://facebook.com/kabuluniversity',
        twitter: 'https://twitter.com/kabuluniversity',
        linkedin: 'https://linkedin.com/school/kabul-university',
      },
    },
    description:
      'Afghanistan’s largest public university offering undergraduate and postgraduate programs.',
    availability: 'Mon–Sat 8am–6pm',
    coverageArea: 'Nationwide',
    verificationStatus: 'verified',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: 'org-007',
    name: 'National Library of Afghanistan',
    category: 'library',
    address: 'Makroyan, Kabul',
    contact: {
      phone: '+93 700 555 888',
      website: 'http://nla.af',
      social: {
        facebook: 'https://facebook.com/nla.af',
      },
    },
    description:
      'Central library preserving Afghanistan’s literary heritage and providing public access to books.',
    availability: 'Mon–Fri 9am–5pm',
    coverageArea: 'Kabul City',
    verificationStatus: 'pending',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: 'org-008',
    name: 'Kabul International Airport',
    category: 'transportation',
    address: 'Airport Road, Kabul',
    contact: {
      phone: '+93 700 999 000',
      website: 'http://kia.af',
      social: {
        twitter: 'https://twitter.com/kabulairport',
      },
    },
    description:
      'Main international airport serving Kabul with domestic and international flights.',
    availability: '24/7',
    coverageArea: 'Nationwide',
    verificationStatus: 'verified',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: 'org-009',
    name: 'Da Afghanistan Breshna Sherkat (DABS)',
    category: 'utility-service',
    address: 'Darulaman Road, Kabul',
    contact: {
      phone: '+93 700 111 222',
      website: 'http://dabs.af',
      social: {
        facebook: 'https://facebook.com/dabs.af',
        twitter: 'https://twitter.com/dabs_af',
      },
    },
    description:
      'National electricity company providing power distribution and maintenance services.',
    availability: 'Mon–Sat 8am–5pm',
    coverageArea: 'Nationwide',
    verificationStatus: 'verified',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: 'org-010',
    name: 'Ministry of Foreign Affairs',
    category: 'government-office',
    address: 'Shash Darak, Kabul',
    contact: {
      phone: '+93 700 333 444',
      website: 'http://mfa.af',
      social: {
        twitter: 'https://twitter.com/mfa_af',
      },
    },
    description:
      'Government office responsible for foreign relations and diplomatic missions.',
    availability: 'Sun–Thu 8am–4pm',
    coverageArea: 'Nationwide',
    verificationStatus: 'verified',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: 'org-011',
    name: 'Emergency Hotline 119',
    category: 'emergency-hotline',
    address: 'N/A',
    contact: {
      phone: '119',
    },
    description:
      'National emergency hotline for police, fire, and medical emergencies.',
    availability: '24/7',
    coverageArea: 'Nationwide',
    verificationStatus: 'verified',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];
