import FeedHeader from '@/src/components/feed-header';
import PostGrid from '@/src/components/post/post-grid';
import { Locale, LocaleParams } from '@/src/types/locale-type';
import { setRequestLocale } from 'next-intl/server';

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
      <FeedHeader />
      <PostGrid />
    </div>
  );
};

export default FeedPage;
