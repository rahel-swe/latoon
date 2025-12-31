export const POST_TYPE_CONFIG = {
  lost: {
    location: true,
    reward: true,
    defaultCategory: 'documents',
    showStatus: true,
  },
  found: {
    location: true,
    reward: false,
    defaultCategory: 'documents',
    showStatus: true,
  },
  notice: {
    location: true,
    reward: false,
    defaultCategory: 'other',
    showStatus: true,
  },
  help_request: {
    location: true,
    reward: false,
    defaultCategory: 'other',
    showStatus: true,
  },
  help_offer: {
    location: true,
    reward: false,
    defaultCategory: 'other',
    showStatus: true,
  },
  emergency: {
    location: true,
    reward: true,
    defaultCategory: 'people',
    showStatus: true,
  },
  news: {
    location: false,
    reward: false,
    defaultCategory: 'other',
    showStatus: false,
  },
} as const;
