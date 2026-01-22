import { useFormContext } from 'react-hook-form';
import type { PostFormType, PostType } from 'shared';
import IconInput from '../form/icon-input';
import { Coins } from 'lucide-react';
import LocationInput from '../form/location-input';
import type { POST_TYPE_CONFIG } from '@/config/post-type-config';
import { usePostDraftStore } from '@/store/post-draft-store';

const PostFormExtras = ({
  postConfig,
}: {
  postConfig: (typeof POST_TYPE_CONFIG)[PostType];
}) => {
  const {
    register,
    formState: { errors },
  } = useFormContext<PostFormType>();
  const { isPostSubmiting } = usePostDraftStore();

  return (
    <div className="flex flex-col gap-4 items-start">
      <div className="flex flex-col items-center flex-wrap">
        {postConfig.reward && (
          <IconInput
            placeholder="Reward"
            type="number"
            {...register('reward')}
            className="hide-number-icon w-24 transition-all transition-discrete mr-2"
            icon={Coins}
            iconClassName="text-green-400"
            disabled={isPostSubmiting}
          />
        )}

        {errors.reward && (
          <p className="mt-1 text-[0.7rem] text-red-400 ">
            {errors.reward.message}
          </p>
        )}
      </div>

      {postConfig.location && (
        <LocationInput isPostSubmiting={isPostSubmiting} />
      )}
    </div>
  );
};

export default PostFormExtras;
