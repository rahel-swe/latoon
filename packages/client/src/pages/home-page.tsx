import { LostFoundCard } from '@/components/post-card';

const HomePage = () => {
  return (
    <div className="p-6 flex flex-wrap gap-6 justify-evenly">
      <LostFoundCard
        id="post-1"
        type="Lost"
        state="Open"
        userName="Khatibullah Rahel"
        userAvatar="https://i.pravatar.cc/100?img=5"
        timestamp="Dec 22, 2025 · 6:15 PM"
        content={{
          text: 'Lost my black backpack near Kabul University. Contains important documents.',
          image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f',
        }}
      />
      <LostFoundCard
        id="post-1"
        type="Found"
        state="Resolved"
        userName="Khatibullah Rahel"
        userAvatar="https://i.pravatar.cc/100?img=5"
        timestamp="Dec 22, 2025 · 6:15 PM"
        content={{
          text: 'Lost my black backpack near Kabul University. Contains important documents.',
          image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f',
        }}
      />
      <LostFoundCard
        id="post-1"
        type="Lost"
        state="Open"
        userName="Khatibullah Rahel"
        userAvatar="https://i.pravatar.cc/100?img=5"
        timestamp="Dec 22, 2025 · 6:15 PM"
        content={{
          text: 'Lost my black backpack near Kabul University. Contains important documents.',
          image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f',
        }}
      />
      <LostFoundCard
        id="post-1"
        type="Found"
        state="Open"
        userName="Khatibullah Rahel"
        userAvatar="https://i.pravatar.cc/100?img=5"
        timestamp="Dec 22, 2025 · 6:15 PM"
        content={{
          text: 'Lost my black backpack near Kabul University. Contains important documents.',
          image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f',
        }}
      />
      <LostFoundCard
        id="post-1"
        type="Lost"
        state="Resolved"
        userName="Khatibullah Rahel"
        userAvatar="https://i.pravatar.cc/100?img=5"
        timestamp="Dec 22, 2025 · 6:15 PM"
        content={{
          text: 'Lost my black backpack near Kabul University. Contains important documents.',
          image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f',
        }}
      />
    </div>
  );
};

export default HomePage;
