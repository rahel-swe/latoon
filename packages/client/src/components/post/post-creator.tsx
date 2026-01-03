import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { POST_TYPE_CONFIG } from '@/config/post-type-config';
import api from '@/lib/api-client';
import { authClient } from '@/lib/auth-client';
import { usePostDraftStore } from '@/store/post-draft-store';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useEffect, useMemo } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import {
  postSchema,
  type PostFormType,
  type PostFormValues,
  type PostType,
} from 'shared';
import AddPostMedia from './add-post-media';
import PostCategoriesSelect from './post-categories-select';
import PostCreatorExtras from './post-creator-extras';
import PostCreatorHeader from './post-creator-header';
import PostMediaPreview from './post-media-preview';
import { useUploadPostMedia } from '@/hooks/use-upload-post-media';

export default function PostCreator() {
  const { type } = useParams<{ type: PostType }>();
  const { media, locationUrl, resetDraft } = usePostDraftStore();
  const { data } = authClient.useSession();
  const { handleUpload, uploading } = useUploadPostMedia();
  const navigate = useNavigate();

  const { mutate } = useMutation({
    mutationKey: ['posts'],
    mutationFn: (data: PostFormType) =>
      api.post('/api/posts', data).then((res) => res.data),
    onSuccess: () => {
      resetDraft();
      navigate('/home');
    },
  });

  const form = useForm({
    resolver: zodResolver(postSchema),
    defaultValues: {
      type,
    },
    mode: 'onChange',
  });

  const postConfig = useMemo(() => POST_TYPE_CONFIG[type as PostType], [type]);

  useEffect(() => {
    form.reset((prev) => ({
      ...prev,
      type,
      media,
      category: postConfig.defaultCategory,
    }));
  }, [type, postConfig, form, media]);

  const onSubmit = async (values: PostFormValues) => {
    const updatedMedia = await handleUpload(media);

    const payload = {
      ...values,
      media: updatedMedia ?? [],
      locationUrl,
      author: data?.user?.id,
    };

    mutate(payload);
  };

  return (
    <FormProvider {...form}>
      <Card className="w-full transition border-border/0 shadow-none">
        <PostCreatorHeader
          type={type as PostType}
          onSubmit={onSubmit}
          isUploading={uploading}
        />
        <CardContent className="grid gap-4 flex-1">
          <Textarea
            placeholder="Lost, found, urgent, or helpful — drop the details..."
            {...form.register('content')}
            className="text-wrap wrap-break-word max-w-[88dvw] overflow-auto resize-none scroll-smooth scrollbar-hide max-h-56 border-border/30 focus-visible:border-border/90 rounded-sm dark:bg-transparent focus-visible:ring-ring/0 shadow-none"
            maxLength={500}
          />
          <AddPostMedia />
          <PostMediaPreview />
          <PostCategoriesSelect />
          <PostCreatorExtras postConfig={postConfig} />
        </CardContent>
      </Card>
    </FormProvider>
  );
}
