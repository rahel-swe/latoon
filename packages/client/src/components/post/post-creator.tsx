import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { POST_TYPE_CONFIG } from '@/config/post-type-config';
import { useUploadPostMedia } from '@/hooks/use-upload-post-media';
import { useCreatePostMutation } from '@/queries/posts-queries';
import { usePostDraftStore } from '@/store/post-draft-store';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCallback, useEffect, useMemo } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { postSchema, type PostFormValues, type PostType } from 'shared';
import AddPostCreatorMedia from './add-post-creator-media';
import PostCategoriesSelect from './post-categories-select';
import PostCreatorExtras from './post-creator-extras';
import PostCreatorHeader from './post-creator-header';
import PostMediaPreview from './post-media-preview';

export default function PostCreator() {
  const { type } = useParams<{ type: PostType }>();
  const { media, locationUrl, resetDraft, author } = usePostDraftStore();
  const { uploadPostMedia, uploading } = useUploadPostMedia();
  const navigate = useNavigate();
  const { mutate: createPost, isPending } = useCreatePostMutation();
  const postTypeConfig = useMemo(
    () => POST_TYPE_CONFIG[type as PostType],
    [type]
  );
  const form = useForm({
    resolver: zodResolver(postSchema),
    defaultValues: {
      type,
      media,
      category: postTypeConfig.defaultCategory,
      status: undefined,
    },
    mode: 'onChange',
  });

  useEffect(() => {
    form.reset((prev) => ({
      ...prev,
      media,
      category: postTypeConfig.defaultCategory,
      status: postTypeConfig.defaultStatus,
    }));
  }, [form, media, postTypeConfig, type]);

  const buildPostPayload = useCallback(
    async (values: PostFormValues) => ({
      ...values,
      media: (await uploadPostMedia(media)) ?? [],
      locationUrl,
      author,
      type,
    }),
    [media, locationUrl, author, uploadPostMedia, type]
  );

  const handleFormSubmit = async (values: PostFormValues) => {
    createPost(await buildPostPayload(values), {
      onSuccess: () => {
        resetDraft();
        navigate('/home', { replace: true, viewTransition: true });
      },
    });
  };
  return (
    <FormProvider {...form}>
      <Card className="w-full transition border-border/0 shadow-none">
        <PostCreatorHeader
          type={type as PostType}
          onSubmit={handleFormSubmit}
          isCreating={uploading || isPending}
        />
        <CardContent className="grid gap-4 flex-1">
          <Textarea
            placeholder="Lost, found, urgent, or helpful — drop the details..."
            {...form.register('content')}
            className="text-wrap wrap-break-word max-w-[88dvw] overflow-auto resize-none scroll-smooth scrollbar-hide max-h-56 border-border/30 focus-visible:border-border/90 rounded-sm dark:bg-transparent focus-visible:ring-ring/0 shadow-none"
            disabled={uploading || isPending}
            maxLength={500}
          />
          <AddPostCreatorMedia />
          <PostMediaPreview />
          <PostCategoriesSelect />
          <PostCreatorExtras postConfig={postTypeConfig} />
        </CardContent>
      </Card>
    </FormProvider>
  );
}
