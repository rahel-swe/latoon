import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import UserAvatar from '@/components/user-avatar';
import { authClient } from '@/lib/auth-client';
import { usePostDraftStore } from '@/store/post-draft-store';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowBigRightDash, Coins } from 'lucide-react';
import { useEffect } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { useParams } from 'react-router-dom';
import {
  postSchema,
  type PostCategory,
  type PostFormValues,
  type PostType,
} from 'shared';
import IconInput from '../form/icon-input';
import AddPostMedia from './add-post-media';
import PostCategoriesSelect from './post-categories-select';
import PostLocationInputDiv from './post-location-input-div';
import PostMediaPreview from './post-media-preview';
import PostTypeBadge from './post-type-badge';
import { POST_TYPE_CONFIG } from '@/lib/post-type-config';

export default function PostCreator() {
  const { type } = useParams<{ type: PostType }>();
  const { data, isPending } = authClient.useSession();
  const { locationUrl, media } = usePostDraftStore();

  const postConfig = POST_TYPE_CONFIG[type as PostType];

  const form = useForm({
    resolver: zodResolver(postSchema),
    defaultValues: {
      type,
      locationUrl,
      media,
    },
    mode: 'onChange',
  });
  const category = useWatch({ control: form.control, name: 'category' });

  useEffect(() => {
    form.setValue('category', postConfig.defaultCategory, {
      shouldValidate: true,
    });
  }, [type, form, postConfig]);

  useEffect(() => {
    form.setValue('media', media, { shouldValidate: true });
    form.setValue('locationUrl', locationUrl, { shouldValidate: true });
  }, [media, form, locationUrl]);

  const onSubmit = (values: PostFormValues) => {
    console.log('Submit Post Payload', values);
    // TODO: send to API
  };

  if (isPending) return <p>Loading...</p>;

  return (
    <Card className="w-full transition border-border/30">
      <CardHeader className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <UserAvatar user={data!.user} className="size-12" />
          <div className="grid gap-2">
            <p className="text-sm font-semibold">
              Khatibullah {data?.user.name}
            </p>
            <PostTypeBadge postType={type} />
          </div>
        </div>

        <Button
          className="cursor-pointer"
          onClick={form.handleSubmit(onSubmit)}
          disabled={!form.formState.isValid}
          size={'icon-lg'}
        >
          <ArrowBigRightDash />
        </Button>
      </CardHeader>

      <CardContent className="grid gap-4 flex-1">
        <Textarea
          placeholder="Lost, found, urgent, or helpful — drop the details..."
          {...form.register('content')}
          className="text-wrap wrap-break-word max-w-[88dvw] overflow-auto resize-none scroll-smooth scrollbar-hide max-h-56 border-border/30 focus-visible:border-border/90 rounded-sm dark:bg-transparent focus-visible:ring-ring/0"
        />

        <AddPostMedia />

        <PostMediaPreview />

        <PostCategoriesSelect
          onValueChange={(val: PostCategory) =>
            form.setValue('category', val, { shouldValidate: true })
          }
          value={category}
          defaultValue={postConfig.defaultCategory}
        />

        <div className="flex items-start gap-2">
          {postConfig.reward && (
            <IconInput
              placeholder="Reward"
              type="number"
              {...form.register('compensation')}
              className={
                'hide-number-icon w-24 transition-all transition-discrete'
              }
              icon={Coins}
              iconClassName="text-green-400"
            />
          )}

          {postConfig.location && (
            <PostLocationInputDiv locationUrl={locationUrl} />
          )}
        </div>
      </CardContent>
    </Card>
  );
}
