import type { PostCardProps } from '@/components/post/post-card';

export const samplePosts: PostCardProps[] = [
  {
    id: '1',
    type: 'lost',
    status: 'open',
    userName: 'Aryan Safi',
    userAvatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&crop=faces&fit=crop',
    timestamp: 'Dec 22, 2025 · 6:15 PM',
    content: {
      text: 'Lost my black backpack near Kabul University. Contains notebooks and important documents.',
      image:
        'https://images.unsplash.com/photo-1522199710521-72d69614c702?w=800',
      locationUrl: 'https://maps.google.com/?q=934u384392',
    },
  },
  {
    id: '2',
    type: 'found',
    status: 'resolved',
    userName: 'Farhan Qaderi',
    userAvatar:
      'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=200&h=200&crop=faces&fit=crop',
    timestamp: 'Dec 21, 2025 · 4:30 PM',
    content: {
      text: 'Found a smartphone near City Mall. Contacted the owner and returned successfully.',
      image:
        'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800',
      locationUrl: 'https://maps.google.com/?q=934u384392',
    },
  },
  {
    id: '3',
    type: 'notice',
    status: 'active',
    userName: 'Zahra Wahidi',
    userAvatar:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&crop=faces&fit=crop',
    timestamp: 'Dec 20, 2025 · 9:00 AM',
    content: {
      text: 'Road maintenance near Karte Parwan tomorrow from 8 AM to 2 PM. Expect delays.',
      image:
        'https://images.unsplash.com/photo-1503220317375-aaad61436b1b?w=800',
      locationUrl: 'https://google.map.com/934u384392',
    },
  },
  {
    id: '4',
    type: 'help_request',
    status: 'active',
    userName: 'Laila Hamidi',
    userAvatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&crop=faces&fit=crop',
    timestamp: 'Dec 22, 2025 · 1:45 PM',
    content: {
      text: 'Need help carrying groceries for my elderly neighbor this evening.',
      image: '',
    },
  },
  {
    id: '5',
    type: 'help_offer',
    status: 'open',
    userName: 'Haris Noori',
    userAvatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&crop=faces&fit=crop',
    timestamp: 'Dec 21, 2025 · 7:10 PM',
    content: {
      text: 'I can help with math tutoring for high school students on weekends.',
      image: '',
      locationUrl: 'https://google.map.com/934u384392',
    },
  },
  {
    id: '6',
    type: 'emergency',
    status: 'reported',
    userName: 'Sameer Faizi',
    userAvatar:
      'https://images.unsplash.com/photo-1506794778202-cb9cbf4a3a2f?w=200&h=200&crop=faces&fit=crop',
    timestamp: 'Dec 22, 2025 · 11:05 PM',
    content: {
      text: 'There is a fire reported near the old market area. Authorities are on site.',
      image:
        'https://images.unsplash.com/photo-1509223197845-458d87318791?w=800',
    },
  },
  {
    id: '7',
    type: 'news',
    status: 'removed',
    userName: 'Daily Kabul',
    userAvatar:
      'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=200&h=200&crop=faces&fit=crop',
    timestamp: 'Dec 19, 2025 · 3:20 PM',
    content: {
      text: 'Community event scheduled for this weekend has been canceled due to weather.',
      image:
        'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
    },
  },
  {
    id: '8',
    type: 'lost',
    status: 'reported',
    userName: 'Naveed Samimi',
    userAvatar:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&crop=faces&fit=crop',
    timestamp: 'Dec 23, 2025 · 2:30 PM',
    content: {
      text: 'Lost a set of car keys near the main bazaar. Please contact if found.',
      image:
        'https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?w=800',
    },
  },
  {
    id: '9',
    type: 'found',
    status: 'active',
    userName: 'Fawzia Mohseni',
    userAvatar:
      'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=200&h=200&crop=faces&fit=crop',
    timestamp: 'Dec 23, 2025 · 10:00 AM',
    content: {
      text: 'Found a wallet near the university library. Looking for the owner.',
      image: '',
    },
  },
  {
    id: '10',
    type: 'help_request',
    status: 'open',
    userName: 'Omar Rafiqi',
    userAvatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&crop=faces&fit=crop',
    timestamp: 'Dec 24, 2025 · 5:15 PM',
    content: {
      text: 'Need a ride to the airport tomorrow morning, willing to pay.',
      image:
        'https://images.unsplash.com/photo-1504215680853-026ed2a45def?w=800',
    },
  },
];
