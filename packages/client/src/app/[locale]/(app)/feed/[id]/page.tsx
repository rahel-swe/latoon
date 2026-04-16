import PageNavigationHeader from '@/src/components/page-navigation-header';
import CommentsList from '@/src/components/post/comment-thread';
import PostCard from '@/src/components/post/post-card';
import { serverApiGet } from '@/src/lib/server-api';
import { Post } from '@contracts/shared/types/post-type';
import { cn } from '@latoon/ui/lib/utils';

const PostDetailsPage = async ({ params }: { params: { id: string } }) => {
   const { id } = await params;
   const data = await serverApiGet<Post>({
      path: `/api/posts/${id}`,
      options: {
         auth: false,
         cache: 'force-cache',
      },
   });

   return (
      <div
         className={cn(
            'sm:h-full sm:min-h-0 sm:overflow-y-auto sm:col-span-3 app-scrollbar-style scrollbar-w-0 md:scrollbar-w-2 pb-2.5 sm-pt-page'
         )}
      >
         <PageNavigationHeader title="Post Details" />
         <PostCard post={data} enableDetailNavigation={false} />
         <CommentsList postId={id} />
      </div>
   );
};

export default PostDetailsPage;
