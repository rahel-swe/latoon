'use client';

import { Button } from '@latoon/ui/components/button';
import UserAvatar from '../user-avatar';
import { CardHeader } from '@latoon/ui/components/card';
import PostTypeBadge from './post-type-badge';
import { authClient } from '@/lib/auth-client';
import type {
  PostFormType,
  PostType,
} from '@contracts/shared/types/post-types';
import { ArrowBigRightDash } from 'lucide-react';
import { useFormContext } from 'react-hook-form';
import { Spinner } from '@latoon/ui/components/spinner';
import { usePostDraftStore } from '@/store/post-draft-store';
import { useEffect } from 'react';
import PostTypeMenu from './post-type-menu';
import CategorySelect from '../form/category-select';
import { postCategoriesSelectItems } from '@/constants/categories';

type PostCreatorHeaderProps = {
  type: PostType;
  onSubmit: (value: PostFormType) => void;
  isSubmiting: boolean;
};

const PostFormHeader = ({
  type,
  onSubmit,
  isSubmiting,
}: PostCreatorHeaderProps) => {
  const { data, isPending } = authClient.useSession();
  const { handleSubmit, formState } = useFormContext<PostFormType>();
  const { setIsPostSubmiting, isPostSubmiting } = usePostDraftStore();

  useEffect(() => {
    setIsPostSubmiting(isSubmiting);
  }, [isSubmiting, setIsPostSubmiting]);

  if (isPending) return <p>Loading...</p>;

  return (
    <CardHeader className="flex items-center justify-between px-2 md:px-4">
      <div className="flex items-start gap-x-2 md:gap-x-4">
        <UserAvatar className="md:size-12" />
        <div className="grid gap-2">
          <p className=" font-semibol text-sm">{data?.user.name}</p>
          <div className="flex items-center gap-2">
            <PostTypeMenu menuTrigger={<PostTypeBadge postType={type} />} />
            <CategorySelect
              items={postCategoriesSelectItems.filter(
                (item) => item.value !== 'all',
              )}
              isDisabled={isPostSubmiting}
            />
          </div>
        </div>
      </div>

      <Button
        className="cursor-pointer"
        onClick={handleSubmit(onSubmit)}
        disabled={!formState.isValid || isSubmiting}
        size={'icon-lg'}
      >
        <ArrowBigRightDash />
        {isSubmiting && (
          <Spinner className="absolute size-12" strokeWidth={4} />
        )}
      </Button>
    </CardHeader>
  );
};

export default PostFormHeader;
