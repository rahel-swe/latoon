'use client';

import PostForm from './post-form';
import { usePostEditForm } from '@/src/hooks/use-post-edit';
import { Post } from '@contracts/shared/types/post-type';
import { useState } from 'react';
import CreateHeader from '../create-header';

const PostEditForm = ({ post }: { post: Post }) => {
   const [fileKeysToRemove, setFileKeysToRemove] = useState<string[]>([]);
   const { form, commitPostChanges, editMessage, isUploading, isUpdating } =
      usePostEditForm(post, fileKeysToRemove);
   const { isSubmitting, isDirty } = form.formState;

   return (
      <>
         <CreateHeader
            type={'post'}
            mode={'edit'}
            disabled={!isDirty}
            commitCreateChanges={commitPostChanges}
            isSubmitting={isUpdating || isUpdating || isSubmitting}
         />
         <PostForm
            form={form}
            toastMessage={editMessage}
            isUploading={isUploading}
            isUpdating={isUpdating}
            onSetFileKeysToRemove={(key) =>
               setFileKeysToRemove((prev) =>
                  prev.includes(key) ? prev : [...prev, key]
               )
            }
         />
      </>
   );
};

export default PostEditForm;
