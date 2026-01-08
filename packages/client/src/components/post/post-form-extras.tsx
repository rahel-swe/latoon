import { useFormContext } from 'react-hook-form';
import type { PostFormType, PostType } from 'shared';
import IconInput from '../form/icon-input';
import { Coins } from 'lucide-react';
import PostLocationInput from '../form/post-location-input';
import type { POST_TYPE_CONFIG } from '@/config/post-type-config';
import { usePostDraftStore } from '@/store/post-draft-store';

const PostFormExtras = ({
  postConfig,
}: {
  postConfig: (typeof POST_TYPE_CONFIG)[PostType];
}) => {
  const form = useFormContext<PostFormType>();
  const { isPostSubmiting } = usePostDraftStore();

  return (
    <div className="flex items-start gap-2">
      {postConfig.reward && (
        <IconInput
          placeholder="Reward"
          type="number"
          {...form.register('reward')}
          className="hide-number-icon w-24 transition-all transition-discrete"
          icon={Coins}
          iconClassName="text-green-400"
          disabled={isPostSubmiting}
        />
      )}

      {postConfig.location && <PostLocationInput />}
    </div>
  );
};

export default PostFormExtras;
