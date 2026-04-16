'use client';

import { useBProgressRouter } from '@/src/hooks/use-bprogress-router';
import type { Post } from '@contracts/shared/types/post-type';
import { CardContent } from '@latoon/ui/components/card';
import PostMediaGrid from './post-media-grid';
import PostStatusBadge from './post-status-badge';
import LocaleAwareTextContent from '../locale-aware-text-content';

interface PostBodyProps {
   post: Post;
   enableDetailNavigation?: boolean;
}

const INTERACTIVE_SELECTOR = [
   'a',
   'button',
   'input',
   'select',
   'textarea',
   'label',
   'summary',
   'video',
   'image',
   "[role='button']",
   "[role='link']",
   "[data-prevent-post-navigation='true']",
].join(', ');

const PostCardBody = ({
   post,
   enableDetailNavigation = true,
}: PostBodyProps) => {
   const { content, media, status } = post;
   const hasMedia = Boolean(media?.length);
   const router = useBProgressRouter();

   const handleNavigateToDetails = (
      event: React.MouseEvent<HTMLDivElement>
   ) => {
      if (!enableDetailNavigation) return;

      const target = event.target as HTMLElement | null;
      if (target?.closest(INTERACTIVE_SELECTOR)) return;

      router.push(`/feed/${post._id}`);
   };

   return (
      <CardContent className="relative grid" onClick={handleNavigateToDetails}>
         <LocaleAwareTextContent
            text={content}
            className={hasMedia ? 'mb-4 mt-1' : 'mt-1'}
         />

         {hasMedia && <PostMediaGrid media={media} />}

         <PostStatusBadge status={status} hasMedia={hasMedia} />
      </CardContent>
   );
};

export default PostCardBody;
