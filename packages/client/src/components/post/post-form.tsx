import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { usePostForm } from '@/hooks/use-post-form';
import { FormProvider } from 'react-hook-form';
import { type Post, type PostType } from 'shared';
import PostFormAddMedia from './post-form-add-media';
import CategorySelect from '../form/category-select';
import PostFormExtras from './post-form-extras';
import PostFormHeader from './post-form-header';
import PostFormMediaPreview from './post-form-media-preview';
import { postCategoriesSelectItems } from '@/constants/categories';

export default function PostForm({
  type,
  mode,
  post,
  authorId,
}: {
  mode: 'new' | 'edit';
  type: PostType;
  post?: Post;
  authorId: string;
}) {
  const { form, submitPost, isSubmitting, postTypeConfig } = usePostForm({
    mode,
    type,
    post,
    authorId,
  });

  return (
    <FormProvider {...form}>
      <Card className="w-full transition border-border/0 shadow-none">
        <PostFormHeader
          type={type as PostType}
          onSubmit={submitPost}
          isSubmiting={isSubmitting}
        />
        <CardContent className="grid gap-4 flex-1">
          <Textarea
            placeholder="Lost, found, urgent, or helpful — drop the details..."
            {...form.register('content')}
            className="text-wrap wrap-break-word max-w-[88dvw] overflow-auto resize-none scroll-smooth scrollbar-hide max-h-56 border-border/30 focus-visible:border-border/90 rounded-sm dark:bg-transparent focus-visible:ring-ring/0 shadow-none"
            disabled={isSubmitting}
            maxLength={500}
          />
          <PostFormAddMedia />
          <PostFormMediaPreview />
          <CategorySelect
            items={postCategoriesSelectItems.filter(
              (item) => item.value !== 'all'
            )}
            isDisabled={isSubmitting}
          />
          <PostFormExtras postConfig={postTypeConfig} />
        </CardContent>
      </Card>
    </FormProvider>
  );
}
