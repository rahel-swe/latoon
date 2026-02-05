'use client';

import type { POST_TYPE_CONFIG } from '@/config/post-type-config';
import { usePostDraftStore } from '@/store/post-draft-store';
import { Coins, PlusCircle } from 'lucide-react';
import { useFormContext } from 'react-hook-form';
import type {
  PostFormType,
  PostType,
} from '@contracts/shared/types/post-types';
import IconInput from '../form/icon-input';
import LocationInput from '../form/location-input';
import { Button } from '@latoon/ui/components/button';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTrigger,
} from '@latoon/ui/components/dialog';

const PostFormExtras = ({
  postConfig,
}: {
  postConfig: (typeof POST_TYPE_CONFIG)[PostType];
}) => {
  const { isPostSubmiting } = usePostDraftStore();

  if (!postConfig.location) return null;

  return (
    <Dialog>
      <DialogTrigger className="w-min" asChild>
        <Button variant="outline" className="flex items-center gap-2">
          <PlusCircle className="w-4 h-4 text-active" />
          <span>Add Location</span>
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Details of Your Post</DialogTitle>
          <DialogDescription>
            Add optional details like a reward or location to make your post
            more engaging. Availability depends on the post type.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-4 items-start mt-2">
          {postConfig.location && (
            <LocationInput isPostSubmiting={isPostSubmiting} />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PostFormExtras;
