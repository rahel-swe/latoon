import type { PostStatus } from '@contracts/shared/types/post-types';

export const POST_TYPE_CONFIG = {
  lost: {
    location: true,

    showStatus: true,
    defaultStatus: 'open' as PostStatus,
    nextStatus: 'resolved' as PostStatus,
  },
  found: {
    location: true,

    showStatus: true,
    defaultStatus: 'open',
    nextStatus: 'resolved',
  },
  notice: {
    location: true,

    showStatus: true,
    defaultStatus: 'active',
    nextStatus: 'resolved',
  },
  help_request: {
    location: true,

    showStatus: true,
    defaultStatus: 'open' as PostStatus,
    nextStatus: 'resolved' as PostStatus,
  },
  help_offer: {
    location: true,

    showStatus: true,
    defaultStatus: 'active' as PostStatus,
    nextStatus: 'resolved' as PostStatus,
  },
  emergency: {
    location: true,

    showStatus: true,
    defaultStatus: 'open' as PostStatus,
    nextStatus: 'resolved' as PostStatus,
  },
  news: {
    location: false,

    showStatus: false,
    defaultStatus: undefined as PostStatus,
    nextStatus: undefined as PostStatus,
  },
} as const;
