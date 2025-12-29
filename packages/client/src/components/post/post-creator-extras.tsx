import type { POST_TYPE_CONFIG } from '@/lib/post-type-config';
import { useFormContext } from 'react-hook-form';
import type { PostFormValues, PostType } from 'shared';
import IconInput from '../form/icon-input';
import { Coins } from 'lucide-react';
import PostLocationInputDiv from './post-location-input-div';

const PostCreatorExtras = ({
  postConfig,
  locationUrl,
}: {
  postConfig: (typeof POST_TYPE_CONFIG)[PostType];
  locationUrl: string;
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

      {postConfig.location && (
        <PostLocationInputDiv locationUrl={locationUrl} />
      )}
    </div>
  );
};
export default PostCreatorExtras;
