import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { POST_TYPE_CONFIG } from '@/lib/post-type-config';
import { usePostDraftStore } from '@/store/post-draft-store';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { FormProvider, useForm, useWatch } from 'react-hook-form';
import { useParams } from 'react-router-dom';
import {
  postSchema,
  type PostCategory,
  type PostFormValues,
  type PostType,
} from 'shared';
import AddPostMedia from './add-post-media';
import PostCategoriesSelect from './post-categories-select';
import PostCreatorExtras from './post-creator-extras';
import PostCreatorHeader from './post-creator-header';
import PostMediaPreview from './post-media-preview';

export default function PostCreator() {
  const { type } = useParams<{ type: PostType }>();
  const { locationUrl, media } = usePostDraftStore();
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

  const postConfig = POST_TYPE_CONFIG[type as PostType];

  useEffect(() => {
    form.reset({
      type,
      locationUrl,
      media,
      category: postConfig.defaultCategory,
    });
  }, [type, locationUrl, media, postConfig, form]);

  const onSubmit = (values: PostFormValues) => {
    console.log('Submit Post Payload', values);
    // TODO: send to API
  };

  return (
    <FormProvider {...form}>
      <Card className="w-full transition border-border/0 shadow-none">
        <PostCreatorHeader type={type as PostType} onSubmit={onSubmit} />
        <CardContent className="grid gap-4 flex-1">
          <Textarea
            placeholder="Lost, found, urgent, or helpful — drop the details..."
            {...form.register('content')}
            className="text-wrap wrap-break-word max-w-[88dvw] overflow-auto resize-none scroll-smooth scrollbar-hide max-h-56 border-border/30 focus-visible:border-border/90 rounded-sm dark:bg-transparent focus-visible:ring-ring/0 shadow-none"
          />
          <AddPostMedia />
          <PostMediaPreview />
          <PostCategoriesSelect category={category as PostCategory} />
          <PostCreatorExtras
            locationUrl={locationUrl}
            postConfig={postConfig}
          />
        </CardContent>
      </Card>
    </FormProvider>
  );
}
