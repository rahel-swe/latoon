'use client';

import { useCommentStore } from '@/src/store/comment-store';
import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import type { Comment } from '@contracts/shared/types/post-types';
import CommentInput from '../form/comment-input';
import { Separator } from '@latoon/ui/components/separator';
import { Badge } from '@latoon/ui/components/badge';

const CommentSection = ({
  comments = [],
  postId,
}: {
  comments: Comment[];
  postId: string;
}) => {
  const [visibleCount, setVisibleCount] = useState(5);
  const { isOpen, targetPostId } = useCommentStore();
  const visibleComments = comments.slice(0, visibleCount);

  return (
    <AnimatePresence>
      {isOpen && postId === targetPostId && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.16, ease: 'easeInOut' }}
          className="w-full flex flex-col items-center gap-2"
        >
          <Separator className="" />
          <CommentInput />
          <div className="flex flex-col gap-2">
            {visibleComments.map((comment) => (
              <div key={comment._id} className="p-2 border rounded">
                <p className="text-sm font-medium">{comment.author.name}</p>
                <p className="text-xs text-muted">{comment.text}</p>
              </div>
            ))}
          </div>
          {!!visibleCount && (
            <Badge
              variant={'outline'}
              className="cursor-pointer"
              onClick={() => setVisibleCount(visibleCount + 5)}
            >
              Load more
            </Badge>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CommentSection;
