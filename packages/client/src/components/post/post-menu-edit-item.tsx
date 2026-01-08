import { useQueryClient } from '@tanstack/react-query';
import { Pencil } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { PostType } from 'shared';
import { DropdownMenuItem } from '../ui/dropdown-menu';

const PostMenuEditItem = ({
  postType,
  postId,
}: {
  postType: PostType;
  postId: string;
}) => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  return (
    <DropdownMenuItem
      onClick={() => {
        navigate(`/post/edit/${postType}/${postId}`, { viewTransition: true });
        queryClient.invalidateQueries({
          queryKey: ['posts', 'detail', postId],
        });
      }}
    >
      <Pencil />
      Edit
    </DropdownMenuItem>
  );
};

export default PostMenuEditItem;
