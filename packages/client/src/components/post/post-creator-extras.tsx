import { useFormContext } from 'react-hook-form';
import type { PostFormValues, PostType } from 'shared';
import IconInput from '../form/icon-input';
import { Coins } from 'lucide-react';
import PostLocationInput from '../form/post-location-input';
import type { POST_TYPE_CONFIG } from '@/helpers/post-type-config';

const PostCreatorExtras = ({
  postConfig,
}: {
  postConfig: (typeof POST_TYPE_CONFIG)[PostType];
}) => {
  const form = useFormContext<PostFormValues>();

  return (
    <div className="flex items-start gap-2">
      {postConfig.reward && (
        <IconInput
          placeholder="Reward"
          type="number"
          {...form.register('compensation')}
          className="hide-number-icon w-24 transition-all transition-discrete"
          icon={Coins}
          iconClassName="text-green-400"
        />
      )}

      {postConfig.location && <PostLocationInput />}
    </div>
  );
};

export default PostCreatorExtras;
