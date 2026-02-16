import FeedHeader from '@/src/components/feed-header';
import PostGrid from '@/src/components/post/post-grid';
import { Locale, LocaleParams } from '@/src/types/locale-type';
import { setRequestLocale } from 'next-intl/server';
import { use } from 'react';

type Props = {
  params: LocaleParams;
};

const FeedPage = async ({ params }: Props) => {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  return (
    <div
      id="post-scroll-container"
      className="w-full h-[calc(100vh-4.5rem)] overflow-y-auto overflow-x-hidden"
    >
      <header className="ms-4 mt-4">
        <h1 className="text-2xl font-semibold">Public Noticeboard</h1>
      </header>
      <FeedHeader />
      <PostGrid />
    </div>
  );
};

export default FeedPage;
