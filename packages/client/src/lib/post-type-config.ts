export const POST_TYPE_CONFIG = {
  lost: { location: true, reward: true, defaultCategory: 'documents' },
  found: { location: true, reward: false, defaultCategory: 'documents' },
  notice: { location: true, reward: false, defaultCategory: 'other' },
  help_request: { location: true, reward: false, defaultCategory: 'other' },
  help_offer: { location: true, reward: false, defaultCategory: 'other' },
  emergency: { location: true, reward: true, defaultCategory: 'people' },
  news: { location: false, reward: false, defaultCategory: 'other' },
} as const;
