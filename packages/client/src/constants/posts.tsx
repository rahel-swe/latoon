import type { Post } from '@/components/post/post-card';

export const samplePosts: Post[] = [
  {
    id: '1',
    type: 'Lost',
    state: 'Open',
    userName: 'Khatibullah',
    userAvatar: 'https://i.pravatar.cc/100?img=5',
    timestamp: 'Dec 22, 2025 · 6:15 PM',
    content: {
      text: 'Lost my black backpack near Kabul University.',
      image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f',
    },
  },
  {
    id: '2',
    type: 'Found',
    state: 'Resolved',
    userName: 'Ahmad',
    userAvatar: 'https://i.pravatar.cc/100?img=12',
    timestamp: 'Dec 21, 2025 · 4:30 PM',
    content: {
      text: 'Found a smartphone near City Mall. Found a smartphone near City Mall.Found a smartphone near City Mall. Found a smartphone near City Mall.',
      image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f',
    },
  },
  {
    id: 'dfda',
    type: 'Lost',
    state: 'Open',
    userName: 'Khatibullah Rahel',
    userAvatar: 'https://i.pravatar.cc/100?img=5',
    timestamp: 'Dec 22, 2025 · 6:15 PM',
    content: {
      text: 'Lost my black backpack near Kabul University. Contains important documents.',
      image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f',
    },
  },
];
